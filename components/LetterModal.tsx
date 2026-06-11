"use client";

import { AnimatePresence, motion } from "framer-motion";

type LetterModalProps = {
  isOpen: boolean;
  letterText: string;
  onClose: () => void;
};

export function LetterModal({ isOpen, letterText, onClose }: LetterModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="absolute inset-0 z-40 flex items-center justify-center bg-black/70 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label="Carta romantica"
        >
          <motion.div
            className="glass max-h-[80dvh] w-full max-w-sm overflow-y-auto rounded-3xl p-6"
            initial={{ y: 30, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.97, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <h3 className="mb-4 text-2xl font-bold text-white">Sua carta</h3>
            <p className="whitespace-pre-line text-base leading-relaxed text-slate-100">{letterText}</p>
            <button
              type="button"
              aria-label="Fechar carta"
              onClick={onClose}
              className="mt-6 w-full rounded-2xl bg-white/15 px-4 py-3 text-base font-semibold text-white transition hover:bg-white/25"
            >
              Fechar
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
