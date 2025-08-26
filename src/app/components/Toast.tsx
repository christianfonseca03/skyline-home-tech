"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { useToast } from "./utils/useToast";

export type ToastType = "success" | "error" | "info";

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
}

interface ToastProps {
  toast: Toast;
}

export function ToastComponent({ toast }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const { removeToast } = useToast();

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => removeToast(toast.id), 300); // Remove após a animação
    }, toast.duration || 3000);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, removeToast]);

  const getToastStyles = () => {
    switch (toast.type) {
      case "success":
        return "bg-accent text-accent-content border-accent";
      case "error":
        return "bg-red-500 text-white border-red-600";
      case "info":
        return "bg-blue-500 text-white border-blue-600";
      default:
        return "bg-gray-500 text-white border-gray-600";
    }
  };

  return (
    <div
      className={`
        fixed top-4 left-1/2 transform -translate-x-1/2 z-50
        max-w-sm w-[calc(100vw-2rem)] mx-4
        p-4 rounded-lg shadow-lg border
        transition-all duration-300 ease-in-out
        ${getToastStyles()}
        ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"}
      `}
    >
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium">{toast.message}</p>
        <button
          onClick={() => {
            setIsVisible(false);
            setTimeout(() => removeToast(toast.id), 300);
          }}
          className="ml-3 text-current hover:opacity-70 transition-opacity"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
}

interface ToastContainerProps {
  toasts: Toast[];
}

export function ToastContainer({ toasts }: ToastContainerProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
      {toasts.map((toast, index) => (
        <div
          key={toast.id}
          className="pointer-events-auto"
          style={{
            transform: `translateY(${index * 80}px)`,
            transition: "transform 0.3s ease-in-out",
          }}
        >
          <ToastComponent toast={toast} />
        </div>
      ))}
    </div>
  );
}
