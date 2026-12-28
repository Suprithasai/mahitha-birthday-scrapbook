import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';

interface CountdownState {
  mode: 'counting' | 'birthday-today' | 'celebrated';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function getCountdownState(isoDate: string, now: Date): CountdownState {
  const [y, m, d] = isoDate.split('-').map(Number);
  const year = y || 2027;
  const monthIndex = (m || 1) - 1;
  const day = d || 5;

  const isBirthdayToday =
    now.getFullYear() === year &&
    now.getMonth() === monthIndex &&
    now.getDate() === day;

  if (isBirthdayToday) {
    return { mode: 'birthday-today', days: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const target = new Date(year, monthIndex, day, 0, 0, 0, 0);
  const diffMs = target.getTime() - now.getTime();

  if (diffMs > 0) {
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return { mode: 'counting', days, hours, minutes, seconds };
  }

  return { mode: 'celebrated', days: 0, hours: 0, minutes: 0, seconds: 0 };
}

interface HeroBirthdayProps {
  inBook?: boolean;
  onNavigatePage?: (pageIndex: number) => void;
}

export const HeroBirthday: React.FC<HeroBirthdayProps> = ({ onNavigatePage }) => {
  const [ghostSpin, setGhostSpin] = useState(0);
  const [bearSpin, setBearSpin] = useState(0);
  const [countdown, setCountdown] = useState<CountdownState>(() =>
    getCountdownState(birthdayConfig.person.birthdayISO, new Date())
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCountdown(getCountdownState(birthdayConfig.person.birthdayISO, new Date()));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const countdownUnits = [
    { label: 'days', value: countdown.days },
    { label: 'hrs', value: countdown.hours },
    { label: 'mins', value: countdown.minutes },
    { label: 'secs', value: countdown.seconds },
  ];

  return (
    <section
      id="top"
      className="relative w-full max-w-[440px] sm:max-w-[780px] lg:max-w-[920px] mx-auto px-1 sm:px-3 flex flex-col justify-between gap-2 sm:gap-3 select-none"
    >
      {/* TOP COLLAGE ROW: Sister Definition + Kiss Mark + Cute Ghosts + Fingerprint Heart + Best Sister Ever */}
      <div className="relative flex items-start justify-between gap-2">
        <motion.img
          src="/stickers/sister-definition.webp"
          alt="Sister dictionary definition sticker"
          initial={{ opacity: 0, y: -8, rotate: -2 }}
          animate={{ opacity: 1, y: 0, rotate: -1.5 }}
          transition={{ duration: 0.45 }}
          className="w-[142px] sm:w-[180px] lg:w-[210px] h-auto shrink-0 drop-shadow-[0_8px_16px_rgba(78,52,46,0.14)]"
        />

        <motion.img
          src="/stickers/kiss-mark.webp"
          alt="Crimson lipstick kiss sticker"
          initial={{ opacity: 0, scale: 0.9, rotate: 12 }}
          animate={{ opacity: 1, scale: 1, rotate: 10 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="w-[50px] sm:w-[70px] lg:w-[82px] h-auto mt-1 sm:mt-2 shrink-0 drop-shadow-[0_4px_10px_rgba(146,22,43,0.18)]"
        />

        <div className="relative flex flex-col items-end shrink-0">
          <motion.button
            type="button"
            onClick={() => setGhostSpin((c) => c + 1)}
            aria-label="Dance with cute ghost buddies"
            initial={{ opacity: 0, y: -6, rotate: 3 }}
            animate={
              ghostSpin > 0
                ? { opacity: 1, y: [0, -14, 0, -6, 0], rotate: [3, -6, 8, 3], scale: [1, 1.09, 1] }
                : { opacity: 1, y: 0, rotate: 3, scale: 1 }
            }
            whileHover={{ scale: 1.08, rotate: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="w-[94px] sm:w-[130px] lg:w-[152px] cursor-pointer focus:outline-none bg-transparent border-0 p-0"
          >
            <img
              src="/stickers/cute-ghosts.webp"
              alt="Cute smiling pink-outline ghost buddies sticker"
              className="w-full h-auto drop-shadow-[0_6px_14px_rgba(78,52,46,0.14)]"
            />
          </motion.button>

          <div className="flex items-center gap-1.5 -mt-1 sm:-mt-2 pr-1">
            <motion.img
              src="/stickers/fingerprint-heart.webp"
              alt="Blush fingerprint heart sticker"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="w-[52px] sm:w-[72px] lg:w-[84px] h-auto -rotate-6"
            />
            <motion.img
              src="/stickers/best-sister-ever.webp"
              alt="Best Sister Ever retro sticker"
              initial={{ opacity: 0, scale: 0.9, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 3 }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="w-[74px] sm:w-[100px] lg:w-[116px] h-auto drop-shadow-[0_6px_12px_rgba(78,52,46,0.16)]"
            />
          </div>
        </div>
      </div>

      {/* CENTER HERO STAGE (Replaces blank white Polaroid frame cleanly on gingham, flanked by Favorite person & Watercolor hearts) */}
      <div className="grid grid-cols-12 items-center gap-1.5 sm:gap-4">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="col-span-9 text-center md:text-left rounded-3xl bg-white/55 backdrop-blur-[4px] px-3.5 py-3 sm:px-6 sm:py-4 shadow-[0_12px_32px_-14px_rgba(146,22,43,0.18)]"
        >
          <p className="font-hand text-base sm:text-xl text-[#8F4D63] leading-tight">
            {birthdayConfig.hero.dedicationBadge}
          </p>

          <h1 className="font-editorial font-bold tracking-tight text-[#4E342E] leading-[0.98] text-[26px] sm:text-4xl lg:text-5xl mt-0.5">
            <span className="block">{birthdayConfig.hero.titleLine1}</span>
            <span className="block mt-0.5 italic text-[#B6243B]">
              {birthdayConfig.hero.titleLine2}
            </span>
          </h1>

          <p className="mt-1.5 font-serif italic text-sm sm:text-lg text-[#5D413A] leading-snug">
            {birthdayConfig.hero.subtitle}
          </p>

          {/* Compact Live Countdown Strip */}
          <div
            aria-label="Live countdown to Mahitha's birthday"
            className="mt-2.5 sm:mt-3 inline-block"
          >
            {countdown.mode === 'counting' ? (
              <div className="flex items-center justify-center md:justify-start gap-1.5 sm:gap-2">
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="min-w-[44px] sm:min-w-[54px] rounded-xl bg-white/90 border border-[#F1CAD4] px-1.5 py-1 text-center shadow-xs"
                  >
                    <span className="block font-editorial text-base sm:text-xl font-bold text-[#B6243B] tabular-nums leading-tight">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="block text-[8px] sm:text-[9px] uppercase tracking-[0.12em] text-[#7A564D]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-hand text-lg sm:text-xl text-[#B6243B]">
                {countdown.mode === 'birthday-today'
                  ? 'it’s officially january 5 — happy birthday, mahitha!! ✨🎀'
                  : 'celebrating our sweetest girl · forever jan 5 magic ♡'}
              </p>
            )}
          </div>

          <div className="mt-2.5 sm:mt-3 flex justify-center md:justify-start">
            {onNavigatePage ? (
              <button
                type="button"
                onClick={() => onNavigatePage(1)}
                className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-1.5 sm:py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs sm:text-sm font-medium shadow-[0_8px_18px_-6px_rgba(182,36,59,0.5)] cursor-pointer transition-colors"
              >
                <span>turn to next surprise</span>
                <span aria-hidden="true">♡</span>
              </button>
            ) : (
              <a
                href="#memories"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs sm:text-sm font-medium transition-colors"
              >
                <span>explore our scrapbook</span>
                <span aria-hidden="true">♡</span>
              </a>
            )}
          </div>
        </motion.div>

        {/* Right Edge Collage Pair: Favorite Person Strip + Watercolor Hearts */}
        <div className="col-span-3 flex flex-col items-center justify-center gap-1.5 sm:gap-2">
          <motion.img
            src="/stickers/favorite-person.webp"
            alt="Favorite person kraft paper sticker"
            initial={{ opacity: 0, x: 10, rotate: -2 }}
            animate={{ opacity: 1, x: 0, rotate: -2 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="w-[78px] sm:w-[104px] lg:w-[120px] h-auto drop-shadow-[0_6px_14px_rgba(78,52,46,0.16)]"
          />
          <motion.img
            src="/stickers/watercolor-hearts.webp"
            alt="Pastel pink watercolor hearts sticker"
            initial={{ opacity: 0, scale: 0.9, rotate: 6 }}
            animate={{ opacity: 1, scale: 1, rotate: 6 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="w-[72px] sm:w-[98px] lg:w-[114px] h-auto drop-shadow-[0_6px_12px_rgba(78,52,46,0.14)]"
          />
        </div>
      </div>

      {/* BOTTOM COLLAGE ROW: My Girl Heart + Handwritten Note + Cute Bear Hugging Heart */}
      <div className="flex items-end justify-between gap-2 pt-0.5">
        <motion.img
          src="/stickers/my-girl-heart.webp"
          alt="My girl torn kraft heart sticker"
          initial={{ opacity: 0, y: 8, rotate: -7 }}
          animate={{ opacity: 1, y: 0, rotate: -6 }}
          transition={{ duration: 0.45, delay: 0.24 }}
          className="w-[82px] sm:w-[110px] lg:w-[128px] h-auto drop-shadow-[0_6px_14px_rgba(78,52,46,0.18)]"
        />

        <motion.img
          src="/stickers/favorite-earth-note.webp"
          alt="She thinks she's just my Sister note sticker"
          initial={{ opacity: 0, y: 8, rotate: -6 }}
          animate={{ opacity: 1, y: 0, rotate: -6 }}
          transition={{ duration: 0.45, delay: 0.26 }}
          className="w-[96px] sm:w-[122px] lg:w-[140px] h-auto drop-shadow-[0_8px_16px_rgba(78,52,46,0.14)]"
        />

        <motion.button
          type="button"
          onClick={() => setBearSpin((c) => c + 1)}
          aria-label="Bounce with cute bear"
          initial={{ opacity: 0, y: 8, rotate: 3 }}
          animate={
            bearSpin > 0
              ? { opacity: 1, y: [0, -16, 0], rotate: [3, 363], scale: [1, 1.1, 1] }
              : { opacity: 1, y: 0, rotate: 3, scale: 1 }
          }
          whileHover={{ scale: 1.08, rotate: -2 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="w-[78px] sm:w-[104px] lg:w-[120px] cursor-pointer focus:outline-none bg-transparent border-0 p-0"
        >
          <img
            src="/stickers/bear-heart.webp"
            alt="Cute white bear hugging pink heart sticker"
            className="w-full h-auto drop-shadow-[0_6px_14px_rgba(78,52,46,0.15)]"
          />
        </motion.button>
      </div>
    </section>
  );
};
