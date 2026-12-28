import React from 'react';
import { motion } from 'framer-motion';
import type { StickerType, TapeStyle } from '../config/birthdayConfig';

interface BowProps {
  className?: string;
  color?: 'pink' | 'cherry' | 'lavender' | 'cream';
}

const BOW_PALETTES = {
  pink: {
    main: '#F7B7C8',
    light: '#FDE3EA',
    shade: '#E38BA3',
    stroke: '#A44C63',
  },
  cherry: {
    main: '#C72B44',
    light: '#E7687D',
    shade: '#94172C',
    stroke: '#6D1020',
  },
  lavender: {
    main: '#D6C4F0',
    light: '#EFE7FC',
    shade: '#B197DA',
    stroke: '#6F5896',
  },
  cream: {
    main: '#F7E7D4',
    light: '#FFF9F2',
    shade: '#E2C6AA',
    stroke: '#8D6652',
  },
};

export const CoquetteBow: React.FC<BowProps> = ({ className = 'w-20 h-14', color = 'pink' }) => {
  const palette = BOW_PALETTES[color];
  return (
    <svg
      viewBox="0 0 120 84"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left Ribbon Tail */}
      <path
        d="M54 38 C44 50, 30 62, 18 76 L28 73 L33 80 C43 66, 51 52, 58 41 Z"
        fill={palette.shade}
        stroke={palette.stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Right Ribbon Tail */}
      <path
        d="M66 38 C76 50, 90 62, 102 76 L92 73 L87 80 C77 66, 69 52, 62 41 Z"
        fill={palette.shade}
        stroke={palette.stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Left Loop */}
      <path
        d="M57 36 C38 14, 12 14, 14 34 C16 52, 42 46, 57 38 Z"
        fill={palette.main}
        stroke={palette.stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M51 35 C37 22, 22 23, 21 33 C21 41, 37 40, 51 37"
        fill={palette.light}
        opacity="0.7"
      />
      {/* Right Loop */}
      <path
        d="M63 36 C82 14, 108 14, 106 34 C104 52, 78 46, 63 38 Z"
        fill={palette.main}
        stroke={palette.stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M69 35 C83 22, 98 23, 99 33 C99 41, 83 40, 69 37"
        fill={palette.light}
        opacity="0.7"
      />
      {/* Center Satin Knot */}
      <rect
        x="52"
        y="28"
        width="16"
        height="16"
        rx="6"
        fill={palette.main}
        stroke={palette.stroke}
        strokeWidth="1.8"
      />
      <path d="M56 32 Q60 35 64 32" stroke={palette.light} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
};

interface GiftBoxProps {
  isOpening?: boolean;
}

export const GiftBoxIllustration: React.FC<GiftBoxProps> = ({ isOpening = false }) => {
  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Subtle floating sparkles around gift */}
      <motion.svg
        viewBox="0 0 260 240"
        className="w-56 h-52 sm:w-64 sm:h-60 drop-shadow-[0_14px_24px_rgba(146,22,43,0.16)]"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Soft Shadow Under Box */}
        <ellipse cx="130" cy="214" rx="76" ry="12" fill="#E8B8C6" opacity="0.45" />

        {/* Gift Box Base */}
        <g>
          <rect
            x="56"
            y="102"
            width="148"
            height="106"
            rx="10"
            fill="#FFF7F2"
            stroke="#7A564D"
            strokeWidth="2.2"
          />
          {/* Subtle pink vertical stripes on box */}
          <rect x="68" y="104" width="12" height="102" fill="#FDE4EA" />
          <rect x="92" y="104" width="12" height="102" fill="#FDE4EA" />
          <rect x="156" y="104" width="12" height="102" fill="#FDE4EA" />
          <rect x="180" y="104" width="12" height="102" fill="#FDE4EA" />

          {/* Vertical Satin Ribbon */}
          <rect
            x="114"
            y="102"
            width="32"
            height="106"
            fill="#F49CB3"
            stroke="#943D54"
            strokeWidth="1.8"
          />
          <line x1="120" y1="104" x2="120" y2="206" stroke="#FCE3EA" strokeWidth="2" />

          {/* Mini Tag Hanging from Ribbon */}
          <g transform="translate(152, 134) rotate(10)">
            <rect
              x="0"
              y="0"
              width="34"
              height="24"
              rx="4"
              fill="#FFFDF8"
              stroke="#7A564D"
              strokeWidth="1.4"
            />
            <circle cx="5" cy="12" r="2" fill="#C72B44" />
            <text
              x="19"
              y="15"
              textAnchor="middle"
              fontSize="8.5"
              fill="#92162B"
              fontFamily="Caveat, cursive"
              fontWeight="700"
            >
              sista ♡
            </text>
          </g>
        </g>

        {/* Animated Box Lid + Coquette Bow */}
        <motion.g
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={
            isOpening
              ? { y: -46, rotate: -14, opacity: 0.9 }
              : { y: [0, -3, 0], rotate: 0, opacity: 1 }
          }
          transition={
            isOpening
              ? { duration: 0.6, ease: 'easeOut' }
              : { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
          }
          style={{ transformOrigin: '130px 92px' }}
        >
          {/* Box Lid */}
          <rect
            x="46"
            y="78"
            width="168"
            height="32"
            rx="8"
            fill="#FADADD"
            stroke="#7A564D"
            strokeWidth="2.2"
          />
          {/* Scalloped lace trim on lid */}
          <path
            d="M52 108 Q60 115 68 108 Q76 115 84 108 Q92 115 100 108 Q108 115 116 108 Q124 115 132 108 Q140 115 148 108 Q156 115 164 108 Q172 115 180 108 Q188 115 196 108 Q204 115 210 108"
            fill="#FFFDF8"
            stroke="#7A564D"
            strokeWidth="1.4"
          />
          {/* Ribbon across lid */}
          <rect
            x="114"
            y="78"
            width="32"
            height="32"
            fill="#F49CB3"
            stroke="#943D54"
            strokeWidth="1.8"
          />

          {/* Big Top Satin Bow */}
          <g transform="translate(70, 14)">
            {/* Bow Tails */}
            <path
              d="M54 54 C42 66, 30 78, 18 86 L28 84 L32 90 C44 80, 52 68, 58 58 Z"
              fill="#D44460"
              stroke="#7E1B2F"
              strokeWidth="1.6"
            />
            <path
              d="M66 54 C78 66, 90 78, 102 86 L92 84 L88 90 C76 80, 68 68, 62 58 Z"
              fill="#D44460"
              stroke="#7E1B2F"
              strokeWidth="1.6"
            />
            {/* Left & Right Bow Loops */}
            <path
              d="M56 50 C34 18, 4 22, 8 46 C12 68, 44 60, 56 53 Z"
              fill="#EA6B84"
              stroke="#7E1B2F"
              strokeWidth="1.8"
            />
            <path
              d="M64 50 C86 18, 116 22, 112 46 C108 68, 76 60, 64 53 Z"
              fill="#EA6B84"
              stroke="#7E1B2F"
              strokeWidth="1.8"
            />
            <path d="M50 47 C36 30, 18 33, 18 45" stroke="#FCD6DF" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M70 47 C84 30, 102 33, 102 45" stroke="#FCD6DF" strokeWidth="2.5" strokeLinecap="round" />
            {/* Center Bow Knot */}
            <rect
              x="51"
              y="40"
              width="18"
              height="18"
              rx="7"
              fill="#E55873"
              stroke="#7E1B2F"
              strokeWidth="1.8"
            />
          </g>
        </motion.g>

        {/* Sparkle Doodles */}
        <motion.path
          animate={{ scale: [0.85, 1.15, 0.85], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          style={{ transformOrigin: '36px 56px' }}
          d="M36 44 L39 53 L48 56 L39 59 L36 68 L33 59 L24 56 L33 53 Z"
          fill="#C72B44"
        />
        <motion.path
          animate={{ scale: [1, 0.8, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: 0.6 }}
          style={{ transformOrigin: '224px 66px' }}
          d="M224 56 L226.5 63.5 L234 66 L226.5 68.5 L224 76 L221.5 68.5 L214 66 L221.5 63.5 Z"
          fill="#D495C6"
        />
        <path
          d="M222 146 C222 140, 232 140, 232 147 C232 154, 222 160, 222 160 C222 160, 212 154, 212 147 C212 140, 222 140, 222 146 Z"
          fill="#F49CB3"
        />
      </motion.svg>
    </div>
  );
};

export const WaxSeal: React.FC<{ className?: string; label?: string; broken?: boolean }> = ({
  className = 'w-16 h-16',
  label = '♡',
  broken = false,
}) => (
  <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
    {/* Irregular melted wax edge */}
    <path
      d="M40 6 C50 5, 58 9, 64 15 C71 21, 75 30, 74 40 C75 50, 69 60, 62 66 C55 72, 46 75, 37 74 C27 74, 17 70, 12 62 C6 54, 5 43, 7 34 C8 23, 15 14, 23 10 C30 6, 35 7, 40 6 Z"
      fill={broken ? '#A8263C' : '#B8233B'}
      stroke="#7A1223"
      strokeWidth="2"
    />
    {/* Glossy highlight */}
    <path d="M22 20 Q32 13 44 15" stroke="#EB6B7E" strokeWidth="2.5" strokeLinecap="round" opacity="0.65" />
    {/* Inner Stamped Rim */}
    <circle cx="40" cy="40" r="21" fill="#9E1B32" stroke="#D94F66" strokeWidth="1.8" />
    <circle cx="40" cy="40" r="17" stroke="#7A1223" strokeWidth="1" strokeDasharray="3 2" />
    {label === '♡' ? (
      <path
        d="M40 33 C40 28, 49 28, 49 35 C49 42, 40 49, 40 49 C40 49, 31 42, 31 35 C31 28, 40 28, 40 33 Z"
        fill="#FCE3EA"
      />
    ) : (
      <text
        x="40"
        y="46"
        textAnchor="middle"
        fill="#FCE3EA"
        fontSize="18"
        fontFamily="Playfair Display, serif"
        fontStyle="italic"
        fontWeight="700"
      >
        {label}
      </text>
    )}
  </svg>
);

const TAPE_CLASS_MAP: Record<TapeStyle, string> = {
  'gingham-pink': 'tape-gingham-pink',
  'lavender-stripe': 'tape-lavender-stripe',
  'cream-lace': 'tape-cream-lace',
  'cherry-dots': 'tape-cherry-dots',
  'peach-check': 'tape-peach-check',
  'mint-butter': 'tape-mint-butter',
};

export const WashiTape: React.FC<{
  styleVariant?: TapeStyle;
  className?: string;
}> = ({ styleVariant = 'gingham-pink', className = '' }) => (
  <div
    className={`washi-edge h-6 w-24 shadow-xs backdrop-blur-[1px] pointer-events-none ${TAPE_CLASS_MAP[styleVariant]} ${className}`}
    aria-hidden="true"
  />
);

export const ScrapbookSticker: React.FC<{
  type: StickerType;
  className?: string;
}> = ({ type, className = 'w-9 h-9' }) => {
  const wrapperClass = `${className} drop-shadow-[0_2px_3px_rgba(78,52,46,0.18)] pointer-events-none select-none`;

  switch (type) {
    case 'heart':
      return (
        <motion.svg
          viewBox="0 0 48 48"
          className={wrapperClass}
          fill="none"
          aria-hidden="true"
          animate={{ scale: [1, 1.14, 1, 1.09, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M24 14 C24 8, 36 8, 36 18 C36 28, 24 37, 24 37 C24 37, 12 28, 12 18 C12 8, 24 8, 24 14 Z"
            fill="#E85A77"
            stroke="#FFFDF8"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <path
            d="M24 14 C24 8, 36 8, 36 18 C36 28, 24 37, 24 37 C24 37, 12 28, 12 18 C12 8, 24 8, 24 14 Z"
            fill="#E85A77"
          />
          <path d="M17 16 Q18 13 21 13" stroke="#FADADD" strokeWidth="1.8" strokeLinecap="round" />
        </motion.svg>
      );
    case 'daisy':
      return (
        <motion.svg
          viewBox="0 0 56 56"
          className={wrapperClass}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: [-6, 8, -6], scale: [1, 1.05, 1] }}
          transition={{ duration: 4.0, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="28" cy="28" r="22" fill="#FFFDF8" opacity="0.92" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="28"
              cy="13"
              rx="4.6"
              ry="9.5"
              fill="#FFFDF8"
              stroke="#E5CFC6"
              strokeWidth="1"
              transform={`rotate(${deg} 28 28)`}
            />
          ))}
          <circle cx="28" cy="28" r="7" fill="#F8C86A" stroke="#D99B38" strokeWidth="1.2" />
        </motion.svg>
      );
    case 'butterfly':
      return (
        <motion.svg
          viewBox="0 0 56 48"
          className={wrapperClass}
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -2.5, 0], rotate: [-3, 3, -3] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <motion.g
            animate={{ scaleX: [1, 0.25, 1, 0.35, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '28px 24px' }}
          >
            <path
              d="M27 22 C18 6, 4 10, 8 23 C10 29, 20 28, 26 25 C17 31, 12 40, 20 42 C25 43, 27 34, 28 27 Z"
              fill="#DFCEF7"
              stroke="#FFFDF8"
              strokeWidth="3"
            />
            <path
              d="M29 22 C38 6, 52 10, 48 23 C46 29, 36 28, 30 25 C39 31, 44 40, 36 42 C31 43, 29 34, 28 27 Z"
              fill="#DFCEF7"
              stroke="#FFFDF8"
              strokeWidth="3"
            />
            <path
              d="M27 22 C18 6, 4 10, 8 23 C10 29, 20 28, 26 25 C17 31, 12 40, 20 42 C25 43, 27 34, 28 27 Z"
              fill="#DFCEF7"
              stroke="#8F73BA"
              strokeWidth="1.3"
            />
            <path
              d="M29 22 C38 6, 52 10, 48 23 C46 29, 36 28, 30 25 C39 31, 44 40, 36 42 C31 43, 29 34, 28 27 Z"
              fill="#F6C8D7"
              stroke="#8F73BA"
              strokeWidth="1.3"
            />
          </motion.g>
          <rect x="26.8" y="16" width="2.4" height="17" rx="1.2" fill="#5D413A" />
        </motion.svg>
      );
    case 'cherry':
      return (
        <motion.svg
          viewBox="0 0 52 52"
          className={wrapperClass}
          fill="none"
          aria-hidden="true"
          animate={{ rotate: [-5, 5, -5] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '27px 12px' }}
        >
          <circle cx="26" cy="27" r="20" fill="#FFFDF8" opacity="0.95" />
          <path d="M27 12 Q24 22 18 30" stroke="#5A7D56" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 12 Q32 22 34 31" stroke="#5A7D56" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M27 12 Q35 9 37 15 Q31 18 27 12 Z" fill="#88B07F" />
          <circle cx="17.5" cy="34" r="7.5" fill="#C72B44" />
          <circle cx="34" cy="35" r="7.5" fill="#B6243B" />
          <circle cx="15" cy="31.5" r="2" fill="#FADADD" />
          <circle cx="31.5" cy="32.5" r="2" fill="#FADADD" />
        </motion.svg>
      );
    case 'bow':
      return (
        <motion.div
          animate={{ rotate: [-3, 3, -3], scale: [1, 1.04, 1] }}
          transition={{ duration: 3.0, repeat: Infinity, ease: 'easeInOut' }}
          className={`${wrapperClass} bg-[#FFFDF8]/90 rounded-full p-1`}
        >
          <CoquetteBow className="w-full h-full" color="cherry" />
        </motion.div>
      );
    case 'sparkle':
    default:
      return (
        <motion.svg
          viewBox="0 0 48 48"
          className={wrapperClass}
          fill="none"
          aria-hidden="true"
          animate={{ scale: [0.9, 1.18, 0.9], rotate: [0, 18, 0] }}
          transition={{ duration: 2.0, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M24 6 L28 19 L41 23 L28 27 L24 40 L20 27 L7 23 L20 19 Z"
            fill="#F4C77B"
            stroke="#FFFDF8"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M24 6 L28 19 L41 23 L28 27 L24 40 L20 27 L7 23 L20 19 Z"
            fill="#F5C065"
          />
        </motion.svg>
      );
  }
};

export const RoseIllustration: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <path d="M32 34 L32 58" stroke="#688B5D" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M32 46 C22 44, 18 39, 23 36 C28 36, 31 41, 32 46 Z" fill="#88B07C" />
    <path d="M32 42 C42 40, 46 35, 41 32 C36 32, 33 37, 32 42 Z" fill="#88B07C" />
    <circle cx="32" cy="24" r="14" fill="#F4A5B8" />
    <path d="M22 22 C24 14, 40 14, 42 24 C42 32, 23 33, 22 22 Z" fill="#E87A96" />
    <path d="M26 22 C28 17, 37 17, 37 23 C37 27, 27 28, 26 22 Z" fill="#C74767" />
    <path d="M29 21 Q32 19 34 22" stroke="#FADADD" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const VintageStamp: React.FC<{
  text: string;
  subtext?: string;
  color?: 'cherry' | 'lavender' | 'cocoa';
  className?: string;
}> = ({ text, subtext = '2027', color = 'cherry', className = '' }) => {
  const palette = {
    cherry: { border: 'border-[#B6243B]', text: 'text-[#B6243B]', bg: 'bg-[#FFFDF8]' },
    lavender: { border: 'border-[#8D6FB9]', text: 'text-[#6F539A]', bg: 'bg-[#FAF6FF]' },
    cocoa: { border: 'border-[#7A564D]', text: 'text-[#5D3F38]', bg: 'bg-[#FDF9F3]' },
  }[color];

  return (
    <div
      className={`inline-flex flex-col items-center justify-center px-3 py-2 border-2 border-dotted ${palette.border} ${palette.bg} shadow-xs select-none ${className}`}
    >
      <div className={`border ${palette.border} px-2.5 py-1 text-center`}>
        <span className={`block text-[9px] tracking-[0.2em] font-semibold uppercase ${palette.text}`}>
          {text}
        </span>
        <span className={`block font-serif italic text-xs ${palette.text}`}>{subtext}</span>
      </div>
    </div>
  );
};

export const FloatingMoodboardAccents: React.FC = () => {
  const accents = [
    { id: 1, x: '6%', y: '14%', delay: 0, dur: 7, kind: 'heart' as const },
    { id: 2, x: '91%', y: '22%', delay: 1.2, dur: 8.5, kind: 'sparkle' as const },
    { id: 3, x: '4%', y: '52%', delay: 0.5, dur: 9, kind: 'sparkle' as const },
    { id: 4, x: '93%', y: '58%', delay: 2, dur: 7.5, kind: 'heart' as const },
    { id: 5, x: '8%', y: '84%', delay: 1.6, dur: 8, kind: 'heart' as const },
    { id: 6, x: '89%', y: '88%', delay: 0.8, dur: 9.2, kind: 'sparkle' as const },
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {accents.map((item) => (
        <motion.div
          key={item.id}
          className="absolute opacity-45"
          style={{ left: item.x, top: item.y }}
          animate={{ y: [-8, 10, -8], rotate: [-4, 6, -4] }}
          transition={{ duration: item.dur, repeat: Infinity, delay: item.delay, ease: 'easeInOut' }}
        >
          {item.kind === 'heart' ? (
            <span className="text-[#E87A96] text-lg select-none">♡</span>
          ) : (
            <span className="text-[#D4A656] text-base select-none">✦</span>
          )}
        </motion.div>
      ))}
    </div>
  );
};
