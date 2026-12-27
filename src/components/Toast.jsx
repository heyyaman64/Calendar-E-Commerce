import React from 'react';
import { Check, Info, AlertCircle } from 'lucide-react';

export default function Toast({ toast }) {
  if (!toast) return null;

  const isError = toast.type === 'error';
  const isInfo = toast.type === 'info';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[120] animate-toast-pop pointer-events-none"
    >
      <div
        className={`flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium shadow-2xl backdrop-blur-xl ${
          isError
            ? 'border-red-500/40 bg-red-950/90 text-red-100'
            : isInfo
              ? 'border-white/15 bg-[#181b21]/95 text-[#f5f3ee]'
              : 'border-[#e5a952]/40 bg-[#181b21]/95 text-[#f5f3ee]'
        }`}
      >
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-full ${
            isError
              ? 'bg-red-500/20 text-red-300'
              : isInfo
                ? 'bg-white/10 text-white/80'
                : 'bg-[#e5a952]/20 text-[#e5a952]'
          }`}
        >
          {isError ? (
            <AlertCircle className="h-3.5 w-3.5" />
          ) : isInfo ? (
            <Info className="h-3.5 w-3.5" />
          ) : (
            <Check className="h-3.5 w-3.5" />
          )}
        </span>
        <span className="whitespace-nowrap">{toast.message}</span>
      </div>
    </div>
  );
}
