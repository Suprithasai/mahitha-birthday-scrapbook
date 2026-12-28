import React from 'react';
import { motion } from 'framer-motion';
import { ShinchanCharacter } from '../shinchan/ShinchanCharacter';

const FLOATING_BALLOONS = [
  { left: '8%', color: '#FADADD', stringColor: '#D98CA1', size: 'w-9 h-12', duration: 14, delay: 0 },
  { left: '22%', color: '#E2D4FA', stringColor: '#9E85C9', size: 'w-8 h-11', duration: 16, delay: 2.5 },
  { left: '46%', color: '#CBE7FF', stringColor: '#79A9D4', size: 'w-7 h-10', duration: 15, delay: 1.2 },
  { left: '74%', color: '#FCE3D2', stringColor: '#D69977', size: 'w-9 h-12', duration: 17, delay: 3.1 },
  { left: '89%', color: '#FADADD', stringColor: '#D98CA1', size: 'w-8 h-11', duration: 13.5, delay: 0.8 },
];

const SPARKLE_CONFETTI = [
  { left: '12%', top: '24%', icon: '✦', color: '#E9B95C', dur: 4.5, delay: 0 },
  { left: '28%', top: '14%', icon: '♡', color: '#EB6B8B', dur: 5.2, delay: 0.6 },
  { left: '41%', top: '76%', icon: '✦', color: '#9D7FD1', dur: 4.8, delay: 1.1 },
  { left: '58%', top: '18%', icon: '♡', color: '#F07C9C', dur: 5.0, delay: 0.4 },
  { left: '72%', top: '72%', icon: '✦', color: '#78AEE0', dur: 4.6, delay: 1.5 },
  { left: '84%', top: '28%', icon: '♡', color: '#EB6B8B', dur: 5.4, delay: 0.9 },
  { left: '18%', top: '64%', icon: '★', color: '#F3C262', dur: 4.9, delay: 1.8 },
  { left: '66%', top: '38%', icon: '✦', color: '#E9B95C', dur: 4.3, delay: 0.3 },
];

/**
 * Full-screen pastel Shinchan Birthday Wonderland background:
 * pastel pink, lavender, baby blue & cream gradient, floating balloons, hearts,
 * confetti sparkles, ribbon bunting, and transparent animated Shinchan characters.
 */
export const BirthdayWonderlandBackground: React.FC = () => {
  return (
    <div
      data-testid="shinchan-birthday-background"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{
        background:
          'linear-gradient(145deg, #FDE8F0 0%, #F2E8FC 36%, #E4F2FE 70%, #FFF8EC 100%)',
      }}
    >
      {/* Soft Glowing Pastel Aura Orbs */}
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #FADADD 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-1/3 -right-24 w-96 h-96 rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, #D8ECFF 0%, transparent 70%)' }}
      />
      <div
        className="absolute -bottom-24 left-1/3 w-96 h-96 rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, #E6D8FA 0%, transparent 70%)' }}
      />

      {/* Top Birthday Ribbon & Pastel Bunting Flags */}
      <svg
        viewBox="0 0 1200 54"
        preserveAspectRatio="none"
        className="absolute top-0 inset-x-0 w-full h-9 sm:h-12 opacity-85"
      >
        <path
          d="M0 6 Q300 26 600 8 T1200 8"
          fill="none"
          stroke="#DCAEC0"
          strokeWidth="2"
        />
        {[
          { x: 70, c: '#FADADD' },
          { x: 170, c: '#E8E0F7' },
          { x: 270, c: '#CFE7FF' },
          { x: 370, c: '#FCE3D2' },
          { x: 470, c: '#FADADD' },
          { x: 570, c: '#E8E0F7' },
          { x: 670, c: '#CFE7FF' },
          { x: 770, c: '#FCE3D2' },
          { x: 870, c: '#FADADD' },
          { x: 970, c: '#E8E0F7' },
          { x: 1070, c: '#CFE7FF' },
        ].map((flag, i) => (
          <polygon
            key={i}
            points={`${flag.x},10 ${flag.x + 34},12 ${flag.x + 17},38`}
            fill={flag.c}
            stroke="#DFB6C4"
            strokeWidth="1.2"
          />
        ))}
      </svg>

      {/* Drifting Pastel Birthday Balloons */}
      {FLOATING_BALLOONS.map((b, idx) => (
        <motion.div
          key={idx}
          initial={{ y: '108vh', opacity: 0.7 }}
          animate={{ y: ['108vh', '-18vh'], x: [0, 14, -10, 0] }}
          transition={{
            y: { duration: b.duration, repeat: Infinity, delay: b.delay, ease: 'linear' },
            x: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          }}
          style={{ left: b.left }}
          className={`absolute ${b.size} opacity-65`}
        >
          <svg viewBox="0 0 36 52" fill="none" className="w-full h-full">
            <ellipse cx="18" cy="18" rx="14" ry="17" fill={b.color} stroke={b.stringColor} strokeWidth="1.5" />
            <path d="M12 12 Q14 7 18 7" stroke="#FFFDF8" strokeWidth="2" strokeLinecap="round" opacity="0.8" />
            <path d="M18 35 Q15 43 20 50" stroke={b.stringColor} strokeWidth="1.3" />
          </svg>
        </motion.div>
      ))}

      {/* Twinkling Birthday Hearts, Stars & Confetti Sparkles */}
      {SPARKLE_CONFETTI.map((item, idx) => (
        <motion.span
          key={idx}
          animate={{ y: [-7, 9, -7], scale: [0.9, 1.25, 0.9], opacity: [0.45, 0.95, 0.45] }}
          transition={{ duration: item.dur, repeat: Infinity, delay: item.delay, ease: 'easeInOut' }}
          style={{ left: item.left, top: item.top, color: item.color }}
          className="absolute text-base sm:text-xl select-none"
        >
          {item.icon}
        </motion.span>
      ))}

      {/* Corner & Margin Transparent Shinchan Birthday Cast */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 0.95 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="absolute top-8 left-2 sm:top-12 sm:left-6"
      >
        <ShinchanCharacter
          pose="balloons"
          animateMode="float"
          className="w-20 h-24 sm:w-28 sm:h-32 md:w-32 md:h-36"
        />
      </motion.div>

      <motion.div
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 0.95 }}
        transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        className="absolute top-8 right-2 sm:top-12 sm:right-6"
      >
        <ShinchanCharacter
          pose="kisses"
          animateMode="wave"
          className="w-20 h-24 sm:w-28 sm:h-32 md:w-32 md:h-36"
        />
      </motion.div>

      <motion.div
        initial={{ x: -40, opacity: 0 }}
        animate={{ x: 0, opacity: 0.95 }}
        transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
        className="absolute bottom-2 left-2 sm:bottom-5 sm:left-6"
      >
        <ShinchanCharacter
          pose="dancing"
          animateMode="bounce"
          className="w-20 h-24 sm:w-28 sm:h-32 md:w-32 md:h-36"
        />
      </motion.div>

      <motion.div
        initial={{ x: 40, opacity: 0 }}
        animate={{ x: 0, opacity: 0.95 }}
        transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
        className="absolute bottom-2 right-2 sm:bottom-5 sm:right-6"
      >
        <ShinchanCharacter
          pose="sleepy"
          animateMode="float"
          className="w-20 h-24 sm:w-28 sm:h-32 md:w-32 md:h-36"
        />
      </motion.div>

      {/* Extra Desktop Side Characters (hidden on small screens so cards stay unobstructed) */}
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 0.9 }}
        transition={{ duration: 0.9, delay: 0.4 }}
        className="hidden xl:block absolute top-1/2 -translate-y-1/2 left-5"
      >
        <ShinchanCharacter pose="excited" animateMode="bounce" className="w-28 h-32" />
      </motion.div>

      <motion.div
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 0.9 }}
        transition={{ duration: 0.9, delay: 0.45 }}
        className="hidden xl:block absolute top-1/2 -translate-y-1/2 right-5"
      >
        <ShinchanCharacter pose="laughing" animateMode="wave" className="w-28 h-32" />
      </motion.div>
    </div>
  );
};
