import { useState, useEffect } from 'react';
import { Bell, Sparkles, Coffee, AlertCircle, X, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'info' | 'barista';
}

interface NotificationsProps {
  toasts: ToastMessage[];
  onRemoveToast: (id: string) => void;
}

export default function Notifications({ toasts, onRemoveToast }: NotificationsProps) {
  return (
    <div
      id="notifications-container"
      className="fixed bottom-5 left-5 z-50 space-y-3.5 max-w-sm w-full pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
            className={`pointer-events-auto p-4 rounded-2xl shadow-2xl border flex items-start gap-3 justify-between ${
              toast.type === 'success'
                ? 'bg-emerald-650 text-white border-emerald-500'
                : toast.type === 'barista'
                ? 'bg-[#1E3932] text-white border-[#006241]/20'
                : 'bg-white dark:bg-[#1E3932] text-[#1E3932] dark:text-white border-gray-150 dark:border-white/10'
            }`}
          >
            {/* Action Icon */}
            <div className="shrink-0 pt-0.5">
              {toast.type === 'success' ? (
                <div className="p-1 rounded-full bg-white/20 text-white">
                  <Check className="w-4 h-4" />
                </div>
              ) : toast.type === 'barista' ? (
                <div className="p-1 rounded-full bg-amber-400 text-[#1E3932]">
                  <Coffee className="w-4 h-4" />
                </div>
              ) : (
                <div className="p-1 rounded-full bg-emerald-500/10 text-emerald-600">
                  <Bell className="w-4 h-4 animate-swing" />
                </div>
              )}
            </div>

            {/* Core Message Text */}
            <div className="flex-1 space-y-0.5 text-left">
              <span className="text-[9px] uppercase font-black uppercase tracking-wider text-gray-400 dark:text-gray-300 leading-none">
                {toast.type === 'barista' ? 'Barista Coach' : 'Starbucks Alert'}
              </span>
              <p className="text-xs font-bold leading-normal font-sans pr-1">
                {toast.text}
              </p>
            </div>

            {/* Dismiss Cross trigger */}
            <button
              onClick={() => onRemoveToast(toast.id)}
              className="p-1 rounded-full hover:bg-black/10 dark:hover:bg-white/10 text-gray-400 hover:text-gray-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
