import React, { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface ArchedHeadlineProps {
  text: string;
}

/**
 * Curved crimson serif heading matching the reference invitation cards.
 */
export const ArchedHeadline: React.FC<ArchedHeadlineProps> = ({ text }) => {
  const pathId = useId();
  return (
    <div className="w-full max-w-[440px] mx-auto -mb-2 select-none">
      <svg
        viewBox="0 0 520 96"
        className="w-full h-auto overflow-visible"
        role="heading"
        aria-level={1}
      >
        <defs>
          <path id={pathId} d="M 24,84 Q 260,12 496,84" fill="none" />
        </defs>
        <text
          fill="#6D0C12"
          className="font-editorial font-bold tracking-tight"
          style={{ fontSize: text.length > 26 ? '28px' : '33px' }}
        >
          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">
            {text}
          </textPath>
        </text>
      </svg>
    </div>
  );
};

interface TeaserScreenProps {
  onComplete: () => void;
}

type TeaserStep = 'ask' | 'how-dare' | 'excited';

export const TeaserScreen: React.FC<TeaserScreenProps> = ({ onComplete }) => {
  const [step, setStep] = useState<TeaserStep>('ask');
  const [tapDanceCount, setTapDanceCount] = useState(0);

  const spriteSrc =
    step === 'how-dare'
      ? '/stickers/kitty-grumpy.webp'
      : step === 'excited'
        ? '/stickers/kitty-excited.webp'
        : '/stickers/kitty-playful.webp';

  const spriteAlt =
    step === 'how-dare'
      ? 'Play-fighting Peach biting Goma arm cartoon reaction'
      : step === 'excited'
        ? 'Excited Peach cat clapping paws and laughing with floating hearts'
        : 'Cute white Peach cat begging playfully with hearts';

  const stageSizeClass =
    step === 'how-dare'
      ? 'w-[275px] h-[192px] sm:w-[330px] sm:h-[230px]'
      : 'w-[230px] h-[205px] sm:w-[265px] sm:h-[235px]';

  const headline =
    step === 'how-dare'
      ? 'How dare you?'
      : step === 'excited'
        ? 'Are you really excited?'
        : 'I made a little something for you.';

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.4 }}
      className="relative h-[100dvh] w-full flex items-center justify-center px-4 py-4 overflow-hidden select-none"
    >
      <motion.div
        key={step}
        initial={{ opacity: 0, scale: 0.94, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: -10 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[540px] rounded-[28px] bg-[#FFFDFB] border-[4px] border-[#9E121B] shadow-[0_24px_56px_-14px_rgba(68,6,10,0.52)] px-5 py-6 sm:px-9 sm:py-7 text-center"
      >
        <ArchedHeadline text={headline} />

        {/* Live 2D Animated Mochi Cat Stage (click for playful reaction) */}
        <div
          className={`relative mx-auto ${stageSizeClass} flex items-center justify-center my-1 transition-all duration-300`}
        >
          <AnimatePresence mode="wait">
            <motion.button
              key={`${step}-${tapDanceCount}`}
              type="button"
              onClick={() => setTapDanceCount((c) => c + 1)}
              aria-label="Play with cute kitty"
              initial={
                step === 'how-dare'
                  ? { x: -10, scale: 0.94 }
                  : { scale: 0.92, y: 8 }
              }
              animate={
                tapDanceCount > 0 && step !== 'how-dare'
                  ? { y: [0, -16, 0], rotate: [0, -6, 6, 0], scale: [1, 1.08, 1] }
                  : step === 'how-dare'
                    ? { x: [0, -6, 6, -4, 4, 0], scale: 1 }
                    : { y: 0, scale: 1, rotate: 0 }
              }
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full flex items-center justify-center cursor-pointer focus:outline-none"
            >
              <img
                src={spriteSrc}
                alt={spriteAlt}
                className="w-full h-full object-contain pointer-events-none"
              />
            </motion.button>
          </AnimatePresence>
        </div>

        {/* Interactive Prompt & Retro Wooden Buttons */}
        {step === 'ask' && (
          <div className="space-y-3 mt-1">
            <p className="font-editorial font-bold text-lg sm:text-xl text-[#6D0C12]">
              Do you wanna see it?
            </p>
            <div className="flex items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  setTapDanceCount(0);
                  setStep('excited');
                }}
                className="min-w-[104px] px-6 py-2 rounded-lg bg-[#5B210B] hover:bg-[#762B0E] border-2 border-[#2C0E03] text-white font-semibold text-sm sm:text-base underline underline-offset-4 shadow-[0_3px_0_#2C0E03] active:translate-y-[2px] active:shadow-[0_1px_0_#2C0E03] cursor-pointer transition-all"
              >
                Yes
              </button>
              <button
                type="button"
                onClick={() => {
                  setTapDanceCount(0);
                  setStep('how-dare');
                }}
                className="min-w-[104px] px-6 py-2 rounded-lg bg-[#5B210B] hover:bg-[#762B0E] border-2 border-[#2C0E03] text-white font-semibold text-sm sm:text-base underline underline-offset-4 shadow-[0_3px_0_#2C0E03] active:translate-y-[2px] active:shadow-[0_1px_0_#2C0E03] cursor-pointer transition-all"
              >
                No
              </button>
            </div>
          </div>
        )}

        {step === 'how-dare' && (
          <div className="mt-2 flex justify-center">
            <button
              type="button"
              onClick={() => {
                setTapDanceCount(0);
                setStep('ask');
              }}
              className="min-w-[140px] px-7 py-2 rounded-lg bg-[#5B210B] hover:bg-[#762B0E] border-2 border-[#2C0E03] text-white font-bold tracking-wide text-sm sm:text-base underline underline-offset-4 shadow-[0_3px_0_#2C0E03] active:translate-y-[2px] active:shadow-[0_1px_0_#2C0E03] cursor-pointer transition-all"
            >
              TRY AGAIN
            </button>
          </div>
        )}

        {step === 'excited' && (
          <div className="mt-2 flex items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onComplete}
              className="min-w-[104px] px-6 py-2 rounded-lg bg-[#5B210B] hover:bg-[#762B0E] border-2 border-[#2C0E03] text-white font-semibold text-sm sm:text-base underline underline-offset-4 shadow-[0_3px_0_#2C0E03] active:translate-y-[2px] active:shadow-[0_1px_0_#2C0E03] cursor-pointer transition-all"
            >
              Yes
            </button>
            <button
              type="button"
              onClick={() => {
                setTapDanceCount(0);
                setStep('how-dare');
              }}
              className="min-w-[104px] px-6 py-2 rounded-lg bg-[#5B210B] hover:bg-[#762B0E] border-2 border-[#2C0E03] text-white font-semibold text-sm sm:text-base underline underline-offset-4 shadow-[0_3px_0_#2C0E03] active:translate-y-[2px] active:shadow-[0_1px_0_#2C0E03] cursor-pointer transition-all"
            >
              No
            </button>
          </div>
        )}
      </motion.div>
    </motion.section>
  );
};
