import React, { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  FileText,
  ExternalLink,
  Download,
  Clock,
  Folder,
  Copy,
  Check,
} from "./Icons";
import { IPFS_GATEWAY } from "@/lib/contract";
import type { FileData } from "@/lib/contract";

interface FileCardProps {
  file: FileData;
  index: number;
}

export default function FileCard({ file, index }: FileCardProps) {
  const [copied, setCopied] = useState(false);

  const ipfsLink = `${IPFS_GATEWAY}/ipfs/${file.cid}`;
  const timestamp = file.timestamp
    ? new Date(Number(file.timestamp) * 1000)
    : null;

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(file.cid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getFileIcon = () => {
    const category = file.category?.toLowerCase() || "";
    if (category.includes("image")) return "🖼️";
    if (category.includes("pdf")) return "📄";
    if (category.includes("video")) return "🎬";
    return "📁";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="glass-card-solid rounded-xl p-5 file-card-hover group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-4 mb-3">
        <div className="flex items-center gap-3 min-w-0">
          <div className="p-2.5 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 flex-shrink-0">
            <FileText className="w-5 h-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h3 className="font-semibold text-foreground truncate group-hover:text-primary transition-colors">
              {file.name}
            </h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground mt-0.5">
              <span className="flex items-center gap-1">
                <Folder className="w-3 h-3" />
                {file.category || "document"}
              </span>
              {timestamp && (
                <>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {timestamp.toLocaleDateString()}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        <span className="text-2xl flex-shrink-0">{getFileIcon()}</span>
      </div>

      {/* Description */}
      {file.description && (
        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
          {file.description}
        </p>
      )}

      {/* CID */}
      <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-2 mb-4">
        <code className="text-xs font-mono text-muted-foreground truncate flex-1">
          {file.cid}
        </code>
        <button
          onClick={copyToClipboard}
          className="p-1.5 rounded-md hover:bg-background transition-colors flex-shrink-0"
          title="Copy CID"
        >
          {copied ? (
            <Check className="w-4 h-4 text-primary" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <Button variant="default" size="sm" className="flex-1" asChild>
          <a href={ipfsLink} target="_blank" rel="noreferrer">
            <ExternalLink className="w-4 h-4" />
            Open
          </a>
        </Button>
        <Button variant="outline" size="sm" className="flex-1" asChild>
          <a href={ipfsLink} download={file.name}>
            <Download className="w-4 h-4" />
            Download
          </a>
        </Button>
      </div>
    </motion.div>
  );
}
