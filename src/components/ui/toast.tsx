"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { X, CheckCircle, AlertCircle, Info } from "lucide-react";

interface ToastProps {
  message: string;
  description?: string;
  type?: "success" | "error" | "info";
  onClose: () => void;
}

export function Toast({ message, description, type = "success", onClose }: ToastProps) {
  // Auto-dismiss pauses while the pointer or keyboard focus is inside the toast (WCAG 2.2.1).
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    if (paused) return;
    const timer = setTimeout(onClose, 6000);
    return () => clearTimeout(timer);
  }, [onClose, paused]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-700 dark:text-green-300" aria-hidden="true" />,
    error: <AlertCircle className="w-5 h-5 text-red-700 dark:text-red-300" aria-hidden="true" />,
    info: <Info className="w-5 h-5 text-blue-700 dark:text-blue-300" aria-hidden="true" />,
  };

  const backgrounds = {
    success: "bg-green-50 text-green-950 border-green-300 dark:bg-green-950 dark:text-green-50 dark:border-green-700",
    error: "bg-red-50 text-red-950 border-red-300 dark:bg-red-950 dark:text-red-50 dark:border-red-700",
    info: "bg-blue-50 text-blue-950 border-blue-300 dark:bg-blue-950 dark:text-blue-50 dark:border-blue-700",
  };

  return (
    <div
      role={type === "error" ? "alert" : "status"}
      aria-live={type === "error" ? "assertive" : "polite"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn(
        "fixed top-4 left-1/2 -translate-x-1/2 z-50",
        "w-[calc(100%-2rem)] max-w-[500px]",
        "animate-in slide-in-from-top-2 fade-in duration-300"
      )}
    >
      <div
        className={cn(
          "rounded-lg border p-4 shadow-lg",
          backgrounds[type]
        )}
      >
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0">{icons[type]}</div>
          <div className="flex-1">
            <p className="font-semibold text-sm">{message}</p>
            {description && (
              <p className="text-sm mt-1 opacity-90">{description}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss notification"
            className="flex-shrink-0 rounded-md p-1 hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

// Toast Context and Provider
interface ToastContextType {
  showToast: (message: string, description?: string, type?: "success" | "error" | "info") => void;
}

const ToastContext = React.createContext<ToastContextType | undefined>(undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = React.useState<{
    message: string;
    description?: string;
    type?: "success" | "error" | "info";
  } | null>(null);

  const showToast = React.useCallback(
    (message: string, description?: string, type: "success" | "error" | "info" = "success") => {
      setToast({ message, description, type });
    },
    []
  );

  const closeToast = React.useCallback(() => {
    setToast(null);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <Toast
          message={toast.message}
          description={toast.description}
          type={toast.type}
          onClose={closeToast}
        />
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = React.useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
}