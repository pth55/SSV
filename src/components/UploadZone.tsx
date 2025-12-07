import React, { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, FileText, X, Loader2, Check, AlertCircle } from "./Icons";
import { uploadFileToPinata, addFileOnChain } from "@/lib/contract";
import { toast } from "@/hooks/use-toast";

interface UploadZoneProps {
  onSuccess: () => void;
}

type UploadStatus = "idle" | "uploading" | "registering" | "success" | "error";

export default function UploadZone({ onSuccess }: UploadZoneProps) {
  const [file, setFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [status, setStatus] = useState<UploadStatus>("idle");
  const [category, setCategory] = useState("document");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
      setError("");
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setStatus("uploading");
    setError("");

    try {
      // Upload to IPFS via Pinata
      const cid = await uploadFileToPinata(file);

      setStatus("registering");

      // Register on blockchain
      await addFileOnChain(
        file.name,
        cid,
        category,
        description || `${file.type} uploaded via Secure Student Vault`
      );

      setStatus("success");
      toast({
        title: "File uploaded successfully!",
        description: `Your file has been pinned to IPFS and registered on-chain.`,
      });

      // Reset after success
      setTimeout(() => {
        setFile(null);
        setCategory("document");
        setDescription("");
        setStatus("idle");
        onSuccess();
      }, 2000);
    } catch (err: any) {
      console.error("Upload error:", err);
      setStatus("error");
      setError(err.message || "Upload failed. Please try again.");
      toast({
        title: "Upload failed",
        description: err.message || "Something went wrong. Please try again.",
        variant: "destructive",
      });
    }
  };

  const resetUpload = () => {
    setFile(null);
    setStatus("idle");
    setError("");
  };

  return (
    <div className="space-y-6">
      {/* Drop Zone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`
          relative rounded-2xl border-2 border-dashed p-8 text-center transition-all duration-300
          ${
            dragActive
              ? "border-primary bg-primary/5 scale-[1.02]"
              : "border-border hover:border-primary/50"
          }
          ${file ? "bg-muted/30" : ""}
        `}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          onChange={handleFileChange}
          disabled={status !== "idle"}
        />

        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <div>
                <p className="text-lg font-medium text-foreground">
                  Drop your file here
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  or click to browse from your device
                </p>
              </div>
              <p className="text-xs text-muted-foreground">
                Files will be pinned to IPFS and registered on-chain
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="file"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-center gap-4">
                <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-accent">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-foreground truncate max-w-[200px]">
                    {file.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {(file.size / 1024).toFixed(1)} KB
                  </p>
                </div>
                {status === "idle" && (
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      resetUpload();
                    }}
                    className="p-2 rounded-full hover:bg-muted transition-colors"
                  >
                    <X className="w-5 h-5 text-muted-foreground" />
                  </button>
                )}
              </div>

              {/* Status indicators */}
              {status === "uploading" && (
                <div className="flex items-center justify-center gap-2 text-primary">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Uploading to IPFS...</span>
                </div>
              )}
              {status === "registering" && (
                <div className="flex items-center justify-center gap-2 text-accent">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Registering on blockchain...</span>
                </div>
              )}
              {status === "success" && (
                <div className="flex items-center justify-center gap-2 text-primary">
                  <Check className="w-5 h-5" />
                  <span>Successfully uploaded!</span>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center justify-center gap-2 text-destructive">
                  <AlertCircle className="w-5 h-5" />
                  <span>Upload failed</span>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Error message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-xl bg-destructive/10 border border-destructive/20"
        >
          <p className="text-sm text-destructive">{error}</p>
        </motion.div>
      )}

      {/* Options */}
      {file && status === "idle" && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="category" className="text-sm font-medium">
                Category
              </Label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="mt-1 w-full h-11 rounded-lg border border-input bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="document">Document</option>
                <option value="certificate">Certificate</option>
                <option value="transcript">Transcript</option>
                <option value="assignment">Assignment</option>
                <option value="project">Project</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <Label htmlFor="description" className="text-sm font-medium">
                Description
              </Label>
              <Input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief description..."
                className="mt-1"
              />
            </div>
          </div>

          <Button
            variant="gradient"
            size="lg"
            className="w-full"
            onClick={handleUpload}
          >
            <Upload className="w-5 h-5" />
            Upload to IPFS & Register On-Chain
          </Button>
        </motion.div>
      )}

      {/* Retry button */}
      {status === "error" && (
        <Button variant="outline" className="w-full" onClick={resetUpload}>
          Try Again
        </Button>
      )}
    </div>
  );
}
