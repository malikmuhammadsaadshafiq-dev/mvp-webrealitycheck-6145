"use client";

import { useEffect } from "react";
import { cn } from "@/lib/utils";
import { CheckCircle, XCircle, X } from "lucide-react";

interface ToastProps {
  message: string;
  type: "success" | "error";
  onClose: () => void;
}

export function Toast({ message, type, onClose }: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className="fixed bottom-4 right-4 z-50 animate-in slide-in-from-bottom-2 fade-in duration-150">
      <div className={cn("flex items-center gap-3 px-4 py-3 rounded-card shadow-lg border", type === "success" && "bg-raised border-success/20 text-success", type === "error" && "bg-raised border-error/20 text-error")}>
        {type === "success" ? <CheckCircle className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
        <span className="text-sm font-medium">{message}</span>
        <button onClick={onClose} className="ml-2 p-1 hover:bg-white/10 rounded transition-colors">
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}