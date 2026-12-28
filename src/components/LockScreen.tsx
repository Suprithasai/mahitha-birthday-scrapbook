import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, KeyRound, Lock, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { ClosedBookCover } from './ClosedBookCover';
import { CoquetteBow } from './ScrapbookDecorations';

interface LockScreenProps {
  onUnlock: () => void;
}

export const LockScreen: React.FC<LockScreenProps> = ({ onUnlock }) => {
  const [passcode, setPasscode] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = passcode.trim().toLowerCase();
    const accepted = birthdayConfig.lock.acceptedPasscodes.map((code) =>
      code.trim().toLowerCase()
    );

    if (accepted.includes(normalized)) {
      setErrorMsg(null);
      onUnlock();
      return;
    }

    setErrorMsg(birthdayConfig.lock.errorText);
    setShakeCount((count) => count + 1);
  };

  return (
    <ClosedBookCover
      spineTag="CLOSED DIARY · 2027"
      coverRibbonText="MAHITHA’S SECRET SCRAPBOOK"
      isLocked
      shakeCount={shakeCount}
    >
      {/* Bow & Padlock Accent */}
      <div className="flex flex-col items-center gap-1.5 mb-2.5">
        <CoquetteBow className="w-12 h-8" color="pink" />
        <div className="w-11 h-11 rounded-full bg-[#FCE8EE] border border-[#EBB8C7] flex items-center justify-center shadow-xs">
          <Lock className="w-4 h-4 text-[#B6243B]" aria-hidden="true" />
        </div>
      </div>

      <h1 className="font-hand text-3xl text-[#B6243B] leading-tight">
        {birthdayConfig.lock.title}
      </h1>
      <p className="mt-1 font-serif italic text-sm sm:text-base text-[#7A564D] leading-snug">
        {birthdayConfig.lock.subtitle}
      </p>

      {/* Passcode Input Form */}
      <form onSubmit={handleSubmit} className="mt-4 space-y-2.5 text-left">
        <label htmlFor="diary-passcode" className="sr-only">
          Secret diary passcode
        </label>
        <div className="relative">
          <KeyRound
            className="w-4 h-4 text-[#B97B89] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="diary-passcode"
            type="text"
            value={passcode}
            onChange={(e) => {
              setPasscode(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder={birthdayConfig.lock.placeholder}
            autoComplete="off"
            className="w-full pl-11 pr-4 py-2.5 rounded-full bg-white/85 border border-[#E5C1CB] focus:outline-none focus:border-[#B6243B] focus:bg-white text-[#4E342E] placeholder:text-[#A98279] text-sm transition-colors"
          />
        </div>

        <AnimatePresence>
          {errorMsg && (
            <motion.p
              role="alert"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-center font-hand text-base text-[#B6243B]"
            >
              {errorMsg}
            </motion.p>
          )}
        </AnimatePresence>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] font-medium text-sm tracking-wide shadow-[0_10px_22px_-8px_rgba(182,36,59,0.55)] cursor-pointer transition-colors"
        >
          <Heart className="w-4 h-4 fill-current" />
          <span>{birthdayConfig.lock.buttonText}</span>
        </motion.button>
      </form>

      {/* Inline Clue & Optional Hint */}
      <div className="mt-3.5 pt-3 border-t border-dashed border-[#E9CED6]/80 text-center">
        <p className="font-hand text-sm sm:text-base text-[#7A564D]">
          {birthdayConfig.lock.clueLabel}
        </p>

        <button
          type="button"
          onClick={() => setShowHint((prev) => !prev)}
          aria-expanded={showHint}
          className="mt-1 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#9E5263] hover:text-[#B6243B] cursor-pointer transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>{showHint ? 'hide hint' : 'need a tiny hint?'}</span>
        </button>

        <AnimatePresence>
          {showHint && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-1.5 inline-block px-3 py-1 rounded-full bg-[#FCECF0] border border-[#F0C8D4] font-hand text-base text-[#92162B]"
            >
              {birthdayConfig.lock.clueHint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </ClosedBookCover>
  );
};
