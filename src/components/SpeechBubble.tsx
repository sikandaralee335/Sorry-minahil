import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  message?: string;
  stage: number;
}

export const SpeechBubble: React.FC<Props> = ({ message, stage }) => {
  if (!message || stage === 0 || stage === 5) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={`${stage}-${message}`}
        initial={{ opacity: 0, y: 15, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.95 }}
        transition={{ type: 'spring', damping: 18, stiffness: 220 }}
        className="w-full max-w-lg mx-auto my-3 relative px-4"
      >
        <div className="relative bg-white/95 backdrop-blur-md border-2 border-pink-300 rounded-3xl p-4 sm:p-5 shadow-lg shadow-pink-200/50 text-center">
          {/* Top cute bow tag */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-400 to-rose-400 text-white text-xs font-bold px-3 py-0.5 rounded-full flex items-center gap-1.5 shadow-sm">
            <span>🎀</span>
            <span className="font-mali">Gulabo's Heart Note</span>
            <span>🎀</span>
          </div>

          <p className="text-[#682d49] text-base sm:text-lg font-medium leading-relaxed mt-1">
            "{message}"
          </p>

          {/* Pointer tail for speech bubble */}
          <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 w-5 h-5 bg-white border-r-2 border-b-2 border-pink-300 transform rotate-45" />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
