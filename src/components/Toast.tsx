import React, { useEffect } from 'react';
import { CheckCircle2, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const t = setTimeout(onClose, 4500);
    return () => clearTimeout(t);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-[70] max-w-sm bg-[#111111] text-white rounded-[16px] shadow-[0_12px_32px_rgba(0,0,0,0.24)] px-4 py-3.5 flex items-start gap-3"
    >
      <CheckCircle2 className="w-5 h-5 text-[#FF3B4F] shrink-0 mt-0.5" aria-hidden="true" />
      <p className="text-[14px] leading-snug flex-1">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="text-white/70 hover:text-white p-0.5"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
