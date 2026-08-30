import React, { useMemo } from 'react';
import { motion } from 'motion/react';

interface FloatingItem {
  id: number;
  type: 'bow' | 'heart' | 'star' | 'strawberry' | 'sparkle';
  left: string;
  top: string;
  size: number;
  duration: number;
  delay: number;
  rotate: number;
}

export const FloatingElements: React.FC<{ stage: number }> = ({ stage }) => {
  const items = useMemo<FloatingItem[]>(() => {
    const types: FloatingItem['type'][] = ['bow', 'heart', 'star', 'strawberry', 'sparkle'];
    return Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      type: types[i % types.length],
      left: `${(i * 19 + 7) % 94}%`,
      top: `${(i * 23 + 11) % 90}%`,
      size: 20 + (i % 4) * 8,
      duration: 5 + (i % 5) * 2,
      delay: (i % 6) * 0.8,
      rotate: (i * 45) % 360,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Soft pastel decorative clouds */}
      <div className="absolute top-6 -left-12 w-64 h-32 bg-white/60 rounded-full blur-sm" />
      <div className="absolute top-16 -right-16 w-80 h-40 bg-pink-100/70 rounded-full blur-sm" />
      <div className="absolute -bottom-10 left-1/4 w-96 h-48 bg-pink-50/80 rounded-full blur-md" />

      {/* Floating Sanrio Motifs */}
      {items.map((item) => (
        <motion.div
          key={item.id}
          className="absolute text-pink-400 select-none opacity-45"
          style={{
            left: item.left,
            top: item.top,
          }}
          animate={{
            y: [0, -22, 0],
            x: [0, 10, 0],
            rotate: [item.rotate, item.rotate + 18, item.rotate],
            scale: stage === 5 ? [1, 1.25, 1] : [1, 1.08, 1],
            opacity: stage === 3 ? 0.25 : stage === 5 ? 0.75 : 0.45,
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: 'easeInOut',
          }}
        >
          {item.type === 'bow' && (
            <svg width={item.size} height={item.size * 0.75} viewBox="0 0 40 30" fill="currentColor">
              <ellipse cx="12" cy="15" rx="10" ry="8" fill="#ff758f" />
              <ellipse cx="28" cy="15" rx="10" ry="8" fill="#ff758f" />
              <circle cx="20" cy="15" r="6" fill="#e63946" />
              <circle cx="17" cy="13" r="2" fill="#fff" opacity="0.8" />
            </svg>
          )}
          {item.type === 'heart' && (
            <span style={{ fontSize: item.size * 0.8 }} className="text-pink-400">
              💖
            </span>
          )}
          {item.type === 'star' && (
            <span style={{ fontSize: item.size * 0.75 }} className="text-amber-300">
              ⭐
            </span>
          )}
          {item.type === 'strawberry' && (
            <span style={{ fontSize: item.size * 0.8 }} className="text-red-400">
              🍓
            </span>
          )}
          {item.type === 'sparkle' && (
            <span style={{ fontSize: item.size * 0.7 }} className="text-pink-300">
              ✨
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
};
