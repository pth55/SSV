import React from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FileText, Upload, ArrowRight } from "./Icons";

interface EmptyStateProps {
  onUpload: () => void;
}

export default function EmptyState({ onUpload }: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card-solid rounded-2xl p-12 text-center"
    >
      <div className="mx-auto w-20 h-20 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center mb-6">
        <FileText className="w-10 h-10 text-primary" />
      </div>
      
      <h3 className="text-xl font-semibold text-foreground mb-2">
        No files yet
      </h3>
      <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
        Your uploaded files will appear here. Start by uploading your first document to IPFS and registering it on-chain.
      </p>
      
      <Button variant="gradient" onClick={onUpload}>
        <Upload className="w-4 h-4" />
        Upload Your First File
        <ArrowRight className="w-4 h-4" />
      </Button>
    </motion.div>
  );
}
