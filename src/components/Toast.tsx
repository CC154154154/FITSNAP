import React from 'react';
import { CuteSparkleStarIcon } from './CuteIcons';

interface ToastProps {
  message: string | null;
  icon?: string;
}

export const Toast: React.FC<ToastProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-light-inverse-surface/95 backdrop-blur-md text-light-inverse-on-surface border border-white/20 shadow-[0_10px_28px_-8px_rgba(58,43,69,0.45)] flex items-center gap-2 max-w-[90vw] transition-all duration-150"
    >
      <CuteSparkleStarIcon className="w-4 h-4 shrink-0" />
      <span className="font-label text-[12px] font-semibold truncate">{message}</span>
    </div>
  );
};
