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
  const [sortOption, setSortOption] = useState<
    "date_desc" | "date_asc" | "name_asc" | "name_desc"
  >("date_desc");
  const [filterType, setFilterType] = useState<string>("all");
  const [filterCategory, setFilterCategory] = useState<string>("all");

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
          const newAcc =
            newAccounts && newAccounts.length ? newAccounts[0] : null;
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
  async function handleProfileSubmit({
    name,
    roll,
    phone,
    dob,
    other,
  }: {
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
                <h1 className="text-2xl font-bold text-foreground">
                  Your Files
                </h1>
                <p className="text-muted-foreground">
                  Documents stored on IPFS with on-chain verification
                </p>
              </div>

              {/* Filters & sorting - minimal UI integrated into header */}
              <div className="flex items-center gap-3 mb-4">
                <label className="text-sm text-muted-foreground">Sort:</label>
                <select
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value as any)}
                  className="text-sm rounded px-2 py-1"
                >
                  <option value="date_desc">Date (newest)</option>
                  <option value="date_asc">Date (oldest)</option>
                  <option value="name_asc">Name (A → Z)</option>
                  <option value="name_desc">Name (Z → A)</option>
                </select>

                <label className="text-sm text-muted-foreground">Type:</label>
                <select
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  className="text-sm rounded px-2 py-1"
                >
                  <option value="all">All</option>
                  <option value="image">Images</option>
                  <option value="video">Videos</option>
                  <option value="pdf">PDFs</option>
                  <option value="doc">Docs</option>
                  <option value="audio">Audio</option>
                  <option value="archive">Archives</option>
                </select>

                <label className="text-sm text-muted-foreground">
                  Category:
                </label>
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="text-sm rounded px-2 py-1"
                >
                  <option value="all">All</option>
                  {Array.from(new Set(files.map((f) => f.category || "")))
                    .filter((c) => c)
                    .map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                </select>
              </div>

              {files.length === 0 ? (
                <EmptyState onUpload={() => setTab("upload")} />
              ) : (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/** compute filtered + sorted list inline */}
                  {(() => {
                    function getType(f: (typeof files)[number]) {
                      const name = f.name || "";
                      const maybeExt = name.split(".").pop() || "";
                      const ext = maybeExt.split("?")[0].toLowerCase();
                      const imageExt = [
                        "jpg",
                        "jpeg",
                        "png",
                        "gif",
                        "bmp",
                        "webp",
                        "svg",
                        "tiff",
                      ];
                      const videoExt = ["mp4", "mov", "avi", "mkv", "webm"];
                      const pdfExt = ["pdf"];
                      const docExt = [
                        "doc",
                        "docx",
                        "rtf",
                        "odt",
                        "txt",
                        "md",
                        "ppt",
                        "pptx",
                        "xls",
                        "xlsx",
                        "csv",
                      ];
                      const audioExt = ["mp3", "wav", "ogg", "m4a", "flac"];
                      const archiveExt = ["zip", "rar", "7z", "tar", "gz"];
                      if (imageExt.includes(ext)) return "image";
                      if (videoExt.includes(ext)) return "video";
                      if (pdfExt.includes(ext)) return "pdf";
                      if (docExt.includes(ext)) return "doc";
                      if (audioExt.includes(ext)) return "audio";
                      if (archiveExt.includes(ext)) return "archive";
                      return "other";
                    }

                    let list = files.slice();

                    if (filterType !== "all") {
                      list = list.filter((f) => getType(f) === filterType);
                    }
                    if (filterCategory !== "all") {
                      list = list.filter(
                        (f) => (f.category || "") === filterCategory
                      );
                    }

                    list.sort((a, b) => {
                      if (sortOption === "date_desc") {
                        return (
                          Number(b.timestamp || 0) - Number(a.timestamp || 0)
                        );
                      }
                      if (sortOption === "date_asc") {
                        return (
                          Number(a.timestamp || 0) - Number(b.timestamp || 0)
                        );
                      }
                      if (sortOption === "name_asc") {
                        return (a.name || "").localeCompare(b.name || "");
                      }
                      if (sortOption === "name_desc") {
                        return (b.name || "").localeCompare(a.name || "");
                      }
                      return 0;
                    });

                    return list.map((file, index) => (
                      <FileCard
                        key={`${file.cid}-${index}`}
                        file={file}
                        index={index}
                      />
                    ));
                  })()}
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
                <h1 className="text-2xl font-bold text-foreground">
                  Upload File
                </h1>
                <p className="text-muted-foreground">
                  Pin to IPFS and register on the blockchain
                </p>
              </div>

              <UploadZone
                onSuccess={() => {
                  loadProfileAndFiles(account);
                  setTab("files");
                }}
              />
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
                <h1 className="text-2xl font-bold text-foreground">
                  Your Profile
                </h1>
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
        initial={
          profile
            ? { ...profile, registered: profileComplete }
            : { registered: profileComplete }
        }
        onClose={() => setShowProfileModal(false)}
        onSubmit={handleProfileSubmit}
      />
    </div>
  );
}
