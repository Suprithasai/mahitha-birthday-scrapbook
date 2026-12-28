import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  CoquetteBow,
  RoseIllustration,
  VintageStamp,
  WashiTape,
  WaxSeal,
} from './ScrapbookDecorations';
import { ShinchanCharacter } from './shinchan/ShinchanCharacter';

export const LoveLetterSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section id="letter" className="relative py-2 sm:py-3 px-1 sm:px-2 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-xl mx-auto mb-5"
      >
        <div className="flex items-center justify-center gap-2 mb-1">
          <ShinchanCharacter pose="kisses" animateMode="wave" className="w-14 h-16" />
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#E8E0F7] text-[#60448F] text-xs tracking-[0.2em] uppercase font-semibold">
            love note
          </span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#4E342E]">
          {birthdayConfig.letter.sectionTitle}
        </h2>
        <p className="mt-1.5 font-serif italic text-base sm:text-lg text-[#7A564D]">
          {birthdayConfig.letter.sectionSubtitle}
        </p>
      </motion.div>

      <div className="relative flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={() => setIsOpen(true)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              whileHover={{ y: -5, rotate: -0.8 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.4 }}
              className="group relative w-full max-w-md min-h-[205px] sm:min-h-[235px] aspect-[16/10] bg-[#F8D9E2] border-2 border-[#E3B2C0] rounded-2xl scrapbook-shadow-lg overflow-hidden cursor-pointer text-left"
              aria-label="Open vintage pink envelope to read letter"
            >
              {/* Decorative Inner Diagonal Envelope Folds */}
              <svg
                viewBox="0 0 400 250"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                {/* Bottom Envelope Flap Lines */}
                <path
                  d="M0 250 L200 112 L400 250 Z"
                  fill="#FCE6EC"
                  stroke="#DDA6B6"
                  strokeWidth="1.5"
                />
                {/* Left & Right Side Flaps */}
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
                {/* Top Triangular Flap */}
                <path
                  d="M0 0 L200 132 L400 0 Z"
                  fill="#FBE4EA"
                  stroke="#D99EB0"
                  strokeWidth="1.8"
                />
              </svg>

              {/* Vintage Postage Stamp & Postmark */}
              <div className="absolute top-3.5 right-4 z-10 rotate-6">
                <VintageStamp
                  text={birthdayConfig.letter.stampText}
                  subtext={birthdayConfig.letter.postmark}
                  color="cherry"
                />
              </div>

              {/* Handwritten Address on Front */}
              <div className="absolute bottom-4 left-5 sm:bottom-5 sm:left-6 z-10">
                <p className="font-hand text-2xl sm:text-3xl text-[#5D3F38]">
                  {birthdayConfig.letter.envelopeFrontLabel}
                </p>
                <p className="text-[11px] sm:text-xs tracking-[0.18em] uppercase text-[#9A5969] mt-0.5">
                  tap the wax seal to open 💌
                </p>
              </div>

              {/* Center Glossy Cherry Wax Seal */}
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-20 group-hover:scale-110 transition-transform"
              >
                <WaxSeal className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-md" label="♡" />
              </motion.div>
            </motion.button>
          ) : (
            <motion.div
              key="open-letter"
              initial={{ opacity: 0, y: 34, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl"
            >
              {/* Soft Envelope Pocket Behind Letter */}
              <div className="hidden sm:block absolute -top-5 inset-x-6 h-14 bg-[#F8D9E2] border border-[#E3B2C0] rounded-t-2xl -z-10" />

              {/* Lined Vintage Cream Stationery */}
              <div className="relative paper-lined border border-[#E8D5CB] rounded-2xl scrapbook-shadow-lg px-7 py-10 sm:px-14 sm:py-12">
                <WashiTape
                  styleVariant="gingham-pink"
                  className="absolute -top-3 left-8 -rotate-6"
                />
                <WashiTape
                  styleVariant="cream-lace"
                  className="absolute -top-3 right-10 rotate-6"
                />

                {/* Top Right Pressed Rose & Wax Seal Accent */}
                <div className="flex items-center justify-between mb-6 pl-4">
                  <span className="text-xs tracking-[0.2em] uppercase text-[#9A7870]">
                    {birthdayConfig.letter.postmark}
                  </span>
                  <div className="flex items-center gap-2">
                    <RoseIllustration className="w-10 h-10" />
                    <CoquetteBow className="w-12 h-9" color="pink" />
                  </div>
                </div>

                {/* Handwritten Letter Body */}
                <div className="pl-5 sm:pl-6 space-y-5 font-hand text-2xl sm:text-[27px] leading-[1.48] text-[#4E342E]">
                  {birthdayConfig.letter.paragraphs.map((para, idx) => {
                    const isGreeting = idx === 0;
                    const isClosing = idx === birthdayConfig.letter.paragraphs.length - 1;
                    return (
                      <motion.p
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.12 + idx * 0.09, duration: 0.45 }}
                        className={
                          isGreeting
                            ? 'text-[#B6243B] text-3xl sm:text-4xl font-semibold'
                            : isClosing
                              ? 'text-[#B6243B] text-3xl pt-2'
                              : ''
                        }
                      >
                        {para}
                      </motion.p>
                    );
                  })}
                </div>

                {/* Bottom Seal & Fold-back Control */}
                <div className="mt-8 pt-4 pl-5 sm:pl-6 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-[#E6CFC7]">
                  <div className="flex items-center gap-2 text-xs text-[#9C7A71]">
                    <WaxSeal className="w-9 h-9" label="M" broken />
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
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
