import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import ProfileModal from "@/components/ProfileModal";
import FileCard from "@/components/FileCard";
import UploadZone from "@/components/UploadZone";
import ProfileView from "@/components/ProfileView";
import EmptyState from "@/components/EmptyState";
import LoadingSpinner from "@/components/LoadingSpinner";
import { Button } from "@/components/ui/button";
import { Wallet, Blocks, ArrowRight, Loader2 } from "@/components/Icons";
import { toast } from "@/hooks/use-toast";
import {
  getAccounts,
  connectWallet,
  onAccountsChanged,
  onChainChanged,
  isProfileComplete,
  getMyProfile,
  getFiles,
  registerStudent,
  updateStudent,
  disconnect,
  type ProfileData,
  type FileData,
} from "@/lib/contract";

export default function Dashboard() {
  const navigate = useNavigate();

  const [account, setAccount] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [profileComplete, setProfileComplete] = useState(false);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [files, setFiles] = useState<FileData[]>([]);
  const [tab, setTab] = useState("files");
  const [showProfileModal, setShowProfileModal] = useState(false);

  // Load profile and files
  const loadProfileAndFiles = useCallback(async (acc: string) => {
    if (!acc) return;
    try {
      const prof = await getMyProfile(acc);
      setProfile(prof);
      
      try {
        const f = await getFiles(acc);
        setFiles(Array.isArray(f) ? f : []);
      } catch (fileErr) {
        console.warn("getFiles error", fileErr);
        setFiles([]);
      }
    } catch (err) {
      console.error("loadProfileAndFiles error", err);
      setProfile(null);
      setFiles([]);
    }
  }, []);

  // Initial load and subscriptions
  useEffect(() => {
    let unsubAccounts: (() => void) | null = null;
    let unsubChain: (() => void) | null = null;
    let mounted = true;

    (async () => {
      try {
        setLoading(true);
        const accs = await getAccounts();
        const acc = accs && accs.length ? accs[0] : null;
        if (!mounted) return;
        setAccount(acc);

        if (!acc) {
          setProfileComplete(false);
          setProfile(null);
          setFiles([]);
        } else {
          const complete = await isProfileComplete(acc);
          setProfileComplete(complete);
          if (!complete) setShowProfileModal(true);
          await loadProfileAndFiles(acc);
        }

        // Subscribe to account changes
        unsubAccounts = onAccountsChanged(async (newAccounts) => {
          const newAcc = newAccounts && newAccounts.length ? newAccounts[0] : null;
          setAccount(newAcc);
          if (!newAcc) {
            setProfile(null);
            setFiles([]);
            setProfileComplete(false);
            setShowProfileModal(false);
            return;
          }
          const complete2 = await isProfileComplete(newAcc);
          setProfileComplete(complete2);
          if (!complete2) setShowProfileModal(true);
          await loadProfileAndFiles(newAcc);
        });

        // Subscribe to chain changes
        unsubChain = onChainChanged(async () => {
          const accsNow = await getAccounts();
          const cur = accsNow && accsNow.length ? accsNow[0] : null;
          setAccount(cur);
          if (cur) {
            const complete3 = await isProfileComplete(cur);
            setProfileComplete(complete3);
            if (!complete3) setShowProfileModal(true);
            await loadProfileAndFiles(cur);
          } else {
            setProfile(null);
            setFiles([]);
            setProfileComplete(false);
          }
        });
      } catch (e) {
        console.error("Dashboard init error", e);
      } finally {
        setLoading(false);
      }
    })();

    return () => {
      mounted = false;
      if (unsubAccounts) unsubAccounts();
      if (unsubChain) unsubChain();
    };
  }, [loadProfileAndFiles]);

  // Manual connect
  async function handleManualConnect() {
    try {
      setConnecting(true);
      const addr = await connectWallet(30000);
      setAccount(addr);
      const complete = await isProfileComplete(addr);
      setProfileComplete(complete);
      if (!complete) setShowProfileModal(true);
      await loadProfileAndFiles(addr);
      toast({
        title: "Wallet connected!",
        description: "You're now connected to the blockchain.",
      });
    } catch (e: any) {
      console.error("connect error", e);
      toast({
        title: "Connection failed",
        description: e.message || "Could not connect wallet",
        variant: "destructive",
      });
    } finally {
      setConnecting(false);
    }
  }

  // Logout
  async function handleLogout() {
    try {
      disconnect();
      setAccount(null);
      setProfile(null);
      setFiles([]);
      setProfileComplete(false);
      setShowProfileModal(false);
      // Set flag to prevent auto-redirect on landing page
      sessionStorage.setItem("logged_out", "true");
      toast({
        title: "Logged out",
        description: "You've been disconnected from the app.",
      });
      navigate("/", { replace: true });
    } catch (e: any) {
      toast({
        title: "Logout failed",
        description: e.message || "Could not logout",
        variant: "destructive",
      });
    }
  }

  // Profile submit
  async function handleProfileSubmit({ name, roll, phone, dob, other }: {
    name: string;
    roll: string;
    phone: string;
    dob: string;
    other: string;
  }) {
    if (!account) {
      toast({
        title: "Error",
        description: "No connected account",
        variant: "destructive",
      });
      return;
    }
    try {
      if (!profileComplete) {
        await registerStudent(name, roll, phone, dob, other);
      } else {
        await updateStudent(name, roll, phone, dob, other);
      }
      setShowProfileModal(false);
      setProfileComplete(true);
      toast({
        title: "Profile saved!",
        description: "Your profile has been registered on-chain.",
      });
      await loadProfileAndFiles(account);
    } catch (e: any) {
      console.error("profile tx error", e);
      toast({
        title: "Transaction failed",
        description: e.message || "Could not save profile",
        variant: "destructive",
      });
    }
  }

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen mesh-gradient flex items-center justify-center">
        <LoadingSpinner message="Loading dashboard..." />
      </div>
    );
  }

  // Not connected state
  if (!account) {
    return (
      <div className="min-h-screen mesh-gradient">
        {/* Floating decorative elements */}
        <div className="fixed inset-0 pointer-events-none overflow-hidden">
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-20 left-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
          />
        </div>

        <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card-solid rounded-3xl p-8 sm:p-12 max-w-md w-full text-center"
          >
            <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-lg shadow-primary/25">
              <Blocks className="w-10 h-10 text-white" />
            </div>
            
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Connect Your Wallet
            </h1>
            <p className="text-muted-foreground mb-8">
              Connect your wallet to access your student records dashboard
            </p>

            <Button
              variant="hero"
              size="lg"
              className="w-full"
              onClick={handleManualConnect}
              disabled={connecting}
            >
              {connecting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <Wallet className="w-5 h-5" />
                  Connect Wallet
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </Button>

            <Button
              variant="ghost"
              className="mt-4"
              onClick={() => navigate("/")}
            >
              Back to Home
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  // Main dashboard
  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar
        account={account}
        activeTab={tab}
        onTabChange={setTab}
        onLogout={handleLogout}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <AnimatePresence mode="wait">
          {/* Files Tab */}
          {tab === "files" && (
            <motion.div
              key="files"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-foreground">Your Files</h1>
                <p className="text-muted-foreground">
                  Documents stored on IPFS with on-chain verification
                </p>
              </div>

              {files.length === 0 ? (
                <EmptyState onUpload={() => setTab("upload")} />
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {files.map((file, index) => (
                    <FileCard key={`${file.cid}-${index}`} file={file} index={index} />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {/* Upload Tab */}
          {tab === "upload" && (
            <motion.div
              key="upload"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl mx-auto"
            >
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-foreground">Upload File</h1>
                <p className="text-muted-foreground">
                  Pin to IPFS and register on the blockchain
                </p>
              </div>

              <UploadZone onSuccess={() => {
                loadProfileAndFiles(account);
                setTab("files");
              }} />
            </motion.div>
          )}

          {/* Profile Tab */}
          {tab === "profile" && (
            <motion.div
              key="profile"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="max-w-2xl mx-auto"
            >
              <div className="mb-6">
                <h1 className="text-2xl font-bold text-foreground">Your Profile</h1>
                <p className="text-muted-foreground">
                  Your on-chain student record
                </p>
              </div>

              <ProfileView
                profile={profile}
                onEdit={() => setShowProfileModal(true)}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Profile Modal */}
      <ProfileModal
        open={showProfileModal}
        initial={profile ? { ...profile, registered: profileComplete } : { registered: profileComplete }}
        onClose={() => setShowProfileModal(false)}
        onSubmit={handleProfileSubmit}
      />
    </div>
  );
}
