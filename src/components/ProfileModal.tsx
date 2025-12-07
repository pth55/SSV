import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, User, Loader2 } from "./Icons";

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (data: { name: string; roll: string; phone: string; dob: string; other: string }) => Promise<void>;
  initial?: {
    name?: string;
    rollnum?: string;
    phone?: string;
    dob?: string;
    otherInfo?: string;
    registered?: boolean;
  };
}

export default function ProfileModal({ open, onClose, onSubmit, initial = {} }: ProfileModalProps) {
  const [name, setName] = useState(initial.name || "");
  const [roll, setRoll] = useState(initial.rollnum || "");
  const [phone, setPhone] = useState(initial.phone || "");
  const [dob, setDob] = useState(initial.dob || "");
  const [other, setOther] = useState(initial.otherInfo || "");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (open) {
      setName(initial.name || "");
      setRoll(initial.rollnum || "");
      setPhone(initial.phone || "");
      setDob(initial.dob || "");
      setOther(initial.otherInfo || "");
      setErrors({});
    }
  }, [open, initial]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = "Name is required";
    if (!roll.trim()) newErrors.roll = "Roll number is required";
    if (phone && !/^\+?[\d\s-]{10,}$/.test(phone)) newErrors.phone = "Invalid phone format";
    if (dob && !/^\d{4}-\d{2}-\d{2}$/.test(dob)) newErrors.dob = "Use YYYY-MM-DD format";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      await onSubmit({ name, roll, phone, dob, other });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-md glass-card-solid rounded-2xl p-6 shadow-2xl"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5 text-muted-foreground" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-accent">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">
                  {initial.registered ? "Update Profile" : "Complete Your Profile"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {initial.registered ? "Update your on-chain student record" : "Register your student profile on the blockchain"}
                </p>
              </div>
            </div>

            {/* Form */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="name" className="text-sm font-medium">Full Name *</Label>
                <Input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className={errors.name ? "border-destructive" : ""}
                />
                {errors.name && <p className="text-xs text-destructive mt-1">{errors.name}</p>}
              </div>

              <div>
                <Label htmlFor="roll" className="text-sm font-medium">Roll Number *</Label>
                <Input
                  id="roll"
                  value={roll}
                  onChange={(e) => setRoll(e.target.value)}
                  placeholder="e.g., 2024CS001"
                  className={errors.roll ? "border-destructive" : ""}
                />
                {errors.roll && <p className="text-xs text-destructive mt-1">{errors.roll}</p>}
              </div>

              <div>
                <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                <Input
                  id="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+1 234 567 8900"
                  className={errors.phone ? "border-destructive" : ""}
                />
                {errors.phone && <p className="text-xs text-destructive mt-1">{errors.phone}</p>}
              </div>

              <div>
                <Label htmlFor="dob" className="text-sm font-medium">Date of Birth</Label>
                <Input
                  id="dob"
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  className={errors.dob ? "border-destructive" : ""}
                />
                {errors.dob && <p className="text-xs text-destructive mt-1">{errors.dob}</p>}
              </div>

              <div>
                <Label htmlFor="other" className="text-sm font-medium">Additional Info</Label>
                <Input
                  id="other"
                  value={other}
                  onChange={(e) => setOther(e.target.value)}
                  placeholder="Department, course, etc."
                />
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-6">
              <Button
                variant="outline"
                className="flex-1"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                variant="gradient"
                className="flex-1"
                onClick={handleSubmit}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Processing...
                  </>
                ) : (
                  initial.registered ? "Update Profile" : "Register"
                )}
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
