import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Camera, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { resizeImageToDataUrl } from '../utils/imageUtils';
import { CassetteVoicePlayer } from './CassetteVoicePlayer';
import {
  CoquetteBow,
  RoseIllustration,
  ScrapbookSticker,
  VintageStamp,
  WaxSeal,
} from './ScrapbookDecorations';

type SurpriseStage = 'envelope' | 'letter' | 'countdown' | 'memory' | 'final';

const SECRET_PHOTO_STORAGE_KEY = 'mahitha_secret_surprise_photo_v1';

const CELEBRATION_PIECES = Array.from({ length: 24 }, (_, idx) => {
  const angle = ((idx * 41) % 160) - 80;
  const dist = 80 + ((idx * 27) % 150);
  const rad = (angle * Math.PI) / 180;
  return {
    id: idx,
    x: Math.sin(rad) * dist * 1.35,
    y: -Math.cos(rad) * dist - 30,
    rotate: ((idx * 53) % 360) - 180,
    isHeart: idx % 2 === 0,
    color: ['#B6243B', '#FADADD', '#E87A96', '#D495C6', '#F4C77B'][idx % 5],
    delay: (idx % 6) * 0.03,
  };
});

interface SecretBirthdaySurpriseProps {
  onBackToBook: () => void;
}

export const SecretBirthdaySurprise: React.FC<SecretBirthdaySurpriseProps> = ({
  onBackToBook,
}) => {
  const [stage, setStage] = useState<SurpriseStage>('envelope');
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);

  const fullLetter = birthdayConfig.secretSurprise.letterText;
  const [typedCount, setTypedCount] = useState(0);

  const [countdownLeft, setCountdownLeft] = useState(5);

  const [photoSrc, setPhotoSrc] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(SECRET_PHOTO_STORAGE_KEY);
      if (saved) return saved;
    } catch {
      // Fallback to config default photo
    }
    return birthdayConfig.secretSurprise.favoritePhotoSrc;
  });
  const photoInputRef = useRef<HTMLInputElement | null>(null);

  const isTypingComplete = typedCount >= fullLetter.length;

  useEffect(() => {
    if (stage !== 'letter') return;
    if (typedCount >= fullLetter.length) return;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(fullLetter.length, prev + 1));
    }, 18);

    return () => window.clearTimeout(timer);
  }, [stage, typedCount, fullLetter.length]);

  useEffect(() => {
    if (stage !== 'countdown') return;

    if (countdownLeft <= 0) {
      setStage('memory');
      return;
    }

    const timer = window.setTimeout(() => {
      setCountdownLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [stage, countdownLeft]);

  const handleOpenEnvelope = () => {
    if (isEnvelopeOpening) return;
    setIsEnvelopeOpening(true);
    window.setTimeout(() => {
      setTypedCount(0);
      setStage('letter');
      setIsEnvelopeOpening(false);
    }, 600);
  };

  const handleStartCountdown = () => {
    setCountdownLeft(5);
    setStage('countdown');
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || !file.type.startsWith('image/')) return;
    const dataUrl = await resizeImageToDataUrl(file);
    setPhotoSrc(dataUrl);
    try {
      window.localStorage.setItem(SECRET_PHOTO_STORAGE_KEY, dataUrl);
    } catch {
      // Keep in-session photo even if storage is full
    }
  };

  const handleResetPhoto = () => {
    window.localStorage.removeItem(SECRET_PHOTO_STORAGE_KEY);
    setPhotoSrc(birthdayConfig.secretSurprise.favoritePhotoSrc);
  };

  const handleReplaySurprise = () => {
    setIsEnvelopeOpening(false);
    setTypedCount(0);
    setCountdownLeft(5);
    setStage('envelope');
  };

  const isCustomPhoto = photoSrc !== birthdayConfig.secretSurprise.favoritePhotoSrc;

  return (
    <section
      aria-label="Secret birthday surprise"
      className="relative z-10 h-[100dvh] w-full overflow-hidden flex flex-col justify-between py-2.5 sm:py-4 px-3 sm:px-6 max-w-4xl mx-auto"
    >
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        aria-label="Replace favourite surprise photo"
        className="hidden"
      />

      {/* Minimal Top Bar */}
      <div className="shrink-0 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBackToBook}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/85 hover:bg-[#FADADD] border border-[#EBC6D1] text-xs font-medium text-[#6C4941] cursor-pointer transition-colors shadow-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>back to scrapbook</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FDE8EE]/90 border border-[#EBB8C7] text-[10px] uppercase tracking-[0.2em] font-semibold text-[#92162B]">
          <Sparkles className="w-3 h-3" />
          <span>secret surprise</span>
        </span>
      </div>

      {/* Centered Single-Screen Surprise Stage */}
      <div className="flex-1 min-h-0 flex items-center justify-center w-full overflow-y-auto no-scrollbar py-1">
        <div className="relative w-full max-w-3xl rounded-[28px] border border-white/85 story-glass px-4 py-4 sm:px-8 sm:py-6 overflow-hidden my-auto">
          <AnimatePresence mode="wait">
            {/* STAGE 1: THE SECRET ENVELOPE */}
            {stage === 'envelope' && (
              <motion.div
                key="secret-envelope"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="text-center max-w-md mx-auto"
              >
                <div className="flex items-center justify-center mb-1.5">
                  <CoquetteBow className="w-14 h-9" color="pink" />
                </div>

                <h1 className="font-hand text-2xl sm:text-3xl text-[#B6243B] leading-tight">
                  {birthdayConfig.secretSurprise.envelopeTitle}
                </h1>
                <p className="mt-0.5 font-serif italic text-base sm:text-lg text-[#7A564D]">
                  {birthdayConfig.secretSurprise.envelopePrompt}
                </p>

                <div className="relative mt-4 flex justify-center">
                  <motion.button
                    type="button"
                    onClick={handleOpenEnvelope}
                    whileHover={{ y: -5, rotate: -0.6, scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    aria-label="Open secret birthday envelope"
                    className="group relative w-full max-w-sm h-[190px] sm:h-[210px] bg-[#F8D9E2] border-2 border-[#E3B2C0] rounded-2xl scrapbook-shadow-lg overflow-hidden cursor-pointer text-left"
                  >
                    <svg
                      viewBox="0 0 400 250"
                      preserveAspectRatio="none"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      aria-hidden="true"
                    >
                      <path d="M0 250 L200 112 L400 250 Z" fill="#FCE6EC" stroke="#DDA6B6" strokeWidth="1.5" />
                      <path d="M0 0 L175 125 L0 250 Z" fill="#F7D2DC" stroke="#DDA6B6" strokeWidth="1.2" />
                      <path d="M400 0 L225 125 L400 250 Z" fill="#F7D2DC" stroke="#DDA6B6" strokeWidth="1.2" />
                    </svg>

                    <motion.div
                      animate={
                        isEnvelopeOpening
                          ? { rotateX: 165, y: -12, opacity: 0.4 }
                          : { rotateX: 0, y: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.55, ease: 'easeOut' }}
                      style={{ transformOrigin: 'top center' }}
                      className="absolute inset-x-0 top-0 h-[56%] pointer-events-none z-10"
                    >
                      <svg viewBox="0 0 400 140" preserveAspectRatio="none" className="w-full h-full">
                        <path d="M0 0 L200 132 L400 0 Z" fill="#FBE4EA" stroke="#D99EB0" strokeWidth="1.8" />
                      </svg>
                    </motion.div>

                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 top-[44%] h-3.5 bg-[#E986A0]/45 border-y border-[#D96D8B]/40 pointer-events-none"
                    />

                    <div className="absolute top-2.5 right-3 z-20 rotate-4 scale-75 origin-top-right">
                      <VintageStamp text="SECRET" subtext="JAN 05 · 2027" color="cherry" />
                    </div>

                    <motion.div
                      animate={{ scale: [1, 1.07, 1] }}
                      transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-20"
                    >
                      <WaxSeal className="w-14 h-14 sm:w-16 sm:h-16 drop-shadow-md" label="♡" />
                    </motion.div>

                    <div className="absolute bottom-3 left-4 right-4 z-20 flex items-end justify-between">
                      <div>
                        <p className="font-hand text-xl sm:text-2xl text-[#5D3F38]">For: Dearest Madhu ♡</p>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#9A5969]">
                          tap envelope to open 💌
                        </p>
                      </div>
                      <ScrapbookSticker type="butterfly" className="w-8 h-8" />
                    </div>
                  </motion.button>

                  {isEnvelopeOpening && (
                    <div
                      className="pointer-events-none absolute inset-0 flex items-center justify-center z-30"
                      aria-hidden="true"
                    >
                      {CELEBRATION_PIECES.map((piece) => (
                        <motion.span
                          key={piece.id}
                          initial={{ x: 0, y: 0, scale: 0.4, opacity: 1, rotate: 0 }}
                          animate={{
                            x: piece.x,
                            y: piece.y,
                            scale: [0.8, 1.25, 0.9],
                            opacity: [1, 1, 0],
                            rotate: piece.rotate,
                          }}
                          transition={{ duration: 0.7, delay: piece.delay, ease: 'easeOut' }}
                          style={{ color: piece.color }}
                          className="absolute text-xl"
                        >
                          {piece.isHeart ? '♡' : '✦'}
                        </motion.span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* STAGE 2: THE HEARTFELT LETTER */}
            {stage === 'letter' && (
              <motion.div
                key="secret-letter"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.4 }}
                className="max-w-2xl mx-auto"
              >
                <div className="relative paper-lined border border-[#E8D5CB] rounded-2xl scrapbook-shadow px-5 py-4 sm:px-9 sm:py-6 max-h-[calc(100dvh-145px)] overflow-y-auto">
                  <div className="flex items-center justify-between mb-3 pl-5">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#9A7870]">
                      SECRET LETTER · JAN 05, 2027
                    </span>
                    <RoseIllustration className="w-8 h-8" />
                  </div>

                  <div
                    aria-live="polite"
                    className="pl-5 sm:pl-6 font-hand text-lg sm:text-[21px] leading-[1.42] text-[#4E342E] whitespace-pre-wrap"
                  >
                    {fullLetter.slice(0, typedCount)}
                    {!isTypingComplete && (
                      <span
                        aria-hidden="true"
                        className="inline-block w-0.5 h-5 bg-[#B6243B] ml-1 align-middle animate-pulse"
                      />
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-dashed border-[#E6CFC7] flex flex-wrap items-center justify-center gap-3 pl-5">
                    {!isTypingComplete ? (
                      <button
                        type="button"
                        onClick={() => setTypedCount(fullLetter.length)}
                        className="px-4 py-1.5 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] text-xs font-medium cursor-pointer transition-colors"
                      >
                        reveal full letter ✨
                      </button>
                    ) : (
                      <motion.button
                        type="button"
                        onClick={handleStartCountdown}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.04 }}
                        whileTap={{ scale: 0.97 }}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-sm font-medium shadow-[0_0_24px_rgba(182,36,59,0.4)] cursor-pointer transition-colors"
                      >
                        <span>{birthdayConfig.secretSurprise.oneLastThingLabel}</span>
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* STAGE 3: 5-SECOND MAGICAL COUNTDOWN */}
            {stage === 'countdown' && (
              <motion.div
                key="secret-countdown"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4 }}
                className="py-4 text-center relative"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="mx-auto w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-dashed border-[#E88CA2] flex items-center justify-center relative"
                >
                  <ScrapbookSticker
                    type="sparkle"
                    className="w-7 h-7 absolute -top-3.5 left-1/2 -translate-x-1/2"
                  />
                  <ScrapbookSticker
                    type="heart"
                    className="w-7 h-7 absolute -bottom-3.5 left-1/2 -translate-x-1/2"
                  />
                </motion.div>

                <div className="-mt-22 sm:-mt-24 mb-9 relative z-10">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={countdownLeft}
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 1.4, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="block font-editorial text-6xl font-bold text-[#B6243B]"
                      aria-live="assertive"
                    >
                      {countdownLeft}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <p className="font-hand text-2xl text-[#7A564D]">
                  closing your eyes for a magical surprise, sista... ✨
                </p>
              </motion.div>
            )}

            {/* STAGE 4: FAVOURITE MEMORY + VOICE MESSAGE (Side-by-Side 100dvh) */}
            {stage === 'memory' && (
              <motion.div
                key="secret-memory"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45 }}
                className="text-center"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center">
                  {/* Left: Polaroid Memory Frame */}
                  <div className="flex flex-col items-center">
                    <motion.div
                      initial={{ rotate: -2, scale: 0.94 }}
                      animate={{ rotate: -1, scale: 1 }}
                      className="relative bg-[#FFFDF8] border border-[#E7D3CA] rounded-lg p-2.5 pb-3.5 scrapbook-shadow max-w-[215px] sm:max-w-[240px] w-full"
                    >
                      <div className="aspect-square w-full overflow-hidden rounded-xs bg-[#FAF2E6]">
                        <img
                          src={photoSrc}
                          alt={birthdayConfig.secretSurprise.favoritePhotoCaption}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <p className="mt-2 font-hand text-lg sm:text-xl text-[#4E342E] leading-tight">
                        {birthdayConfig.secretSurprise.favoritePhotoCaption}
                      </p>
                    </motion.div>

                    <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => photoInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FADADD] hover:bg-[#F4C2CD] text-[#4E342E] text-xs font-medium cursor-pointer transition-colors"
                      >
                        <Camera className="w-3.5 h-3.5" />
                        <span>replace photo</span>
                      </button>
                      {isCustomPhoto && (
                        <button
                          type="button"
                          onClick={handleResetPhoto}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#FAF2E6] hover:bg-[#F3E6D3] text-[#7A564D] text-xs cursor-pointer transition-colors"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>reset photo</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right: Voice Message Player + Final CTA */}
                  <div className="flex flex-col items-center gap-3.5">
                    <CassetteVoicePlayer defaultSrc={birthdayConfig.secretSurprise.voiceSrc} />

                    <motion.button
                      type="button"
                      onClick={() => setStage('final')}
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-sm font-medium shadow-[0_10px_22px_-6px_rgba(182,36,59,0.5)] cursor-pointer transition-colors"
                    >
                      <span>open final surprise 🌷</span>
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* STAGE 5: FINAL SECRET REVEAL */}
            {stage === 'final' && (
              <motion.div
                key="secret-final"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="relative py-2 text-center overflow-hidden"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  {[
                    { left: '8%', delay: 0, icon: '🌸' },
                    { left: '22%', delay: 0.8, icon: '♡' },
                    { left: '78%', delay: 0.4, icon: '🌷' },
                    { left: '90%', delay: 1.2, icon: '✦' },
                  ].map((item, idx) => (
                    <motion.span
                      key={idx}
                      animate={{ y: [14, -18, 14], opacity: [0.45, 0.95, 0.45] }}
                      transition={{
                        duration: 4.5 + idx * 0.6,
                        delay: item.delay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                      style={{ left: item.left, top: `${18 + idx * 18}%` }}
                      className="absolute text-xl text-[#E86684]"
                    >
                      {item.icon}
                    </motion.span>
                  ))}
                </div>

                <div className="relative z-10 max-w-md mx-auto">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <CoquetteBow className="w-14 h-9" color="cherry" />
                    <RoseIllustration className="w-8 h-8" />
                  </div>

                  <div className="relative inline-block bg-[#FCECF0] border border-[#EBB8C7] rounded-2xl p-2 scrapbook-shadow rotate-1 mb-3">
                    <div className="w-36 h-36 sm:w-44 sm:h-44 overflow-hidden rounded-xl border border-white">
                      <img
                        src={photoSrc}
                        alt="Mahitha keepsake frame"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="absolute -bottom-2.5 -left-2.5">
                      <ScrapbookSticker type="heart" className="w-7 h-7" />
                    </div>
                    <div className="absolute -bottom-2.5 -right-2.5">
                      <ScrapbookSticker type="sparkle" className="w-7 h-7" />
                    </div>
                  </div>

                  <h2 className="font-editorial italic font-bold text-2xl sm:text-3xl text-[#B6243B] leading-snug">
                    {birthdayConfig.secretSurprise.finalMessage}
                  </h2>

                  <div className="mt-4 flex justify-center">
                    <button
                      type="button"
                      onClick={handleReplaySurprise}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-sm font-medium shadow-md cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>{birthdayConfig.secretSurprise.replayButtonText}</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div aria-hidden="true" className="shrink-0 h-1" />
    </section>
  );
};
