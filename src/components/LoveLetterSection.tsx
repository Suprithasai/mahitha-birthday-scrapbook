import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  CoquetteBow,
  RoseIllustration,
  VintageStamp,
  WaxSeal,
} from './ScrapbookDecorations';

export const LoveLetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="letter"
      className="relative w-full max-w-3xl mx-auto rounded-[28px] border border-white/85 story-glass px-4 py-4 sm:px-8 sm:py-6"
    >
      <div className="mb-3 sm:mb-4 text-center">
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#4E342E] leading-tight">
          {birthdayConfig.letter.sectionTitle}
        </h2>
        <p className="font-serif italic text-xs sm:text-sm text-[#7A564D]">
          {birthdayConfig.letter.sectionSubtitle}
        </p>
      </div>

      <div className="relative flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.96 }}
              whileHover={{ y: -4, rotate: -0.6 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="group relative w-full max-w-md h-[210px] sm:h-[245px] bg-[#F8D9E2] border-2 border-[#E3B2C0] rounded-2xl scrapbook-shadow-lg overflow-hidden cursor-pointer text-left"
              aria-label="Open vintage pink envelope to read letter"
            >
              <svg
                viewBox="0 0 400 250"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M0 250 L200 112 L400 250 Z"
                  fill="#FCE6EC"
                  stroke="#DDA6B6"
                  strokeWidth="1.5"
                />
                <path
                  d="M0 0 L175 125 L0 250 Z"
                  fill="#F7D2DC"
                  stroke="#DDA6B6"
                  strokeWidth="1.2"
                />
                <path
                  d="M400 0 L225 125 L400 250 Z"
                  fill="#F7D2DC"
                  stroke="#DDA6B6"
                  strokeWidth="1.2"
                />
                <path
                  d="M0 0 L200 132 L400 0 Z"
                  fill="#FBE4EA"
                  stroke="#D99EB0"
                  strokeWidth="1.8"
                />
              </svg>

              <div className="absolute top-3 right-3.5 z-10 rotate-4 scale-90">
                <VintageStamp
                  text={birthdayConfig.letter.stampText}
                  subtext={birthdayConfig.letter.postmark}
                  color="cherry"
                />
              </div>

              <div className="absolute bottom-3.5 left-5 z-10">
                <p className="font-hand text-2xl sm:text-[26px] text-[#5D3F38]">
                  {birthdayConfig.letter.envelopeFrontLabel}
                </p>
                <p className="text-[10px] sm:text-xs tracking-[0.18em] uppercase text-[#9A5969]">
                  tap the wax seal to open 💌
                </p>
              </div>

              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-20 group-hover:scale-110 transition-transform"
              >
                <WaxSeal className="w-15 h-15 sm:w-18 sm:h-18 drop-shadow-md" label="♡" />
              </motion.div>
            </motion.button>
          ) : (
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl max-h-[calc(100dvh-235px)] overflow-y-auto paper-lined border border-[#E8D5CB] rounded-2xl scrapbook-shadow px-5 py-4 sm:px-9 sm:py-6"
            >
              <div className="flex items-center justify-between mb-3 pl-5">
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#9A7870]">
                  {birthdayConfig.letter.postmark}
                </span>
                <div className="flex items-center gap-2">
                  <RoseIllustration className="w-7 h-7" />
                  <CoquetteBow className="w-10 h-7" color="pink" />
                </div>
              </div>

              <div className="pl-5 sm:pl-6 space-y-2 font-hand text-lg sm:text-[21px] leading-[1.36] text-[#4E342E]">
                {birthdayConfig.letter.paragraphs.map((para, idx) => {
                  const isGreeting = idx === 0;
                  const isClosing = idx === birthdayConfig.letter.paragraphs.length - 1;
                  return (
                    <motion.p
                      key={idx}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 + idx * 0.06, duration: 0.35 }}
                      className={
                        isGreeting
                          ? 'text-[#B6243B] text-2xl sm:text-3xl font-semibold'
                          : isClosing
                            ? 'text-[#B6243B] text-2xl pt-1'
                            : ''
                      }
                    >
                      {para}
                    </motion.p>
                  );
                })}
              </div>

              <div className="mt-4 pt-3 pl-5 sm:pl-6 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-[#E6CFC7]">
                <div className="flex items-center gap-2 text-xs text-[#9C7A71]">
                  <WaxSeal className="w-7 h-7" label="M" broken />
                  <span>sealed with love for Madhu</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-1.5 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] text-xs font-medium cursor-pointer transition-colors"
                >
                  fold back into envelope ✉️
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
