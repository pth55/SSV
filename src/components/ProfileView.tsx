import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { User, Clock, Shield, ChevronRight } from "./Icons";
import type { ProfileData } from "@/lib/contract";

interface ProfileViewProps {
  profile: ProfileData | null;
  onEdit: () => void;
}

export default function ProfileView({ profile, onEdit }: ProfileViewProps) {
  const registeredAt = profile?.registeredAt 
    ? new Date(Number(profile.registeredAt) * 1000) 
    : null;

  const fields = [
    { label: "Full Name", value: profile?.name, icon: "👤" },
    { label: "Roll Number", value: profile?.rollnum, icon: "🎓" },
    { label: "Phone", value: profile?.phone, icon: "📱" },
    { label: "Date of Birth", value: profile?.dob, icon: "📅" },
    { label: "Additional Info", value: profile?.otherInfo, icon: "📝" },
  ];

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card-solid rounded-2xl p-6"
      >
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl">
              {profile?.name ? profile.name.charAt(0).toUpperCase() : "?"}
            </div>
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                {profile?.name || "No name set"}
              </h2>
              <p className="text-muted-foreground">
                {profile?.rollnum || "No roll number"}
              </p>
              {registeredAt && (
                <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                  <Shield className="w-3.5 h-3.5 text-primary" />
                  <span>Registered on-chain {registeredAt.toLocaleDateString()}</span>
                </div>
              )}
            </div>
          </div>
          <Button variant="outline" onClick={onEdit}>
            Edit Profile
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      {/* Profile Details */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card-solid rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <User className="w-5 h-5 text-primary" />
          Profile Details
        </h3>
        
        <div className="space-y-4">
          {fields.map((field, index) => (
            <motion.div
              key={field.label}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 + index * 0.05 }}
              className="flex items-center justify-between py-3 border-b border-border/50 last:border-0"
            >
              <div className="flex items-center gap-3">
                <span className="text-lg">{field.icon}</span>
                <span className="text-sm text-muted-foreground">{field.label}</span>
              </div>
              <span className="font-medium text-foreground">
                {field.value || <span className="text-muted-foreground italic">Not set</span>}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Blockchain Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card-solid rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-accent" />
          Blockchain Record
        </h3>
        
        <div className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Registration Status</span>
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary font-medium">
              Verified On-Chain
            </span>
          </div>
          {registeredAt && (
            <div className="flex items-center justify-between">
              <span className="text-muted-foreground">Registration Date</span>
              <span className="font-medium">{registeredAt.toLocaleString()}</span>
            </div>
          )}
          <div className="flex items-center justify-between">
            <span className="text-muted-foreground">Network</span>
            <span className="font-medium">Ethereum</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
