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
  WashiTape,
  WaxSeal,
} from './ScrapbookDecorations';
import { ShinchanCharacter } from './shinchan/ShinchanCharacter';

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

  // Typewriter effect during the heartfelt letter stage
  useEffect(() => {
    if (stage !== 'letter') return;
    if (typedCount >= fullLetter.length) return;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => Math.min(fullLetter.length, prev + 1));
    }, 18);

    return () => window.clearTimeout(timer);
  }, [stage, typedCount, fullLetter.length]);

  // 5-second magical countdown before revealing favourite memory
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCustomPhoto = photoSrc !== birthdayConfig.secretSurprise.favoritePhotoSrc;

  return (
    <section
      aria-label="Secret birthday surprise"
      className="relative z-10 min-h-[100dvh] flex flex-col justify-center py-4 sm:py-6 px-3 sm:px-6 max-w-3xl mx-auto"
    >
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        onChange={handlePhotoUpload}
        aria-label="Replace favourite surprise photo"
        className="hidden"
      />

      {/* Top Return Pill */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToBook}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFDF8]/92 hover:bg-[#FADADD] border border-[#EBC6D1] text-xs sm:text-sm font-medium text-[#6C4941] cursor-pointer transition-colors scrapbook-shadow"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>back to scrapbook</span>
        </button>

        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FDE8EE]/92 border border-[#EBB8C7] text-[11px] uppercase tracking-[0.2em] font-semibold text-[#92162B]">
          <Sparkles className="w-3 h-3" />
          <span>secret surprise</span>
        </span>
      </div>

      {/* Frosted Translucent Surprise Card so Animated Wonderland Background Shines Through */}
      <div className="relative bg-[#FFFDF8]/82 backdrop-blur-md border-2 border-[#EBC6D1] rounded-[28px] scrapbook-shadow-lg px-4 py-6 sm:px-8 sm:py-7 overflow-hidden">
        <WashiTape styleVariant="gingham-pink" className="absolute -top-3 left-8 -rotate-6" />
        <WashiTape styleVariant="cream-lace" className="absolute -top-3 right-8 rotate-6" />

        <AnimatePresence mode="wait">
          {/* STAGE 1: THE SECRET ENVELOPE */}
          {stage === 'envelope' && (
            <motion.div
              key="secret-envelope"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.32 }}
              className="text-center max-w-lg mx-auto py-1"
            >
              <div className="flex items-center justify-center gap-3 mb-2">
                <ShinchanCharacter pose="heart" animateMode="float" className="w-16 h-20" />
                <CoquetteBow className="w-16 h-11" color="pink" />
              </div>

              <h1 className="font-hand text-3xl text-[#B6243B] leading-snug">
                {birthdayConfig.secretSurprise.envelopeTitle}
              </h1>
              <p className="mt-1 font-serif italic text-lg sm:text-xl text-[#7A564D]">
                {birthdayConfig.secretSurprise.envelopePrompt}
              </p>

              {/* Clickable Vintage Pink Envelope */}
              <div className="relative mt-5 flex justify-center">
                <motion.button
                  type="button"
                  onClick={handleOpenEnvelope}
                  whileHover={{ y: -6, rotate: -0.8, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label="Open secret birthday envelope"
                  className="group relative w-full max-w-md min-h-[200px] sm:min-h-[220px] aspect-[16/10] bg-[#F8D9E2] border-2 border-[#E3B2C0] rounded-2xl scrapbook-shadow-lg overflow-hidden cursor-pointer text-left"
                >
                  {/* Diagonal Envelope Fold SVG */}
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
                  </svg>

                  {/* Animated Opening Top Flap */}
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
                      <path
                        d="M0 0 L200 132 L400 0 Z"
                        fill="#FBE4EA"
                        stroke="#D99EB0"
                        strokeWidth="1.8"
                      />
                    </svg>
                  </motion.div>

                  {/* Satin Ribbon Strip Across Envelope */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-[44%] h-4 bg-[#E986A0]/45 border-y border-[#D96D8B]/40 pointer-events-none"
                  />

                  {/* Stickers & Postage Stamp */}
                  <div className="absolute top-3 left-3 z-20 -rotate-12">
                    <ScrapbookSticker type="heart" className="w-9 h-9" />
                  </div>
                  <div className="absolute top-3 right-3 z-20 rotate-6">
                    <VintageStamp text="SECRET" subtext="JAN 05 · 2027" color="cherry" />
                  </div>

                  {/* Center Wax Seal */}
                  <motion.div
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 z-20"
                  >
                    <WaxSeal className="w-16 h-16 sm:w-20 sm:h-20 drop-shadow-md" label="♡" />
                  </motion.div>

                  {/* Handwritten Bottom Note */}
                  <div className="absolute bottom-3.5 left-4 right-4 z-20 flex items-end justify-between">
                    <div>
                      <p className="font-hand text-2xl text-[#5D3F38]">For: Dearest Madhu ♡</p>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#9A5969]">
                        tap envelope to open 💌
                      </p>
                    </div>
                    <ScrapbookSticker type="butterfly" className="w-9 h-9" />
                  </div>
                </motion.button>

                {/* Hearts & Delicate Confetti Burst on Open */}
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
                        transition={{ duration: 0.72, delay: piece.delay, ease: 'easeOut' }}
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

          {/* STAGE 2: THE HEARTFELT LETTER (TYPEWRITER) */}
          {stage === 'letter' && (
            <motion.div
              key="secret-letter"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl mx-auto"
            >
              <div className="relative paper-lined border border-[#E8D5CB] rounded-2xl scrapbook-shadow px-6 py-8 sm:px-11 sm:py-10">
                <div className="flex items-center justify-between mb-5 pl-5">
                  <span className="text-xs tracking-[0.2em] uppercase text-[#9A7870]">
                    SECRET LETTER · JAN 05, 2027
                  </span>
                  <RoseIllustration className="w-10 h-10" />
                </div>

                <div
                  aria-live="polite"
                  className="pl-5 sm:pl-6 font-hand text-2xl sm:text-[26px] leading-[1.52] text-[#4E342E] whitespace-pre-wrap"
                >
                  {fullLetter.slice(0, typedCount)}
                  {!isTypingComplete && (
                    <span
                      aria-hidden="true"
                      className="inline-block w-0.5 h-6 bg-[#B6243B] ml-1 align-middle animate-pulse"
                    />
                  )}
                </div>

                <div className="mt-8 pt-5 border-t border-dashed border-[#E6CFC7] flex flex-wrap items-center justify-between gap-4 pl-5">
                  {!isTypingComplete ? (
                    <button
                      type="button"
                      onClick={() => setTypedCount(fullLetter.length)}
                      className="px-4 py-2 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] text-xs font-medium cursor-pointer transition-colors"
                    >
                      reveal full letter ✨
                    </button>
                  ) : (
                    <motion.button
                      type="button"
                      onClick={handleStartCountdown}
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                      className="mx-auto inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-sm sm:text-base font-medium shadow-[0_0_24px_rgba(182,36,59,0.45)] cursor-pointer transition-colors"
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
              transition={{ duration: 0.45 }}
              className="py-6 sm:py-8 text-center relative"
            >
              <div className="mb-3 flex justify-center">
                <ShinchanCharacter pose="excited" animateMode="bounce" className="w-20 h-24" />
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                className="mx-auto w-32 h-32 sm:w-36 sm:h-36 rounded-full border-2 border-dashed border-[#E88CA2] flex items-center justify-center relative"
              >
                <ScrapbookSticker
                  type="sparkle"
                  className="w-8 h-8 absolute -top-4 left-1/2 -translate-x-1/2"
                />
                <ScrapbookSticker
                  type="heart"
                  className="w-8 h-8 absolute -bottom-4 left-1/2 -translate-x-1/2"
                />
              </motion.div>

              <div className="-mt-24 sm:-mt-28 mb-12 relative z-10">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={countdownLeft}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 1.4, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="block font-editorial text-6xl sm:text-7xl font-bold text-[#B6243B]"
                    aria-live="assertive"
                  >
                    {countdownLeft}
                  </motion.span>
                </AnimatePresence>
              </div>

              <p className="font-hand text-3xl text-[#7A564D]">
                closing your eyes for a magical surprise, sista... ✨
              </p>
            </motion.div>
          )}

          {/* STAGE 4: FAVOURITE MEMORY REVEAL + VOICE MESSAGE */}
          {stage === 'memory' && (
            <motion.div
              key="secret-memory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5 }}
              className="space-y-9 text-center"
            >
              {/* Polaroid Memory Frame */}
              <div className="max-w-sm mx-auto">
                <motion.div
                  initial={{ rotate: -3, scale: 0.92 }}
                  animate={{ rotate: -1.2, scale: 1 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  className="relative bg-[#FFFDF8] border border-[#E7D3CA] rounded-lg p-3.5 pb-6 scrapbook-shadow-lg"
                >
                  <WashiTape
                    styleVariant="cherry-dots"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-24"
                  />
                  <div className="absolute -bottom-3 -right-3">
                    <ScrapbookSticker type="daisy" className="w-10 h-10" />
                  </div>

                  <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xs bg-[#FAF2E6]">
                    <img
                      src={photoSrc}
                      alt={birthdayConfig.secretSurprise.favoritePhotoCaption}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <p className="mt-4 font-hand text-2xl sm:text-[26px] text-[#4E342E] leading-snug px-2">
                    {birthdayConfig.secretSurprise.favoritePhotoCaption}
                  </p>
                </motion.div>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => photoInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FADADD] hover:bg-[#F4C2CD] text-[#4E342E] text-xs font-medium cursor-pointer transition-colors"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>replace photo</span>
                  </button>
                  {isCustomPhoto && (
                    <button
                      type="button"
                      onClick={handleResetPhoto}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF2E6] hover:bg-[#F3E6D3] text-[#7A564D] text-xs cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3 h-3" />
                      <span>reset photo</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Vintage Cassette Voice Message Player */}
              <CassetteVoicePlayer defaultSrc={birthdayConfig.secretSurprise.voiceSrc} />

              {/* Continue to Final Secret Reveal */}
              <div>
                <motion.button
                  type="button"
                  onClick={() => setStage('final')}
                  whileHover={{ scale: 1.03, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-sm sm:text-base font-medium shadow-[0_10px_22px_-6px_rgba(182,36,59,0.5)] cursor-pointer transition-colors"
                >
                  <span>open final surprise 🌷</span>
                </motion.button>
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
              transition={{ duration: 0.55 }}
              className="relative py-4 text-center overflow-hidden"
            >
              {/* Floating Flowers, Hearts & Soft Sparkles */}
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
                    animate={{ y: [20, -28, 20], opacity: [0.45, 0.95, 0.45] }}
                    transition={{
                      duration: 4.5 + idx * 0.6,
                      delay: item.delay,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    style={{ left: item.left, top: `${18 + idx * 18}%` }}
                    className="absolute text-2xl text-[#E86684]"
                  >
                    {item.icon}
                  </motion.span>
                ))}
              </div>

              <div className="relative z-10 max-w-lg mx-auto">
                <div className="flex items-center justify-center gap-3 mb-3">
                  <ShinchanCharacter pose="kisses" animateMode="wave" className="w-16 h-20" />
                  <CoquetteBow className="w-16 h-11" color="cherry" />
                  <RoseIllustration className="w-9 h-9" />
                </div>

                {/* Scrapbook-Style Photo Frame */}
                <div className="relative inline-block bg-[#FCECF0] border-2 border-[#EBB8C7] rounded-2xl p-2.5 pb-3 scrapbook-shadow-lg rotate-1 mb-4">
                  <WashiTape
                    styleVariant="lavender-stripe"
                    className="absolute -top-3 left-6 -rotate-6"
                  />
                  <WashiTape
                    styleVariant="peach-check"
                    className="absolute -top-3 right-6 rotate-6"
                  />
                  <div className="w-44 h-44 sm:w-52 sm:h-52 overflow-hidden rounded-xl border border-[#FFFDF8]">
                    <img
                      src={photoSrc}
                      alt="Mahitha keepsake frame"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-3 -left-3">
                    <ScrapbookSticker type="heart" className="w-9 h-9" />
                  </div>
                  <div className="absolute -bottom-3 -right-3">
                    <ScrapbookSticker type="sparkle" className="w-9 h-9" />
                  </div>
                </div>

                <h2 className="font-editorial italic font-bold text-3xl sm:text-4xl text-[#B6243B] leading-snug">
                  {birthdayConfig.secretSurprise.finalMessage}
                </h2>

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReplaySurprise}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-sm sm:text-base font-medium shadow-md cursor-pointer transition-colors"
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
    </section>
  );
};
