import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';

interface ConfettiPiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  color: string;
  isHeart: boolean;
  delay: number;
  size: number;
}

const CONFETTI_COLORS = ['#FADADD', '#B6243B', '#E8E0F7', '#FCE3D2', '#F4C77B', '#E87A96'];

function buildConfettiBurst(seed: number): ConfettiPiece[] {
  return Array.from({ length: 42 }, (_, idx) => {
    const angle = ((idx * 37 + seed * 13) % 160) - 80;
    const distance = 90 + ((idx * 29) % 170);
    const rad = (angle * Math.PI) / 180;
    return {
      id: idx,
      x: Math.sin(rad) * distance * 1.4,
      y: -Math.cos(rad) * distance - 40,
      rotate: ((idx * 53) % 360) - 180,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      isHeart: idx % 4 === 0,
      delay: (idx % 7) * 0.03,
      size: 7 + (idx % 5) * 2,
    };
  });
}

const CANDLE_X_POSITIONS = [96, 126, 156, 186, 216];

export const BirthdayCakeSection: React.FC = () => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [burstCount, setBurstCount] = useState(0);

  const confettiPieces = burstCount > 0 ? buildConfettiBurst(burstCount) : [];

  const handleMakeWish = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setBurstCount((c) => c + 1);
  };

  const handleRelight = () => {
    setCandlesLit(true);
  };

  return (
    <section
      id="cake"
      className="relative w-full max-w-xl mx-auto rounded-[28px] border border-white/85 story-glass px-5 py-4 sm:px-8 sm:py-5 text-center overflow-hidden"
    >
      {/* Header */}
      <div className="mb-2 text-center">
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#4E342E] leading-tight">
          {birthdayConfig.cake.sectionTitle}
        </h2>
        <p className="font-serif italic text-xs sm:text-sm text-[#7A564D]">
          {birthdayConfig.cake.sectionSubtitle}
        </p>
      </div>

      {/* Confetti & Floating Hearts Burst */}
      <AnimatePresence>
        {!candlesLit && (
          <div
            key={`burst-${burstCount}`}
            className="pointer-events-none absolute inset-0 overflow-hidden z-20 flex items-center justify-center"
            aria-hidden="true"
          >
            {confettiPieces.map((piece) => (
              <motion.div
                key={piece.id}
                initial={{ x: 0, y: 10, scale: 0.4, opacity: 1, rotate: 0 }}
                animate={{
                  x: piece.x,
                  y: [piece.y, piece.y + 180],
                  scale: [0.8, 1.15, 0.9],
                  opacity: [1, 1, 0],
                  rotate: piece.rotate,
                }}
                transition={{
                  duration: 2.3,
                  delay: piece.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ color: piece.color }}
                className="absolute"
              >
                {piece.isHeart ? (
                  <span style={{ fontSize: piece.size + 6 }}>♡</span>
                ) : (
                  <span
                    style={{
                      display: 'block',
                      width: piece.size,
                      height: piece.size * 0.6,
                      backgroundColor: piece.color,
                      borderRadius: '2px',
                    }}
                  />
                )}
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Coquette Strawberry Birthday Cake Illustration */}
      <div className="relative mx-auto max-w-[175px] sm:max-w-[205px] select-none z-10 my-1">
        <svg
          viewBox="0 0 320 275"
          className="w-full h-auto drop-shadow-[0_14px_22px_rgba(146,22,43,0.12)]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Pastel pink birthday cake decorated with strawberries, cream piping, satin bows, and candles"
        >
          <ellipse cx="160" cy="252" rx="68" ry="11" fill="#F2DFD5" stroke="#B48E82" strokeWidth="1.6" />
          <path d="M142 226 L136 250 L184 250 L178 226 Z" fill="#FAF0EA" stroke="#B48E82" strokeWidth="1.6" />
          <ellipse cx="160" cy="224" rx="118" ry="16" fill="#FFFDF8" stroke="#B48E82" strokeWidth="2" />
          <path
            d="M46 226 Q56 234 66 226 Q76 234 86 226 Q96 234 106 226 Q116 234 126 226 Q136 234 146 226 Q156 234 166 226 Q176 234 186 226 Q196 234 206 226 Q216 234 226 226 Q236 234 246 226 Q256 234 266 226 Q274 233 276 224"
            stroke="#D5B2A5"
            strokeWidth="1.8"
            fill="none"
          />

          <rect x="64" y="148" width="192" height="74" rx="14" fill="#FADADD" stroke="#B86B7D" strokeWidth="2" />
          <path
            d="M66 164 Q82 184 98 164 Q114 184 130 164 Q146 184 162 164 Q178 184 194 164 Q210 184 226 164 Q242 184 254 164"
            stroke="#FFFDF8"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          {Array.from({ length: 13 }).map((_, i) => (
            <circle key={`bpearl-${i}`} cx={72 + i * 14.5} cy="219" r="6.2" fill="#FFFDF8" stroke="#E5C8CE" strokeWidth="1.1" />
          ))}

          <rect x="86" y="92" width="148" height="60" rx="12" fill="#FBC9D6" stroke="#B86B7D" strokeWidth="2" />
          <path
            d="M88 98 C98 114, 110 98, 120 112 C130 124, 140 100, 152 110 C164 120, 174 98, 186 112 C198 122, 212 100, 232 106 L232 94 L88 94 Z"
            fill="#FFFDF8"
            opacity="0.92"
          />
          <path
            d="M88 124 Q103 140 118 124 Q133 140 148 124 Q163 140 178 124 Q193 140 208 124 Q220 136 232 124"
            stroke="#FFFDF8"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          {Array.from({ length: 10 }).map((_, i) => (
            <circle key={`tpearl-${i}`} cx={94 + i * 14.5} cy="149" r="5.5" fill="#FFFDF8" stroke="#E5C8CE" strokeWidth="1.1" />
          ))}

          {[
            { x: 96, y: 186 },
            { x: 160, y: 186 },
            { x: 224, y: 186 },
            { x: 124, y: 130 },
            { x: 196, y: 130 },
          ].map((pos, idx) => (
            <g key={`cbow-${idx}`} transform={`translate(${pos.x - 12}, ${pos.y - 8})`}>
              <path d="M12 8 C6 2, 1 4, 2 9 C3 14, 9 11, 12 9 Z" fill="#D44460" stroke="#8A1C32" strokeWidth="1" />
              <path d="M12 8 C18 2, 23 4, 22 9 C21 14, 15 11, 12 9 Z" fill="#D44460" stroke="#8A1C32" strokeWidth="1" />
              <path d="M10 9 L6 17 M14 9 L18 17" stroke="#D44460" strokeWidth="1.6" strokeLinecap="round" />
              <circle cx="12" cy="8.5" r="2.3" fill="#B6243B" />
            </g>
          ))}

          {[
            { x: 84, y: 205, s: 0.9 },
            { x: 236, y: 205, s: 0.9 },
            { x: 112, y: 84, s: 0.85 },
            { x: 160, y: 82, s: 0.92 },
            { x: 208, y: 84, s: 0.85 },
          ].map((st, idx) => (
            <g key={`straw-${idx}`} transform={`translate(${st.x}, ${st.y}) scale(${st.s})`}>
              <path
                d="M0 -8 C9 -8, 12 0, 7 8 C4 12, 1 13, 0 13 C-1 13, -4 12, -7 8 C-12 0, -9 -8, 0 -8 Z"
                fill="#C72B44"
                stroke="#7D1426"
                strokeWidth="1.3"
              />
              <path d="M-6 -8 Q0 -14 6 -8 Q0 -5 -6 -8 Z" fill="#6F9A66" />
              <circle cx="-3" cy="-1" r="0.9" fill="#FADADD" />
              <circle cx="3" cy="0" r="0.9" fill="#FADADD" />
              <circle cx="0" cy="5" r="0.9" fill="#FADADD" />
            </g>
          ))}

          {CANDLE_X_POSITIONS.map((cx, idx) => (
            <g key={`candle-${idx}`}>
              <rect
                x={cx - 4.5}
                y="46"
                width="9"
                height="38"
                rx="3"
                fill={idx % 2 === 0 ? '#FFFDF8' : '#E8E0F7'}
                stroke="#9C7A71"
                strokeWidth="1.3"
              />
              <path d={`M${cx - 4} 54 L${cx + 4} 60 M${cx - 4} 66 L${cx + 4} 72`} stroke="#E87A96" strokeWidth="2.2" />
              <line x1={cx} y1="40" x2={cx} y2="46" stroke="#4E342E" strokeWidth="1.5" />

              {candlesLit ? (
                <motion.g
                  animate={{ scaleY: [1, 1.15, 0.94, 1], rotate: [-2, 3, -1, -2] }}
                  transition={{ duration: 0.9 + idx * 0.12, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ transformOrigin: `${cx}px 40px` }}
                >
                  <ellipse cx={cx} cy="31" rx="7" ry="10" fill="#FDE69A" opacity="0.45" />
                  <path
                    d={`M${cx} 22 C${cx + 5} 29, ${cx + 5} 37, ${cx} 39 C${cx - 5} 37, ${cx - 5} 29, ${cx} 22 Z`}
                    fill="#FF9F43"
                  />
                  <path
                    d={`M${cx} 27 C${cx + 2.5} 31, ${cx + 2.5} 36, ${cx} 38 C${cx - 2.5} 36, ${cx - 2.5} 31, ${cx} 27 Z`}
                    fill="#FFF4B8"
                  />
                </motion.g>
              ) : (
                <motion.path
                  initial={{ opacity: 0.8, y: 0 }}
                  animate={{ opacity: [0.7, 0.35, 0], y: -22 }}
                  transition={{ duration: 1.5, delay: idx * 0.08 }}
                  d={`M${cx} 38 Q${cx - 4} 28 ${cx + 2} 18 Q${cx + 5} 12 ${cx} 6`}
                  stroke="#C7B6B0"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* Wish CTA or Celebration Reveal */}
      <div className="mt-2 relative z-10">
        {candlesLit ? (
          <motion.button
            type="button"
            onClick={handleMakeWish}
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] font-medium px-7 py-2.5 text-sm sm:text-base shadow-[0_10px_22px_-6px_rgba(182,36,59,0.5)] cursor-pointer transition-colors"
          >
            <span>{birthdayConfig.cake.buttonText}</span>
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45 }}
            className="max-w-lg mx-auto bg-[#FCECF0]/90 border border-[#EFC2CE] rounded-2xl px-4 py-3.5 sm:px-6 sm:py-4"
          >
            <h3 className="font-editorial font-bold text-lg sm:text-2xl text-[#B6243B] tracking-wide">
              {birthdayConfig.cake.revealHeading}
            </h3>
            <p className="mt-1 font-hand text-lg sm:text-xl text-[#5D413A]">
              {birthdayConfig.cake.revealSubtext}
            </p>

            <button
              type="button"
              onClick={handleRelight}
              className="mt-2 inline-flex items-center gap-1.5 text-[11px] tracking-wider uppercase text-[#8A5A64] hover:text-[#B6243B] underline cursor-pointer"
            >
              {birthdayConfig.cake.relightButtonText}
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
};
