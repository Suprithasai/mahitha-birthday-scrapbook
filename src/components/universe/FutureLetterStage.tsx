import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Pencil, RotateCcw } from 'lucide-react';
import { birthdayConfig } from '../../config/birthdayConfig';
import {
  CoquetteBow,
  RoseIllustration,
  VintageStamp,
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
    <div className="space-y-3 text-center max-w-2xl mx-auto">
      <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FFFDF8]">
        {birthdayConfig.universeSecret.futureLetter.envelopeTitle}
      </h2>

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <motion.button
            key="sealed-future-envelope"
            type="button"
            onClick={() => setIsOpened(true)}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            whileHover={{ y: -5, rotate: -0.8 }}
            whileTap={{ scale: 0.98 }}
            aria-label="Open sealed future letter"
            className="group relative mx-auto block w-full max-w-md h-[205px] sm:h-[235px] bg-[#EFE7FA] border-2 border-[#CBB6EA] rounded-2xl scrapbook-shadow-lg overflow-hidden cursor-pointer text-left"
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

            <div className="absolute top-3 right-3.5 z-10 rotate-4 scale-90">
              <VintageStamp text="FUTURE MAIL" subtext="YEAR 2027" color="lavender" />
            </div>

            <motion.div
              animate={{ scale: [1, 1.07, 1] }}
              transition={{ duration: 2.3, repeat: Infinity }}
              className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-20"
            >
              <WaxSeal className="w-15 h-15 sm:w-18 sm:h-18 drop-shadow-md" label="27" />
            </motion.div>

            <div className="absolute bottom-3.5 left-5 right-5 z-10">
              <p className="font-hand text-2xl sm:text-[26px] text-[#4E342E]">
                {birthdayConfig.universeSecret.futureLetter.envelopeTitle}
              </p>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#6F539A]">
                tap seal to open 2027 letter ✨
              </p>
            </div>
          </motion.button>
        ) : (
          <motion.div
            key="opened-future-letter"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative max-w-2xl mx-auto paper-lined border border-[#E7D3CA] rounded-2xl scrapbook-shadow-lg px-5 py-4 sm:px-9 sm:py-6 text-left max-h-[calc(100dvh-235px)] overflow-y-auto"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pl-5">
              <div className="flex items-center gap-2">
                <RoseIllustration className="w-7 h-7" />
                <CoquetteBow className="w-10 h-7" color="lavender" />
              </div>

              <div className="flex items-center gap-2">
                {!isEditing && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraft(letterText);
                      setIsEditing(true);
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#EFE9FB] hover:bg-[#E1D4F8] text-[#60448F] text-xs font-medium cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>edit letter</span>
                  </button>
                )}
                {isCustomized && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF2E6] text-[#7A564D] text-xs cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>reset</span>
                  </button>
                )}
              </div>
            </div>

            {isEditing ? (
              <form onSubmit={handleSave} className="pl-5 space-y-2.5">
                <textarea
                  rows={8}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  aria-label="Edit future letter to Mahitha"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#D8C5EC] font-hand text-lg sm:text-xl text-[#4E342E] leading-snug"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#B6243B] text-[#FFFDF8] text-xs font-semibold cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>save future letter</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-3.5 py-1.5 rounded-full bg-[#FAF2E6] text-[#7A564D] text-xs cursor-pointer"
                  >
                    cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="pl-5 sm:pl-6 font-hand text-lg sm:text-[21px] leading-[1.42] text-[#4E342E] whitespace-pre-wrap">
                {letterText}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#FBE2AE] hover:bg-[#F7D488] text-[#4E342E] text-xs sm:text-sm font-semibold shadow-md cursor-pointer transition-colors"
        >
          <span>enter the infinity room ♾️</span>
        </button>
      </div>
    </div>
  );
};
