import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';
import { ClosedBookCover } from './ClosedBookCover';
import { GiftBoxIllustration, VintageStamp } from './ScrapbookDecorations';

interface IntroScreenProps {
  onEnter: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onEnter }) => {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onEnter();
    }, 640);
  };

  return (
    <ClosedBookCover
      spineTag="VOL. 2027 · JAN 05"
      coverRibbonText="UNLATCHED · READY TO OPEN"
      isOpening={isOpening}
    >
      <div className="flex justify-center mb-2">
        <VintageStamp
          text={birthdayConfig.intro.stampLabel}
          subtext="For Mahitha ♡"
          color="cherry"
          className="rotate-2 scale-90"
        />
      </div>

      <motion.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.12, duration: 0.5 }}
        className="font-serif italic text-base sm:text-lg text-[#7A564D] leading-snug"
      >
        {birthdayConfig.intro.teaser}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.24, duration: 0.5 }}
        className="mt-1 font-hand text-3xl text-[#B6243B] leading-tight"
      >
        {birthdayConfig.intro.subtitle}
      </motion.h1>

      {/* Animated Ribbon Gift Box */}
      <motion.div
        initial={{ scale: 0.92, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.32, duration: 0.55 }}
        className="my-2 flex items-center justify-center relative"
      >
        <div className="scale-75 -my-4">
          <GiftBoxIllustration isOpening={isOpening} />
        </div>

        {isOpening && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {[
              { x: -65, y: -70, c: '#B6243B' },
              { x: 65, y: -75, c: '#E87A96' },
              { x: -40, y: -100, c: '#D495C6' },
              { x: 40, y: -105, c: '#F4A5B8' },
              { x: 0, y: -115, c: '#B6243B' },
            ].map((heart, idx) => (
              <motion.span
                key={idx}
                initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                animate={{ x: heart.x, y: heart.y, scale: 1.35, opacity: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                style={{ color: heart.c }}
                className="absolute text-2xl"
              >
                ♡
              </motion.span>
            ))}
          </div>
        )}
      </motion.div>

      <motion.button
        type="button"
        onClick={handleOpen}
        whileHover={{ scale: 1.03, y: -1 }}
        whileTap={{ scale: 0.97 }}
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] font-medium tracking-wide px-6 py-2.5 text-sm sm:text-base shadow-[0_10px_22px_-6px_rgba(182,36,59,0.5)] transition-colors cursor-pointer"
      >
        <span>{birthdayConfig.intro.buttonText}</span>
      </motion.button>
    </ClosedBookCover>
  );
};
