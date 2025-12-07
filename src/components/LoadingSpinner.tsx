import React from "react";
import { motion } from "framer-motion";
import { Blocks } from "./Icons";

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({ message = "Loading..." }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="p-4 rounded-2xl bg-gradient-to-br from-primary to-accent mb-4"
      >
        <Blocks className="w-8 h-8 text-white" />
      </motion.div>
      <p className="text-muted-foreground">{message}</p>
    </div>
  );
}
