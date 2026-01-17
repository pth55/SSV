import React, { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { QRCodeSVG } from "qrcode.react";
import html2canvas from "html2canvas";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X, Download, Copy, Check, Mail, Share2 } from "./Icons";
import { useToast } from "@/hooks/use-toast";

interface ShareModalProps {
  open: boolean;
  fileName: string;
  cid: string;
  onClose: () => void;
}

export default function ShareModal({
  open,
  fileName,
  cid,
  onClose,
}: ShareModalProps) {
  const qrRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://gateway.pinata.cloud/ipfs/${cid}`;

  const handleDownloadQR = async () => {
    if (!qrRef.current) return;

    try {
      const canvas = await html2canvas(qrRef.current, {
        backgroundColor: "#ffffff",
        scale: 2,
      });

      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = `${fileName}-qr.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast({
        title: "QR code downloaded",
        description: "Your QR code has been saved to downloads",
      });
    } catch (err: any) {
      toast({
        title: "Download failed",
        description: err.message || "Could not download QR code",
        variant: "destructive",
      });
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast({
        title: "Link copied!",
        description: "IPFS link copied to clipboard",
      });
    } catch (err) {
      toast({
        title: "Copy failed",
        description: "Could not copy link",
        variant: "destructive",
      });
    }
  };

  const handleShareViaEmail = () => {
    const subject = encodeURIComponent(`Check out this file: ${fileName}`);
    const body = encodeURIComponent(
      `I wanted to share this file with you:\n\n${fileName}\n\n${shareUrl}`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Shared: ${fileName}`,
          text: `Check out this file: ${fileName}`,
          url: shareUrl,
        });
      } catch (err: any) {
        if (err.name !== "AbortError") {
          toast({
            title: "Share failed",
            description: "Could not share",
            variant: "destructive",
          });
        }
      }
    }
  };

  if (!open) return null;

  return createPortal(
    <AnimatePresence mode="wait">
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-md z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="glass-card-solid rounded-2xl w-80 p-5 shadow-2xl pointer-events-auto">
              {/* Header with Close Button */}
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">Share</h2>
                <button
                  onClick={onClose}
                  className="p-1 rounded-lg hover:bg-muted/80 transition-colors flex-shrink-0"
                  title="Close"
                >
                  <X className="w-5 h-5 text-foreground" />
                </button>
              </div>

              {/* File Name */}
              <p className="text-xs text-muted-foreground mb-3 truncate">
                {fileName}
              </p>

              {/* QR Code Section */}
              <div className="mb-4 flex justify-center">
                <div
                  ref={qrRef}
                  className="p-3 bg-white rounded-lg shadow-sm border border-border"
                >
                  <QRCodeSVG
                    value={shareUrl}
                    size={140}
                    level="H"
                    includeMargin={true}
                    fgColor="#000000"
                    bgColor="#ffffff"
                  />
                </div>
              </div>

              {/* QR Code Description */}
              <p className="text-xs text-muted-foreground text-center mb-3">
                Scan to open
              </p>

              {/* Share Link */}
              <div className="mb-3 p-2 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-2">
                  <code className="text-xs font-mono text-muted-foreground truncate flex-1 break-all">
                    {shareUrl}
                  </code>
                  <button
                    onClick={handleCopyLink}
                    className="p-1 rounded-md hover:bg-background transition-colors flex-shrink-0"
                    title="Copy link"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-primary" />
                    ) : (
                      <Copy className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                {/* Download QR */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-xs"
                  onClick={handleDownloadQR}
                >
                  <Download className="w-3.5 h-3.5" />
                  Download QR
                </Button>

                {/* Email Share */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-xs"
                  onClick={handleShareViaEmail}
                >
                  <Mail className="w-3.5 h-3.5" />
                  Email
                </Button>

                {/* Native Share (if available) */}
                {navigator.share && (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full text-xs"
                    onClick={handleNativeShare}
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    More Options
                  </Button>
                )}

                {/* Close Button */}
                <Button
                  variant="default"
                  size="sm"
                  className="w-full text-xs"
                  onClick={onClose}
                >
                  Close
                </Button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
