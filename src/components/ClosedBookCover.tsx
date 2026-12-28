import React from 'react';
import { motion } from 'framer-motion';

interface ClosedBookCoverProps {
  spineTag?: string;
  coverRibbonText?: string;
  isLocked?: boolean;
  isOpening?: boolean;
  shakeCount?: number;
  children: React.ReactNode;
}

export const ClosedBookCover: React.FC<ClosedBookCoverProps> = ({
  spineTag = 'VOL. 2027 · MAHITHA',
  coverRibbonText = 'MAHITHA’S BIRTHDAY SCRAPBOOK',
  isLocked = false,
  isOpening = false,
  shakeCount = 0,
  children,
}) => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(4px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[100dvh] w-full flex items-center justify-center px-4 py-3 overflow-hidden bg-transparent"
    >
      <div style={{ perspective: 1400 }} className="relative max-w-[395px] w-full">
        <motion.div
          key={shakeCount}
          initial={{ y: 18, opacity: 0, scale: 0.98 }}
          animate={
            isOpening
              ? { rotateY: -22, x: -24, scale: 1.03, opacity: 0 }
              : shakeCount > 0
                ? { x: [0, -8, 8, -5, 5, 0], y: 0, opacity: 1, scale: 1 }
                : { x: 0, y: 0, opacity: 1, scale: 1 }
          }
          transition={{
            duration: isOpening ? 0.6 : shakeCount > 0 ? 0.35 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: 'left center' }}
          className="relative"
        >
          {/* Satin Bookmark Ribbon Peeking Out Bottom */}
          <div
            aria-hidden="true"
            className="absolute -bottom-4 right-10 w-5 h-7 bg-[#B6243B] shadow-md z-0"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)' }}
          />

          {/* Tactile Hardcover Diary Shell */}
          <div className="relative z-10 flex items-stretch rounded-r-[26px] rounded-l-[10px] border border-white/80 story-glass overflow-hidden">
            {/* Slim Blush Cloth Spine */}
            <div
              aria-hidden="true"
              className="w-6 shrink-0 bg-gradient-to-b from-[#D77E97] via-[#E59CB1] to-[#CF708B] border-r border-white/50 flex flex-col items-center justify-between py-5 px-0.5"
            >
              <span className="h-0.5 w-3.5 rounded-full bg-white/75" />
              <span className="font-sans text-[8px] tracking-[0.22em] uppercase text-white/95 font-semibold [writing-mode:vertical-rl] rotate-180 select-none">
                {spineTag}
              </span>
              <span className="h-0.5 w-3.5 rounded-full bg-white/75" />
            </div>

            {/* Locked Strap Clasp */}
            {isLocked && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-4 h-12 bg-[#B6243B] rounded-l-full shadow-md z-20 flex items-center justify-center"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FFE9C2]" />
              </div>
            )}

            {/* Cover Content Panel */}
            <div className="relative flex-1 px-5 py-5 sm:px-6 sm:py-6 text-center">
              <div className="mb-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FCECF0]/90 border border-[#EAB8C7] text-[10px] tracking-[0.2em] uppercase font-semibold text-[#92162B]">
                  {coverRibbonText}
                </span>
              </div>

              {children}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
