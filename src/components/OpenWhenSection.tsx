import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { birthdayConfig, type OpenWhenEnvelope } from '../config/birthdayConfig';
import {
  CoquetteBow,
  ScrapbookSticker,
  VintageStamp,
  WashiTape,
} from './ScrapbookDecorations';
import { ShinchanCharacter } from './shinchan/ShinchanCharacter';

const TINT_STYLES: Record<
  OpenWhenEnvelope['tint'],
  { outer: string; flap: string; border: string; stampColor: 'cherry' | 'lavender' | 'cocoa' }
> = {
  lavender: {
    outer: 'bg-[#EDE6FA]',
    flap: '#E3D7F7',
    border: 'border-[#C8B7E8]',
    stampColor: 'lavender',
  },
  pink: {
    outer: 'bg-[#FCE3EA]',
    flap: '#F7D3DF',
    border: 'border-[#E7B5C4]',
    stampColor: 'cherry',
  },
  peach: {
    outer: 'bg-[#FDE5D7]',
    flap: '#F8D6C3',
    border: 'border-[#EBC1A9]',
    stampColor: 'cocoa',
  },
  cream: {
    outer: 'bg-[#FAF2E5]',
    flap: '#F3E6D3',
    border: 'border-[#DECABB]',
    stampColor: 'cherry',
  },
};

export const OpenWhenSection: React.FC = () => {
  const [activeEnvelope, setActiveEnvelope] = useState<OpenWhenEnvelope | null>(null);
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeEnvelope) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveEnvelope(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeEnvelope]);

  const handleOpen = (env: OpenWhenEnvelope) => {
    setActiveEnvelope(env);
    setOpenedIds((prev) => ({ ...prev, [env.id]: true }));
  };

  return (
    <section id="open-when" className="relative py-2 sm:py-3 px-1 sm:px-2 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-xl mx-auto mb-5"
      >
        <div className="flex items-center justify-center gap-2 mb-1">
          <ShinchanCharacter pose="sleepy" animateMode="float" className="w-14 h-16" />
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FADADD] text-[#92162B] text-xs tracking-[0.2em] uppercase font-semibold">
            for later moments
          </span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#4E342E]">
          {birthdayConfig.openWhen.sectionTitle}
        </h2>
        <p className="mt-1.5 font-serif italic text-base sm:text-lg text-[#7A564D]">
          {birthdayConfig.openWhen.sectionSubtitle}
        </p>
      </motion.div>

      {/* Four Scrapbook Envelopes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {birthdayConfig.openWhen.envelopes.map((env, idx) => {
          const palette = TINT_STYLES[env.tint];
          const wasOpened = Boolean(openedIds[env.id]);
          const tilt = idx % 2 === 0 ? -1.2 : 1.2;

          return (
            <motion.button
              key={env.id}
              type="button"
              onClick={() => handleOpen(env)}
              initial={{ opacity: 0, y: 20, rotate: tilt }}
              whileInView={{ opacity: 1, y: 0, rotate: tilt }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ y: -5, rotate: 0, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              className={`group relative w-full min-h-[168px] sm:min-h-[185px] aspect-[16/10] rounded-2xl border-2 ${palette.outer} ${palette.border} scrapbook-shadow hover:scrapbook-shadow-lg overflow-hidden text-left cursor-pointer`}
            >
              {/* Envelope Fold SVG */}
              <svg
                viewBox="0 0 400 240"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
              >
                <path
                  d="M0 0 L200 116 L400 0 Z"
                  fill={palette.flap}
                  stroke="rgba(122, 86, 77, 0.25)"
                  strokeWidth="1.6"
                />
                <path
                  d="M0 240 L155 118 M400 240 L245 118"
                  stroke="rgba(122, 86, 77, 0.18)"
                  strokeWidth="1.4"
                />
              </svg>

              {/* Stamp */}
              <div className="absolute top-3.5 right-4 z-10 rotate-4">
                <VintageStamp
                  text={env.stampText}
                  subtext={wasOpened ? 'READ ♡' : 'SISTA'}
                  color={palette.stampColor}
                />
              </div>

              {/* Sticker Seal on Flap Tip */}
              <div className="absolute left-1/2 top-[43%] -translate-x-1/2 -translate-y-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
                <ScrapbookSticker type={env.sticker} className="w-11 h-11 sm:w-12 sm:h-12" />
              </div>

              {/* Handwritten Label */}
              <div className="absolute bottom-4 left-5 right-5 z-10 flex items-end justify-between gap-2">
                <div>
                  <p className="font-hand text-2xl sm:text-[26px] text-[#4E342E] leading-tight">
                    {env.prompt}
                  </p>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#8E6960]">
                    {wasOpened ? 'opened — tap to read again ♡' : 'tap to unseal 🎀'}
                  </span>
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Opened Envelope Letter Modal */}
      <AnimatePresence>
        {activeEnvelope && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEnvelope(null)}
            className="fixed inset-0 z-50 bg-[#4E342E]/50 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 36, scale: 0.92, rotate: -1.5 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: 24, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg paper-lined border-2 border-[#E6C8CF] rounded-3xl scrapbook-shadow-lg px-7 py-9 sm:px-10 sm:py-11"
            >
              <WashiTape
                styleVariant="gingham-pink"
                className="absolute -top-3 left-8 -rotate-6"
              />

              <button
                type="button"
                onClick={() => setActiveEnvelope(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#FCECF0] text-[#7A564D] hover:text-[#B6243B] cursor-pointer"
                aria-label="Close open-when letter"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="pl-5 sm:pl-6">
                <div className="flex items-center gap-2 mb-3">
                  <CoquetteBow className="w-11 h-8" color="pink" />
                  <span className="text-xs uppercase tracking-[0.2em] text-[#9A6472] font-semibold">
                    {activeEnvelope.prompt}
                  </span>
                </div>

                <h3 className="font-hand text-3xl sm:text-4xl text-[#B6243B] font-semibold mb-4">
                  {activeEnvelope.salutation}
                </h3>

                <div className="space-y-4 font-hand text-2xl text-[#4E342E] leading-relaxed">
                  {activeEnvelope.message.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <p className="mt-6 font-hand text-2xl text-[#92162B] font-semibold">
                  {activeEnvelope.signOff}
                </p>

                <div className="mt-7 pt-3 border-t border-dashed border-[#E6CFC7] flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveEnvelope(null)}
                    className="px-4 py-1.5 rounded-full bg-[#FADADD] hover:bg-[#F5C1CC] text-[#4E342E] text-xs font-medium cursor-pointer transition-colors"
                  >
                    tuck back into envelope ♡
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
