import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Wallet,
  Shield,
  Globe,
  Zap,
  Blocks,
  ArrowRight,
  Loader2,
  AlertCircle,
} from "@/components/Icons";
import { connectWallet, getAccounts } from "@/lib/contract";

export default function Landing() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    // Check if user just logged out - don't auto-redirect
    const loggedOut = sessionStorage.getItem("logged_out");
    if (loggedOut) {
      sessionStorage.removeItem("logged_out");
      return;
    }

    (async () => {
      try {
        const accs = await getAccounts();
        if (!mounted) return;
        if (accs && accs.length) {
          navigate("/dashboard");
        }
      } catch (e) {
        // silently ignore
      }
    })();
    return () => {
      mounted = false;
    };
  }, [navigate]);

  async function onConnect() {
    setError("");
    setLoading(true);
    try {
      const addr = await connectWallet(30000);
      console.log("Connected", addr);
      navigate("/dashboard");
    } catch (e: any) {
      console.error("connect error", e);
      const msg = e?.message ?? String(e);
      if (msg.toLowerCase().includes("timed out")) {
        setError(
          "Connection timed out. Please check your wallet and try again."
        );
      } else if (
        msg.toLowerCase().includes("meta") ||
        msg.toLowerCase().includes("not detected")
      ) {
        setError("MetaMask not detected. Please install MetaMask to continue.");
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  }

  const features = [
    {
      icon: Shield,
      title: "Immutable Records",
      description:
        "Your documents are permanently stored on the blockchain, ensuring tamper-proof verification.",
    },
    {
      icon: Globe,
      title: "Decentralized Storage",
      description:
        "Files are distributed across IPFS network, eliminating single points of failure.",
    },
    {
      icon: Zap,
      title: "Instant Access",
      description:
        "Retrieve your documents anytime, anywhere with just your wallet connection.",
    },
  ];

  return (
    <div className="min-h-screen mesh-gradient overflow-hidden">
      {/* Floating decorative elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -30, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute top-40 right-20 w-80 h-80 bg-accent/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute bottom-20 left-1/3 w-72 h-72 bg-primary/5 rounded-full blur-3xl"
        />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/25">
              <Blocks className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">
              Secure Student Vault
            </span>
          </div>
          <Button variant="glass" onClick={onConnect} disabled={loading}>
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Wallet className="w-4 h-4" />
            )}
            {loading ? "Connecting..." : "Connect Wallet"}
          </Button>
        </div>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-16 pb-24">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-border/50 text-sm font-medium text-foreground mb-6">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Powered by Ethereum & IPFS
              </div>

              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground leading-tight mb-6">
                Your Documents,{" "}
                <span className="gradient-text">Forever Secure</span>
              </h1>

              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
                Store your academic records on IPFS with blockchain-verified
                ownership. Decentralized, immutable, and always accessible.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                variant="hero"
                size="xl"
                onClick={onConnect}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Connecting...
                  </>
                ) : (
                  <>
                    <Wallet className="w-5 h-5" />
                    Connect Your Wallet
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </Button>
            </motion.div>

            {/* Error message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive"
              >
                <AlertCircle className="w-5 h-5" />
                <span className="text-sm">{error}</span>
              </motion.div>
            )}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-sm text-muted-foreground mt-6"
            >
              Already connected? You'll be redirected automatically.
            </motion.p>
          </div>

          {/* Features */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid md:grid-cols-3 gap-6"
          >
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1 }}
                className="glass-card-solid rounded-2xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 w-fit mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-6 border-t border-border/50">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
          Built with ❤️ using Ethereum, IPFS & Pinata
        </div>
      </footer>
    </div>
  );
}
