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
  Share2,
} from "./Icons";
import type { FileData } from "@/lib/contract";
import { useToast } from "@/hooks/use-toast";
import { useShareModal } from "@/hooks/use-share-modal";
import { requestPinataSignedUrl } from "@/lib/pinata";
import LoadingSpinner from "@/components/LoadingSpinner";
import ShareModal from "@/components/ShareModal";

const IPFS_GATEWAY = "https://gateway.pinata.cloud";

interface FileCardProps {
  file: FileData;
  index: number;
}

export default function FileCard({ file, index }: FileCardProps) {
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();
  const [openLoading, setOpenLoading] = useState(false);
  const [downloadLoading, setDownloadLoading] = useState(false);

  const modalId = `share-${file.cid}`;
  const { isOpen, open, close } = useShareModal(modalId);

  const ipfsLink = `${IPFS_GATEWAY}/ipfs/${file.cid}`;
  const timestamp = file.timestamp
    ? new Date(Number(file.timestamp) * 1000)
    : null;

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(file.cid);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    setDownloadLoading(true);
    const pending = toast({
      title: "Preparing download...",
      description: "Generating secure link",
    });
    try {
      const gatewayDomain = import.meta.env.VITE_PINATA_GATEWAY_URL as
        | string
        | undefined;
      const fileUrl = gatewayDomain
        ? `https://${gatewayDomain}/files/${file.cid}`
        : ipfsLink;
      const signed = await requestPinataSignedUrl(fileUrl, 5);

      pending.update({
        title: "Downloading...",
        description: "Starting transfer",
      });

      const fileResp = await fetch(signed);
      if (!fileResp.ok) {
        const txt = await fileResp.text().catch(() => "");
        pending.update({
          title: "Download failed",
          description: txt || `HTTP ${fileResp.status}`,
        });
        return;
      }

      const blob = await fileResp.blob();
      const objectUrl = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = objectUrl;
      a.download = file.name || "download";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(objectUrl);

      pending.update({
        title: "Download started",
        description: "Check your browser's downloads",
      });
      setTimeout(() => pending.dismiss(), 2500);
    } catch (err: any) {
      pending.update({
        title: "Error",
        description: String(err?.message || err),
      });
    } finally {
      setDownloadLoading(false);
    }
  };

  const handleOpen = async () => {
    setOpenLoading(true);
    // open a blank tab synchronously to avoid popup blockers
    const newWin = window.open("about:blank", "_blank", "noopener,noreferrer");
    const pending = toast({
      title: "Preparing link...",
      description: "Generating secure view link",
    });
    try {
      const gatewayDomain = import.meta.env.VITE_PINATA_GATEWAY_URL as
        | string
        | undefined;
      const fileUrl = gatewayDomain
        ? `https://${gatewayDomain}/files/${file.cid}`
        : ipfsLink;
      const signed = await requestPinataSignedUrl(fileUrl, 10);

      pending.update({
        title: "Opening file",
        description: "Opening in a new tab",
      });

      if (newWin) {
        try {
          // Try direct navigation first
          newWin.location.href = signed;
        } catch (navErr) {
          // If navigation fails, write a small redirect page into the opened tab
          try {
            const html = `<!doctype html><meta charset="utf-8"><title>Opening file...</title><meta http-equiv="refresh" content="0;url=${signed}"><body style="font-family:system-ui,Segoe UI,Roboto,Helvetica,Arial;margin:24px">Opening file... <a href="${signed}" target="_blank">Open</a></body>`;
            newWin.document.open();
            newWin.document.write(html);
            newWin.document.close();
          } catch (writeErr) {
            // Last resort: open new tab with signed URL
            window.open(signed, "_blank", "noopener,noreferrer");
          }
        }
      } else {
        // Popup blocked: open the signed URL in a new tab (single tab)
        window.open(signed, "_blank", "noopener,noreferrer");
      }

      setTimeout(() => pending.dismiss(), 2500);
    } catch (err: any) {
      pending.update({
        title: "Error",
        description: String(err?.message || err),
      });
      try {
        newWin?.close();
      } catch (e) {}
    } finally {
      setOpenLoading(false);
    }
  };

  const getFileIcon = () => {
    // Prefer using the filename extension for more reliable type detection
    const name = file.name || "";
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

    if (imageExt.includes(ext)) return "🖼️";
    if (videoExt.includes(ext)) return "🎬";
    if (pdfExt.includes(ext)) return "📄";
    if (docExt.includes(ext)) return "📄";
    if (audioExt.includes(ext)) return "🎵";
    if (archiveExt.includes(ext)) return "🗜️";

    // Fallback: try category field, then generic folder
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
        <Button
          variant="default"
          size="sm"
          className="flex-1"
          onClick={handleOpen}
        >
          <ExternalLink className="w-4 h-4" />
          Open
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1"
          onClick={handleDownload}
        >
          <Download className="w-4 h-4" />
          Download
        </Button>
        <Button variant="outline" size="sm" className="flex-1" onClick={open}>
          <Share2 className="w-4 h-4" />
          Share
        </Button>
      </div>

      {/* Share Modal */}
      <ShareModal
        open={isOpen}
        fileName={file.name || "File"}
        cid={file.cid}
        onClose={close}
      />
    </motion.div>
  );
}
