import React from 'react';
import { motion } from 'framer-motion';
import { WashiTape } from './ScrapbookDecorations';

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
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-[100dvh] w-full flex items-center justify-center px-4 py-4 overflow-hidden bg-transparent"
    >
      {/* Compact Centered Closed Hardcover Scrapbook */}
      <div style={{ perspective: 1400 }} className="relative max-w-[430px] w-full">
        <motion.div
          key={shakeCount}
          initial={{ y: 20, opacity: 0, rotate: -1 }}
          animate={
            isOpening
              ? { rotateY: -20, x: -24, scale: 1.03, opacity: 0 }
              : shakeCount > 0
                ? { x: [0, -8, 8, -5, 5, 0], y: 0, opacity: 1, rotate: 0 }
                : { x: 0, y: 0, opacity: 1, rotate: 0 }
          }
          transition={{
            duration: isOpening ? 0.65 : shakeCount > 0 ? 0.38 : 0.65,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ transformOrigin: 'left center' }}
          className="relative drop-shadow-[0_20px_34px_rgba(92,43,56,0.18)]"
        >
          {/* Satin Bookmark Tail Peeking Out From Bottom of Closed Book */}
          <div
            aria-hidden="true"
            className="absolute -bottom-5 right-12 w-6 h-8 bg-[#B6243B] shadow-md z-0"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 74%, 0 100%)' }}
          />

          {/* Back Cover Board & Thick Closed Page Block Edges */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-2 translate-y-2 rounded-r-[24px] rounded-l-[8px] bg-[#E5A4B7]/90 border-2 border-[#CE8298]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-1 translate-y-1 rounded-r-[22px] rounded-l-[6px] border border-[#DEC9BF]"
            style={{
              backgroundColor: '#FFFDF8',
              backgroundImage:
                'repeating-linear-gradient(to bottom, #FFFDF8 0px, #FFFDF8 3px, #E9D7CE 3px, #E9D7CE 4px)',
            }}
          />

          {/* Frosted Blush Hardcover Book Shell */}
          <div className="relative z-10 flex items-stretch rounded-r-[24px] rounded-l-[8px] border-2 border-[#DC9FB1] bg-gradient-to-br from-[#FCE4EC]/88 via-[#FAD7E3]/88 to-[#F4C2D3]/88 backdrop-blur-md overflow-hidden">
            {/* Left Cloth Spine Ridge */}
            <div
              aria-hidden="true"
              className="w-7 sm:w-8 shrink-0 bg-gradient-to-r from-[#C97B92] via-[#E198AD] to-[#F2BACB] border-r border-[#C67A90]/60 flex flex-col items-center justify-between py-6 px-1"
            >
              <div className="w-full space-y-1">
                <span className="block h-0.5 w-4/5 mx-auto rounded-full bg-[#FFFDF8]/75" />
                <span className="block h-0.5 w-3/5 mx-auto rounded-full bg-[#FFFDF8]/55" />
              </div>

              <span className="font-sans text-[8px] tracking-[0.22em] uppercase text-[#FFFDF8]/90 font-semibold [writing-mode:vertical-rl] rotate-180 select-none">
                {spineTag}
              </span>

              <div className="w-full space-y-1">
                <span className="block h-0.5 w-3/5 mx-auto rounded-full bg-[#FFFDF8]/55" />
                <span className="block h-0.5 w-4/5 mx-auto rounded-full bg-[#FFFDF8]/75" />
              </div>
            </div>

            {/* Front Hardcover Face */}
            <div className="relative flex-1 p-3.5 sm:p-5">
              {/* Stitched Inner Book Border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-2 sm:inset-2.5 rounded-r-[16px] rounded-l-[6px] border border-dashed border-[#FFFDF8]/85"
              />

              {/* Vintage Cream/Gold Book Corner Protectors */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 w-6 h-6 bg-[#F6E2C8] border-b border-l border-[#DFBE9A] rounded-bl-xl rounded-tr-[22px] opacity-85"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-6 h-6 bg-[#F6E2C8] border-t border-l border-[#DFBE9A] rounded-tl-xl rounded-br-[22px] opacity-85"
              />

              {/* Locked Diary Strap Clasp Across Right Edge (when locked) */}
              {isLocked && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-5 h-14 bg-[#C72B44] border-y border-l border-[#92162B] rounded-l-full shadow-md z-20 flex items-center justify-center"
                >
                  <span className="w-2 h-2 rounded-full bg-[#F9E2BE] border border-[#C69862]" />
                </div>
              )}

              {/* Cover Foil Header */}
              <div className="relative z-10 text-center mb-2.5">
                <span className="inline-block px-3 py-0.5 rounded-full bg-[#FFFDF8]/85 border border-[#E7B5C4] text-[10px] tracking-[0.2em] uppercase font-semibold text-[#92162B]">
                  {coverRibbonText}
                </span>
              </div>

              {/* Translucent Frosted Cream Plaque Inside Book Frame */}
              <div className="relative z-10 bg-[#FFFDF8]/88 backdrop-blur-sm rounded-[18px] border border-[#EBC6D1] scrapbook-shadow px-4 py-5 sm:px-6 sm:py-6 text-center">
                <WashiTape
                  styleVariant="gingham-pink"
                  className="absolute -top-3 left-5 -rotate-12"
                />
                <WashiTape
                  styleVariant="cream-lace"
                  className="absolute -top-3 right-5 rotate-12"
                />

                {children}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};
