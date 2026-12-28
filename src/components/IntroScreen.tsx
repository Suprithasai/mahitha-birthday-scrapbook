import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';
import { ClosedBookCover } from './ClosedBookCover';
import { GiftBoxIllustration, VintageStamp } from './ScrapbookDecorations';
import { ShinchanCharacter } from './shinchan/ShinchanCharacter';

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
    }, 680);
  };

  return (
    <ClosedBookCover
      spineTag="VOL. 2027 · JAN 05"
      coverRibbonText="UNLATCHED · READY TO OPEN"
      isOpening={isOpening}
    >
      {/* Postage Stamp */}
      <div className="flex justify-center sm:justify-end mb-2">
        <VintageStamp
          text={birthdayConfig.intro.stampLabel}
          subtext="For Mahitha ♡"
          color="cherry"
          className="rotate-3"
        />
      </div>

      {/* Teaser Copy */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="font-serif italic text-lg sm:text-xl text-[#7A564D] leading-snug"
      >
        {birthdayConfig.intro.teaser}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mt-1.5 font-hand text-3xl text-[#B6243B] leading-snug"
      >
        {birthdayConfig.intro.subtitle}
      </motion.h1>

      {/* Gift Box Illustration + Shinchan Carrying Birthday Gift */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="my-2 flex items-center justify-center gap-2 relative"
      >
        <div className="scale-75 -my-4">
          <GiftBoxIllustration isOpening={isOpening} />
        </div>
        <ShinchanCharacter pose="gift" animateMode="bounce" className="w-20 h-24 shrink-0" />

        {/* Burst hearts when book cover opens */}
        {isOpening && (
          <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
            {[
              { x: -75, y: -80, c: '#B6243B' },
              { x: 75, y: -85, c: '#E87A96' },
              { x: -45, y: -110, c: '#D495C6' },
              { x: 45, y: -115, c: '#F4A5B8' },
              { x: 0, y: -125, c: '#B6243B' },
            ].map((heart, idx) => (
              <motion.span
                key={idx}
                initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                animate={{ x: heart.x, y: heart.y, scale: 1.4, opacity: 0 }}
                transition={{ duration: 0.65, ease: 'easeOut' }}
                style={{ color: heart.c }}
                className="absolute text-2xl"
              >
                ♡
              </motion.span>
            ))}
          </div>
        )}
      </motion.div>

      {/* Open Book Cover CTA */}
      <motion.button
        type="button"
        onClick={handleOpen}
        whileHover={{ scale: 1.04, y: -2 }}
        whileTap={{ scale: 0.97 }}
        className="mt-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] font-medium tracking-wide px-6 py-3 text-sm sm:text-base shadow-[0_10px_22px_-6px_rgba(182,36,59,0.5)] transition-colors cursor-pointer"
      >
        <span>{birthdayConfig.intro.buttonText}</span>
      </motion.button>

      {/* Subtle Bottom Note */}
      <p className="mt-3 text-[11px] tracking-[0.18em] uppercase text-[#9A7870]">
        tap to open the book · january 5, 2027
      </p>
    </ClosedBookCover>
  );
};
