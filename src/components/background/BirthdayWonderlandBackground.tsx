import React from 'react';
import { motion } from 'framer-motion';

const FLOATING_BALLOONS = [
  { left: '6%', color: '#FAD4DF', rim: '#DE8AA2', size: 'w-9 h-12', duration: 15, delay: 0 },
  { left: '18%', color: '#E4D5FC', rim: '#9C82CA', size: 'w-8 h-11', duration: 17, delay: 2.2 },
  { left: '34%', color: '#CEE8FF', rim: '#78A7D2', size: 'w-7 h-10', duration: 16, delay: 4.1 },
  { left: '68%', color: '#FCE2CF', rim: '#D59674', size: 'w-8 h-11', duration: 18, delay: 1.4 },
  { left: '84%', color: '#FAD4DF', rim: '#DE8AA2', size: 'w-9 h-12', duration: 14.5, delay: 0.7 },
  { left: '93%', color: '#E4D5FC', rim: '#9C82CA', size: 'w-7 h-10', duration: 16.5, delay: 3.3 },
];

const SPARKLE_PARTICLES = [
  { left: '10%', top: '20%', symbol: '✦', color: '#E8B75C', dur: 4.4, delay: 0 },
  { left: '25%', top: '12%', symbol: '♡', color: '#EB6D8F', dur: 5.1, delay: 0.6 },
  { left: '39%', top: '86%', symbol: '✦', color: '#9D7FD1', dur: 4.7, delay: 1.1 },
  { left: '54%', top: '10%', symbol: '♡', color: '#EF7C9E', dur: 5.2, delay: 0.4 },
  { left: '72%', top: '84%', symbol: '✦', color: '#78AEE0', dur: 4.5, delay: 1.4 },
  { left: '86%', top: '22%', symbol: '♡', color: '#EB6D8F', dur: 5.3, delay: 0.9 },
  { left: '14%', top: '72%', symbol: '✦', color: '#F0BC5E', dur: 4.8, delay: 1.7 },
  { left: '91%', top: '64%', symbol: '♡', color: '#B689DB', dur: 4.6, delay: 0.3 },
];

/**
 * Full-screen pastel Birthday Wonderland backdrop:
 * dreamy silk gradient mesh, glossy pastel aura bokeh, floating balloons,
 * and twinkling sparkles/hearts.
 */
export const BirthdayWonderlandBackground: React.FC = () => {
  return (
    <div
      data-testid="pastel-birthday-background"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 15% 18%, #FFE7F0 0%, transparent 45%), radial-gradient(circle at 86% 20%, #E7F2FF 0%, transparent 46%), radial-gradient(circle at 22% 85%, #EFE4FF 0%, transparent 46%), radial-gradient(circle at 82% 84%, #FFF2DE 0%, transparent 45%), linear-gradient(155deg, #FFF5F8 0%, #F7EEFC 50%, #EDF6FF 100%)',
      }}
    >
      {/* Dreamy Pastel Silk Aura Orbs */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], x: [0, 14, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FBCFE0 0%, transparent 72%)' }}
      />
      <motion.div
        animate={{ scale: [1, 1.1, 1], y: [0, -14, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-28 w-[440px] h-[440px] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, #CEE7FF 0%, transparent 72%)' }}
      />
      <motion.div
        animate={{ scale: [1.05, 0.96, 1.05] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-28 left-1/3 w-[440px] h-[440px] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, #E7DAFF 0%, transparent 72%)' }}
      />

      {/* Glossy Drifting Pastel Birthday Balloons */}
      {FLOATING_BALLOONS.map((b, idx) => (
        <motion.div
          key={idx}
          initial={{ y: '108vh', opacity: 0.72 }}
          animate={{ y: ['108vh', '-16vh'], x: [0, 12, -10, 0] }}
          transition={{
            y: { duration: b.duration, repeat: Infinity, delay: b.delay, ease: 'linear' },
            x: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{ left: b.left }}
          className={`absolute ${b.size} opacity-70`}
        >
          <svg viewBox="0 0 38 56" fill="none" className="w-full h-full">
            <ellipse cx="19" cy="19" rx="14.5" ry="17.5" fill={b.color} stroke={b.rim} strokeWidth="1.4" />
            <path d="M12.5 13 Q14.5 8 18.5 8" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
            <polygon points="16,36 22,36 19,39" fill={b.color} stroke={b.rim} strokeWidth="1" />
            <path d="M19 39 Q15 46 21 54" stroke={b.rim} strokeWidth="1.2" fill="none" />
          </svg>
        </motion.div>
      ))}

      {/* Twinkling Confetti Sparkles & Pastel Hearts */}
      {SPARKLE_PARTICLES.map((item, idx) => (
        <motion.span
          key={idx}
          animate={{ y: [-6, 8, -6], scale: [0.88, 1.25, 0.88], opacity: [0.45, 0.95, 0.45] }}
          transition={{ duration: item.dur, repeat: Infinity, delay: item.delay, ease: 'easeInOut' }}
          style={{ left: item.left, top: item.top, color: item.color }}
          className="absolute text-base sm:text-xl select-none"
        >
          {item.symbol}
        </motion.span>
      ))}
    </div>
  );
};
