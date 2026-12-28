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
    <section
      id="open-when"
      className="relative w-full max-w-3xl mx-auto rounded-[28px] border border-white/85 story-glass px-4 py-4 sm:px-7 sm:py-5"
    >
      <div className="mb-3 sm:mb-4 text-center">
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#4E342E] leading-tight">
          {birthdayConfig.openWhen.sectionTitle}
        </h2>
        <p className="font-serif italic text-xs sm:text-sm text-[#7A564D]">
          {birthdayConfig.openWhen.sectionSubtitle}
        </p>
      </div>

      {/* Compact 2x2 Envelope Grid on Every Screen */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">
        {birthdayConfig.openWhen.envelopes.map((env, idx) => {
          const palette = TINT_STYLES[env.tint];
          const wasOpened = Boolean(openedIds[env.id]);
          const tilt = idx % 2 === 0 ? -0.8 : 0.8;

          return (
            <motion.button
              key={env.id}
              type="button"
              onClick={() => handleOpen(env)}
              whileHover={{ y: -3, rotate: 0, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{ rotate: tilt }}
              className={`group relative w-full h-[126px] sm:h-[160px] rounded-2xl border-2 ${palette.outer} ${palette.border} scrapbook-shadow overflow-hidden text-left cursor-pointer transition-shadow hover:shadow-lg`}
            >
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

              <div className="hidden sm:block absolute top-2.5 right-3 z-10 rotate-3 scale-75 origin-top-right">
                <VintageStamp
                  text={env.stampText}
                  subtext={wasOpened ? 'READ ♡' : 'SISTA'}
                  color={palette.stampColor}
                />
              </div>

              <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 z-10 transition-transform duration-300 group-hover:scale-110">
                <ScrapbookSticker type={env.sticker} className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>

              <div className="absolute bottom-2.5 left-3 right-3 sm:bottom-3 sm:left-4 sm:right-4 z-10">
                <p className="font-hand text-lg sm:text-2xl text-[#4E342E] leading-tight line-clamp-2">
                  {env.prompt}
                </p>
                <span className="block text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[#8E6960] mt-0.5">
                  {wasOpened ? 'opened ♡' : 'tap to unseal'}
                </span>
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
              initial={{ opacity: 0, y: 30, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg paper-lined border-2 border-[#E6C8CF] rounded-3xl scrapbook-shadow-lg px-7 py-8 sm:px-10 sm:py-10 max-h-[85dvh] overflow-y-auto"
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

                <div className="mt-6 pt-3 border-t border-dashed border-[#E6CFC7] flex justify-end">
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
