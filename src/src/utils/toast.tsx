import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type Listener = (message: string | null) => void;
let currentMessage: string | null = null;
let timeoutId: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<Listener>();

const notify = () => listeners.forEach((l) => l(currentMessage));

const show = (message: string) => {
  if (timeoutId) clearTimeout(timeoutId);
  currentMessage = message;
  notify();
  timeoutId = setTimeout(() => {
    currentMessage = null;
    notify();
  }, 4000);
};

export const toast = {
  success: (message: string) => show(message),
  error: (message: string) => show(message),
  info: (message: string) => show(message),
  warning: (message: string) => show(message),
};

export const ToastContainer = () => {
  const [message, setMessage] = useState<string | null>(currentMessage);

  useEffect(() => {
    listeners.add(setMessage);
    return () => { listeners.delete(setMessage); };
  }, []);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key="toast"
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 120, opacity: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="
            fixed top-6 right-6 z-[9999]
            min-w-[260px] max-w-[360px]
            bg-[#020617]/90 backdrop-blur
            border border-teal-500/30
            text-white
            px-6 py-4
            rounded-xl
            shadow-[0_0_25px_rgba(20,184,166,0.25)]
          "
        >
          <p className="text-sm font-medium tracking-wide">
            {message}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
