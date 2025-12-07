import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  Wallet,
  LogOut,
  FileText,
  Upload,
  User,
  Copy,
  Check,
  Blocks,
} from "./Icons";

interface NavbarProps {
  account: string | null;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout: () => void;
}

export default function Navbar({
  account,
  activeTab,
  onTabChange,
  onLogout,
}: NavbarProps) {
  const [copied, setCopied] = useState(false);

  const tabs = [
    { id: "files", label: "Files", icon: FileText },
    { id: "upload", label: "Upload", icon: Upload },
    { id: "profile", label: "Profile", icon: User },
  ];

  const copyAddress = async () => {
    if (!account) return;
    await navigator.clipboard.writeText(account);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const truncateAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 w-full"
    >
      <div className="glass-card border-b border-border/50 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent">
                <Blocks className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg gradient-text hidden sm:block">
                Secure Student Vault
              </span>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 bg-muted/50 rounded-xl p-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                    ${
                      activeTab === tab.id
                        ? "bg-white shadow-sm text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }
                  `}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Account */}
            <div className="flex items-center gap-3">
              {account && (
                <button
                  onClick={copyAddress}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                >
                  <Wallet className="w-4 h-4 text-primary" />
                  <span className="text-sm font-mono font-medium">
                    {truncateAddress(account)}
                  </span>
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-primary" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-muted-foreground" />
                  )}
                </button>
              )}
              <Button
                variant="ghost"
                size="icon"
                onClick={onLogout}
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
