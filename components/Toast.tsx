"use client";

import { Check, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ToastContainer() {
  const { toasts, dismissToast } = useCart();

  return (
    <div
      className="fixed bottom-6 right-6 z-[60] flex flex-col gap-3 pointer-events-none"
      aria-live="polite"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-start gap-3 bg-gray-900 text-white px-4 py-3 rounded-2xl shadow-2xl min-w-[280px] max-w-sm animate-toast-in"
        >
          <div className="w-7 h-7 bg-green-500 rounded-full flex items-center justify-center shrink-0 mt-0.5">
            <Check className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold">{toast.message}</p>
            <p className="text-xs text-gray-400 truncate mt-0.5">{toast.productName}</p>
          </div>
          <button
            onClick={() => dismissToast(toast.id)}
            className="text-gray-400 hover:text-white transition-colors mt-0.5 shrink-0"
            aria-label="Dismiss notification"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
