import React from 'react';
import { motion } from 'framer-motion';

export type ShinchanPose =
  | 'cake'
  | 'heart'
  | 'excited'
  | 'laughing'
  | 'sleepy'
  | 'dancing'
  | 'balloons'
  | 'gift'
  | 'popper'
  | 'kisses';

export type ShinchanAnimation = 'float' | 'wave' | 'bounce' | 'none';

interface ShinchanCharacterProps {
  pose: ShinchanPose;
  animateMode?: ShinchanAnimation;
  className?: string;
  label?: string;
}

const OUTLINE = '#2B2020';
const SKIN = '#FFE0C7';
const SKIN_SHADE = '#F5C8A8';
const HAIR = '#2B2120';
const SHIRT = '#EF5364';
const SHORTS = '#FAD65B';
const PAJAMA = '#BEE2FF';
const PAJAMA_ACCENT = '#93C6F5';

function getPoseMotion(mode: ShinchanAnimation) {
  switch (mode) {
    case 'float':
      return {
        animate: { y: [-6, 6, -6], rotate: [-1.5, 1.5, -1.5] },
        transition: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'wave':
      return {
        animate: { rotate: [-4, 5, -4], y: [-2, 3, -2] },
        transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' as const },
      };
    case 'bounce':
      return {
        animate: { y: [0, -9, 0], scale: [1, 1.03, 1] },
        transition: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' as const },
      };
    default:
      return {};
  }
}

const ShinchanFace: React.FC<{ pose: ShinchanPose }> = ({ pose }) => {
  const isBlushDeep = pose === 'heart' || pose === 'kisses';

  return (
    <g>
      {/* Thick Iconic Eyebrows */}
      {pose === 'excited' || pose === 'popper' ? (
        <>
          <path d="M40 48 Q48 41 56 47" stroke={HAIR} strokeWidth="5.4" strokeLinecap="round" fill="none" />
          <path d="M64 46 Q73 40 80 47" stroke={HAIR} strokeWidth="5.4" strokeLinecap="round" fill="none" />
        </>
      ) : pose === 'sleepy' ? (
        <>
          <path d="M41 53 Q48 51 55 53" stroke={HAIR} strokeWidth="4.8" strokeLinecap="round" fill="none" />
          <path d="M65 53 Q72 51 79 53" stroke={HAIR} strokeWidth="4.8" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <path d="M40 52 Q48 45 55 51" stroke={HAIR} strokeWidth="5.2" strokeLinecap="round" fill="none" />
          <path d="M65 50 Q73 44 80 51" stroke={HAIR} strokeWidth="5.2" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Expressive Eyes */}
      {pose === 'laughing' ? (
        <>
          <path d="M42 62 Q48 56 54 62" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M66 61 Q72 55 78 61" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </>
      ) : pose === 'sleepy' ? (
        <>
          <path d="M42 62 Q48 66 54 62" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M66 62 Q72 66 78 62" stroke={OUTLINE} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </>
      ) : pose === 'kisses' || pose === 'dancing' ? (
        <>
          <ellipse cx="48" cy="61" rx="5.5" ry="6" fill={OUTLINE} />
          <circle cx="46.5" cy="58.8" r="2" fill="#FFFDF8" />
          <path d="M66 61 Q72 56 78 61" stroke={OUTLINE} strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <ellipse cx="48" cy="61" rx="5.8" ry="6.4" fill={OUTLINE} />
          <ellipse cx="72" cy="60.5" rx="5.8" ry="6.4" fill={OUTLINE} />
          {pose === 'excited' ? (
            <>
              <path d="M48 57 L49 60 L52 61 L49 62 L48 65 L47 62 L44 61 L47 60 Z" fill="#FFF8D8" />
              <path d="M72 56.5 L73 59.5 L76 60.5 L73 61.5 L72 64.5 L71 61.5 L68 60.5 L71 59.5 Z" fill="#FFF8D8" />
            </>
          ) : (
            <>
              <circle cx="46.4" cy="58.8" r="2.1" fill="#FFFDF8" />
              <circle cx="70.4" cy="58.3" r="2.1" fill="#FFFDF8" />
            </>
          )}
        </>
      )}

      {/* Rosy Blush Cheeks */}
      <ellipse cx="38.5" cy="70" rx="6" ry="3.6" fill={isBlushDeep ? '#F57C9D' : '#F8A3B8'} opacity="0.82" />
      <ellipse cx="78.5" cy="69" rx="5.2" ry="3.3" fill={isBlushDeep ? '#F57C9D' : '#F8A3B8'} opacity="0.82" />

      {/* Mouth Expression */}
      {pose === 'popper' ? (
        <ellipse cx="60" cy="76" rx="4.6" ry="5.5" fill="#D94C64" stroke={OUTLINE} strokeWidth="2" />
      ) : pose === 'kisses' ? (
        <path
          d="M57 74 C60 72, 62 74.5, 59 76 C62 77.5, 60 80, 57 78"
          stroke={OUTLINE}
          strokeWidth="2.3"
          strokeLinecap="round"
          fill="none"
        />
      ) : pose === 'excited' || pose === 'laughing' || pose === 'dancing' ? (
        <path
          d="M52 73 Q60 84 69 73 Z"
          fill="#E2576E"
          stroke={OUTLINE}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
      ) : pose === 'sleepy' ? (
        <ellipse cx="60" cy="76" rx="2.8" ry="2.2" fill="#E88097" stroke={OUTLINE} strokeWidth="1.8" />
      ) : (
        <path
          d="M53 74 Q60 80 67 74"
          stroke={OUTLINE}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        />
      )}
    </g>
  );
};

const ShinchanBodyAndProps: React.FC<{ pose: ShinchanPose }> = ({ pose }) => {
  const isSleepy = pose === 'sleepy';
  const topColor = isSleepy ? PAJAMA : SHIRT;
  const bottomColor = isSleepy ? PAJAMA_ACCENT : SHORTS;

  return (
    <g>
      {/* Legs & Little Sneakers */}
      {pose === 'dancing' ? (
        <>
          <path d="M51 117 L44 134" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
          <path d="M68 116 L79 126" stroke={SKIN} strokeWidth="7" strokeLinecap="round" />
          <ellipse cx="42" cy="136" rx="7" ry="4" fill={SHORTS} stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="81" cy="128" rx="7" ry="4" fill={SHORTS} stroke={OUTLINE} strokeWidth="2" />
        </>
      ) : (
        <>
          <rect x="47" y="116" width="7" height="17" rx="3.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2" />
          <rect x="65" y="116" width="7" height="17" rx="3.5" fill={SKIN} stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="50" cy="135" rx="7" ry="4" fill={isSleepy ? '#FFFDF8' : SHORTS} stroke={OUTLINE} strokeWidth="2" />
          <ellipse cx="69" cy="135" rx="7" ry="4" fill={isSleepy ? '#FFFDF8' : SHORTS} stroke={OUTLINE} strokeWidth="2" />
        </>
      )}

      {/* Shorts / Pajama Bottoms */}
      <path
        d="M42 106 L77 106 L80 120 L63 120 L60 114 L57 120 L40 120 Z"
        fill={bottomColor}
        stroke={OUTLINE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Torso Shirt / Pajama Top */}
      <path
        d="M43 82 Q60 79 76 82 L79 108 L41 108 Z"
        fill={topColor}
        stroke={OUTLINE}
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {isSleepy && (
        <>
          <circle cx="52" cy="92" r="2" fill="#FFFDF8" />
          <circle cx="67" cy="97" r="2.2" fill="#FFE48F" />
          <circle cx="58" cy="102" r="1.6" fill="#FADADD" />
        </>
      )}

      {/* Arms + Pose-Specific Props */}
      {pose === 'cake' && (
        <>
          <path d="M43 86 Q34 95 45 99" stroke={SKIN} strokeWidth="7" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q85 95 74 99" stroke={SKIN} strokeWidth="7" strokeLinecap="round" fill="none" />
          {/* Birthday Cake Held in Front */}
          <g transform="translate(41, 86)">
            <rect x="2" y="20" width="34" height="5" rx="2.5" fill="#FFFDF8" stroke={OUTLINE} strokeWidth="1.6" />
            <rect x="6" y="10" width="26" height="11" rx="3" fill="#FADADD" stroke={OUTLINE} strokeWidth="1.7" />
            <path d="M6 12 Q12 16 19 12 Q26 16 32 12 L32 9 L6 9 Z" fill="#FFFDF8" />
            <rect x="17.5" y="1" width="3" height="8" rx="1" fill="#E8E0F7" stroke={OUTLINE} strokeWidth="1.2" />
            <ellipse cx="19" cy="-1.5" rx="2.3" ry="3.3" fill="#FFD45B" />
          </g>
        </>
      )}

      {pose === 'heart' && (
        <>
          <path d="M43 86 Q35 96 52 96" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q84 96 67 96" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path
            d="M59.5 87 C59.5 82, 68 82, 68 89 C68 95, 59.5 101, 59.5 101 C59.5 101, 51 95, 51 89 C51 82, 59.5 82, 59.5 87 Z"
            fill="#F45D80"
            stroke="#FFFDF8"
            strokeWidth="1.6"
          />
        </>
      )}

      {pose === 'excited' && (
        <>
          <path d="M43 86 Q30 76 31 66" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q89 76 88 66" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <circle cx="31" cy="65" r="4.2" fill={SKIN} stroke={OUTLINE} strokeWidth="1.8" />
          <circle cx="88" cy="65" r="4.2" fill={SKIN} stroke={OUTLINE} strokeWidth="1.8" />
          <path d="M24 54 L26 58 L30 59 L26 60 L24 64 L22 60 L18 59 L22 58 Z" fill="#FFD66B" />
          <path d="M96 52 L97.5 55.5 L101 56.5 L97.5 57.5 L96 61 L94.5 57.5 L91 56.5 L94.5 55.5 Z" fill="#F68DA9" />
        </>
      )}

      {pose === 'laughing' && (
        <>
          <path d="M43 86 Q33 93 40 102" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q86 93 74 100" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M91 66 L97 62 M92 72 L99 71" stroke="#F47D99" strokeWidth="2.2" strokeLinecap="round" />
        </>
      )}

      {pose === 'sleepy' && (
        <>
          {/* Hugging Teddy Bear */}
          <g transform="translate(46, 86)">
            <circle cx="6" cy="5" r="4.5" fill="#D5A67A" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="22" cy="5" r="4.5" fill="#D5A67A" stroke={OUTLINE} strokeWidth="1.5" />
            <circle cx="14" cy="11" r="9" fill="#E3B98E" stroke={OUTLINE} strokeWidth="1.7" />
            <ellipse cx="14" cy="13" rx="4" ry="3" fill="#FFF3E4" />
            <circle cx="14" cy="12" r="1.4" fill={OUTLINE} />
            <circle cx="10.5" cy="9.5" r="1.3" fill={OUTLINE} />
            <circle cx="17.5" cy="9.5" r="1.3" fill={OUTLINE} />
            <ellipse cx="14" cy="23" rx="8.5" ry="7.5" fill="#E3B98E" stroke={OUTLINE} strokeWidth="1.7" />
          </g>
          <path d="M43 86 Q38 99 50 102" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q81 99 69 102" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <text x="90" y="42" fontSize="10" fill="#8C73B9" fontFamily="Caveat, cursive" fontWeight="700">
            zZ
          </text>
        </>
      )}

      {pose === 'dancing' && (
        <>
          <path d="M43 86 Q29 79 27 69" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q90 92 92 81" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <text x="16" y="56" fontSize="13" fill="#E85E82">♪</text>
          <text x="96" y="64" fontSize="12" fill="#8D6FB9">♫</text>
        </>
      )}

      {pose === 'balloons' && (
        <>
          <path d="M43 86 Q34 94 31 86" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q85 95 79 102" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          {/* Balloon Strings */}
          <path d="M31 84 Q24 62 18 38" stroke="#9C7A71" strokeWidth="1.4" fill="none" />
          <path d="M31 84 Q30 56 32 30" stroke="#9C7A71" strokeWidth="1.4" fill="none" />
          <path d="M31 84 Q38 60 44 42" stroke="#9C7A71" strokeWidth="1.4" fill="none" />
          {/* Pastel Balloons */}
          <ellipse cx="17" cy="27" rx="9.5" ry="11.5" fill="#FADADD" stroke="#D98398" strokeWidth="1.6" />
          <ellipse cx="32" cy="18" rx="9.5" ry="11.5" fill="#DFCEF7" stroke="#9E84C9" strokeWidth="1.6" />
          <ellipse cx="45" cy="30" rx="8.5" ry="10.5" fill="#CBE7FF" stroke="#7AAAD4" strokeWidth="1.6" />
        </>
      )}

      {pose === 'gift' && (
        <>
          <path d="M43 86 Q36 96 47 98" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q83 96 72 98" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <g transform="translate(44, 88)">
            <rect x="0" y="5" width="32" height="22" rx="4" fill="#E8DDFB" stroke={OUTLINE} strokeWidth="1.8" />
            <rect x="13" y="5" width="6" height="22" fill="#F46F8F" />
            <rect x="0" y="13" width="32" height="5" fill="#F46F8F" />
            <path d="M16 5 C11 -2, 6 2, 11 5 M16 5 C21 -2, 26 2, 21 5" stroke="#B6243B" strokeWidth="2.2" fill="none" />
          </g>
        </>
      )}

      {pose === 'popper' && (
        <>
          <path d="M43 86 Q33 95 36 104" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q89 82 91 72" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          {/* Party Popper Cone & Confetti */}
          <polygon points="88,75 101,64 96,57" fill="#FAD65B" stroke={OUTLINE} strokeWidth="1.7" />
          <line x1="92" y1="68" x2="96" y2="62" stroke="#EF5364" strokeWidth="2" />
          <circle cx="106" cy="54" r="2.6" fill="#F46F8F" />
          <circle cx="111" cy="61" r="2.2" fill="#93C6F5" />
          <circle cx="101" cy="48" r="2.4" fill="#C5A3ED" />
          <path d="M108 45 L112 42 M113 52 L117 50" stroke="#F6C15B" strokeWidth="2" strokeLinecap="round" />
        </>
      )}

      {pose === 'kisses' && (
        <>
          <path d="M43 86 Q34 95 39 103" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          <path d="M76 86 Q86 80 79 75" stroke={SKIN} strokeWidth="6.8" strokeLinecap="round" fill="none" />
          {/* Floating Birthday Kiss Hearts */}
          <path
            d="M93 62 C93 59, 98 59, 98 63 C98 67, 93 70, 93 70 C93 70, 88 67, 88 63 C88 59, 93 59, 93 62 Z"
            fill="#F45D80"
          />
          <path
            d="M104 52 C104 50, 108 50, 108 53 C108 56, 104 58, 104 58 C104 58, 100 56, 100 53 C100 50, 104 50, 104 52 Z"
            fill="#E89CB7"
          />
        </>
      )}
    </g>
  );
};

/**
 * Transparent-background chibi Shinchan-style birthday cartoon illustration with 10 expressions/poses.
 */
export const ShinchanCharacter: React.FC<ShinchanCharacterProps> = ({
  pose,
  animateMode = 'none',
  className = 'w-28 h-32',
  label,
}) => {
  const motionProps = getPoseMotion(animateMode);

  return (
    <motion.div
      {...motionProps}
      data-shinchan-pose={pose}
      className={`inline-flex items-center justify-center bg-transparent select-none ${className}`}
    >
      <svg
        viewBox="0 0 120 144"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible bg-transparent drop-shadow-[0_6px_12px_rgba(78,52,46,0.12)]"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
      >
        {/* Body, Outfit & Pose Prop */}
        <ShinchanBodyAndProps pose={pose} />

        {/* Cute Side Ear */}
        <circle cx="85" cy="64" r="6" fill={SKIN} stroke={OUTLINE} strokeWidth="2.2" />

        {/* Signature Rounded Chibi Head With Chubby Cheek Silhouette */}
        <path
          d="M35 55 C31 37, 45 27, 62 27 C79 27, 87 38, 86 55 C86 68, 81 79, 64 81 C50 83, 38 82, 31 74 C26 68, 28 60, 35 55 Z"
          fill={SKIN}
          stroke={OUTLINE}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />

        {/* Subtle Chin/Jaw Shadow */}
        <path
          d="M38 77 Q56 82 76 76"
          stroke={SKIN_SHADE}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />

        {/* Short Cropped Dark Hair Cap */}
        <path
          d="M34 52 C33 34, 46 25, 63 25 C79 25, 88 35, 87 52 C84 44, 79 39, 63 39 C47 39, 39 44, 34 52 Z"
          fill={HAIR}
          stroke={OUTLINE}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Facial Expression */}
        <ShinchanFace pose={pose} />
      </svg>
    </motion.div>
  );
};
