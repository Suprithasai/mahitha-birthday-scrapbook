import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Pencil, RotateCcw } from 'lucide-react';
import { birthdayConfig } from '../../config/birthdayConfig';
import {
  CoquetteBow,
  RoseIllustration,
  VintageStamp,
  WashiTape,
  WaxSeal,
} from '../ScrapbookDecorations';

const FUTURE_LETTER_STORAGE_KEY = 'mahitha_universe_future_letter_v1';

interface FutureLetterStageProps {
  onNextStage: () => void;
}

export const FutureLetterStage: React.FC<FutureLetterStageProps> = ({ onNextStage }) => {
  const [isOpened, setIsOpened] = useState(false);
  const [letterText, setLetterText] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(FUTURE_LETTER_STORAGE_KEY);
      if (saved) return saved;
    } catch {
      // Fallback to default letter
    }
    return birthdayConfig.universeSecret.futureLetter.letterText;
  });
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(letterText);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setLetterText(trimmed);
    setIsEditing(false);
    try {
      window.localStorage.setItem(FUTURE_LETTER_STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }
  };

  const handleReset = () => {
    window.localStorage.removeItem(FUTURE_LETTER_STORAGE_KEY);
    setLetterText(birthdayConfig.universeSecret.futureLetter.letterText);
    setDraft(birthdayConfig.universeSecret.futureLetter.letterText);
    setIsEditing(false);
  };

  const isCustomized = letterText !== birthdayConfig.universeSecret.futureLetter.letterText;

  return (
    <div className="space-y-6 text-center">
      <div>
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#3A2454] border border-[#7E5FA3] text-[#FBE0EC] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
          the future letter 💌
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FFFDF8]">
          {birthdayConfig.universeSecret.futureLetter.envelopeTitle}
        </h2>
      </div>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.button
            key="sealed-future-envelope"
            type="button"
            onClick={() => setIsOpened(true)}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            whileHover={{ y: -6, rotate: -1 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Open sealed future letter"
            className="group relative mx-auto block w-full max-w-md min-h-[235px] sm:min-h-[260px] aspect-[16/10] bg-[#EFE7FA] border-2 border-[#CBB6EA] rounded-2xl scrapbook-shadow-lg overflow-hidden cursor-pointer text-left"
          >
            <svg
              viewBox="0 0 400 250"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <path d="M0 250 L200 112 L400 250 Z" fill="#F8F3FE" stroke="#C5B0E4" strokeWidth="1.5" />
              <path d="M0 0 L175 125 L0 250 Z" fill="#E8DCF8" stroke="#C5B0E4" strokeWidth="1.2" />
              <path d="M400 0 L225 125 L400 250 Z" fill="#E8DCF8" stroke="#C5B0E4" strokeWidth="1.2" />
              <path d="M0 0 L200 132 L400 0 Z" fill="#F3ECFC" stroke="#BFA7E2" strokeWidth="1.8" />
            </svg>

            <div className="absolute top-3.5 right-4 z-10 rotate-6">
              <VintageStamp text="FUTURE MAIL" subtext="YEAR 2027" color="lavender" />
            </div>

            <motion.div
              animate={{ scale: [1, 1.07, 1] }}
              transition={{ duration: 2.3, repeat: Infinity }}
              className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <WaxSeal className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-md" label="27" />
            </motion.div>

            <div className="absolute bottom-4 left-5 right-5 z-10">
              <p className="font-hand text-2xl sm:text-3xl text-[#4E342E]">
                {birthdayConfig.universeSecret.futureLetter.envelopeTitle}
              </p>
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#6F539A]">
                tap seal to open 2027 letter ✨
              </p>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="opened-future-letter"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative max-w-2xl mx-auto paper-lined border-2 border-[#E7D3CA] rounded-2xl scrapbook-shadow-lg px-6 py-8 sm:px-11 sm:py-10 text-left"
          >
            <WashiTape
              styleVariant="lavender-stripe"
              className="absolute -top-3 left-8 -rotate-6"
            />
            <WashiTape
              styleVariant="cream-lace"
              className="absolute -top-3 right-8 rotate-6"
            />

            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pl-5">
              <div className="flex items-center gap-2">
                <RoseIllustration className="w-9 h-9" />
                <CoquetteBow className="w-12 h-8" color="lavender" />
              </div>

              <div className="flex items-center gap-2">
                {!isEditing && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(letterText);
                      setIsEditing(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#EFE9FB] hover:bg-[#E1D4F8] text-[#60448F] text-xs font-medium cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>edit letter</span>
                  </button>
                )}
                {isCustomized && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF2E6] text-[#7A564D] text-xs cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>reset</span>
                  </button>
                )}
              </div>
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="pl-5 space-y-3">
                <textarea
                  rows={10}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  aria-label="Edit future letter to Mahitha"
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#D8C5EC] font-hand text-2xl text-[#4E342E] leading-relaxed"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B6243B] text-[#FFFDF8] text-xs font-semibold cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>save future letter</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-full bg-[#FAF2E6] text-[#7A564D] text-xs cursor-pointer"
                  >
                    cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="pl-5 sm:pl-6 font-hand text-2xl sm:text-[26px] leading-[1.52] text-[#4E342E] whitespace-pre-wrap">
                {letterText}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="pt-2">
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBE2AE] hover:bg-[#F7D488] text-[#4E342E] text-sm font-semibold shadow-md cursor-pointer transition-colors"
        >
          <span>enter the infinity room ♾️</span>
        </button>
      </div>
    </div>
  );
};
