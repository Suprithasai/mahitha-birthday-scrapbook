import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, KeyRound, Lock, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { ArchedHeadline } from './TeaserScreen';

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

  const isTyping = passcode.trim().length > 0 && !errorMsg && !showHint;

  const kittySrc = showHint
    ? '/stickers/kitty-excited.webp'
    : errorMsg
      ? '/stickers/kitty-grumpy.webp'
      : isTyping
        ? '/stickers/kitty-playful.webp'
        : '/stickers/kitty-lock.webp';

  const kittyAlt = showHint
    ? 'Excited Peach cat cheering with floating hearts'
    : errorMsg
      ? 'Play-fighting Peach and Goma reacting to wrong secret clue'
      : isTyping
        ? 'Hopeful Peach cat cheering excitedly as you type'
        : 'Curious white Peach cat peeking while waiting for secret clue';

  const isFightPose = !showHint && Boolean(errorMsg);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03, filter: 'blur(4px)' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative h-[100dvh] w-full flex items-center justify-center px-4 py-3 overflow-hidden"
    >
      <motion.div
        key={shakeCount}
        initial={{ y: 14, opacity: 0, scale: 0.96 }}
        animate={
          shakeCount > 0
            ? { x: [0, -8, 8, -5, 5, 0], y: 0, opacity: 1, scale: 1 }
            : { x: 0, y: 0, opacity: 1, scale: 1 }
        }
        transition={{ duration: shakeCount > 0 ? 0.35 : 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-[500px] rounded-[28px] bg-[#FFFDFB] border-[4px] border-[#9E121B] shadow-[0_24px_56px_-14px_rgba(68,6,10,0.52)] px-5 py-5 sm:px-8 sm:py-6 text-center"
      >
        <div className="mb-1 flex items-center justify-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#FCECF0] border border-[#E5AEB8] text-[10px] tracking-[0.2em] uppercase font-semibold text-[#9E121B]">
            <Lock className="w-3 h-3" aria-hidden="true" />
            MAHITHA’S SECRET SCRAPBOOK
          </span>
        </div>

        <ArchedHeadline text={birthdayConfig.lock.title} />

        {/* Live 2D Animated Peach & Goma Reacting to Lock Status */}
        <div
          className={`relative mx-auto flex items-center justify-center -my-1 transition-all duration-300 ${
            isFightPose
              ? 'w-[225px] h-[155px] sm:w-[255px] sm:h-[175px]'
              : 'w-[168px] h-[150px] sm:w-[190px] sm:h-[168px]'
          }`}
        >
          <motion.img
            key={kittySrc}
            src={kittySrc}
            alt={kittyAlt}
            initial={{ scale: 0.92, opacity: 0.7 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="w-full h-full object-contain pointer-events-none select-none"
          />
        </div>

        <p className="font-serif italic text-sm sm:text-base text-[#6E3B39] leading-snug">
          {birthdayConfig.lock.subtitle}
        </p>

        {/* Passcode Input Form */}
        <form onSubmit={handleSubmit} className="mt-3.5 space-y-2.5 text-left max-w-sm mx-auto">
          <label htmlFor="diary-passcode" className="sr-only">
            Secret diary passcode
          </label>
          <div className="relative">
            <KeyRound
              className="w-4 h-4 text-[#9E121B]/70 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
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
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-[#FFF7F5] border-2 border-[#D99DA6] focus:outline-none focus:border-[#9E121B] focus:bg-white text-[#4E342E] placeholder:text-[#A98279] text-sm transition-colors"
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
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#5B210B] hover:bg-[#762B0E] border-2 border-[#2C0E03] text-white font-semibold text-sm tracking-wide shadow-[0_3px_0_#2C0E03] cursor-pointer transition-all"
          >
            <Heart className="w-4 h-4 fill-current" />
            <span>{birthdayConfig.lock.buttonText}</span>
          </motion.button>
        </form>

        {/* Inline Clue & Optional Hint */}
        <div className="mt-3.5 pt-2.5 border-t border-dashed border-[#E6B8C0] text-center">
          <p className="font-hand text-sm sm:text-base text-[#6E3B39]">
            {birthdayConfig.lock.clueLabel}
          </p>

          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            aria-expanded={showHint}
            className="mt-1 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[#9E121B] hover:text-[#6D0C12] font-semibold cursor-pointer transition-colors"
          >
            <Sparkles className="w-3 h-3" />
            <span>{showHint ? 'hide hint' : 'need a tiny hint?'}</span>
          </button>

          <AnimatePresence>
            {showHint && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 flex justify-center overflow-hidden"
              >
                <p className="inline-block max-w-xs px-3.5 py-1.5 rounded-2xl bg-[#FCECF0] border border-[#E5B8C4] font-hand text-base text-[#9E121B] leading-snug">
                  {birthdayConfig.lock.clueHint}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.section>
  );
};
