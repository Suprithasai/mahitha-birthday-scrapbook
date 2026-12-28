import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  CoquetteBow,
  RoseIllustration,
  ScrapbookSticker,
  VintageStamp,
} from './ScrapbookDecorations';

interface CountdownState {
  mode: 'counting' | 'birthday-today' | 'celebrated';
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  mastheadLabel: string;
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
    return {
      mode: 'birthday-today',
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      mastheadLabel: 'happy birthday today, mahitha!! 🎉',
    };
  }

  const target = new Date(year, monthIndex, day, 0, 0, 0, 0);
  const diffMs = target.getTime() - now.getTime();

  if (diffMs > 0) {
    const totalSeconds = Math.floor(diffMs / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const targetMid = new Date(year, monthIndex, day);
    const calDays = Math.round(
      (targetMid.getTime() - todayMid.getTime()) / (1000 * 60 * 60 * 24)
    );

    const mastheadLabel =
      calDays === 1
        ? 'tomorrow is your day, sista!! ♡'
        : `${calDays} days until Jan 5, 2027 ♡`;

    return {
      mode: 'counting',
      days,
      hours,
      minutes,
      seconds,
      mastheadLabel,
    };
  }

  return {
    mode: 'celebrated',
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    mastheadLabel: 'celebrating our favorite girl · Jan 5, 2027 ♡',
  };
}

interface HeroBirthdayProps {
  inBook?: boolean;
  onNavigatePage?: (pageIndex: number) => void;
}

export const HeroBirthday: React.FC<HeroBirthdayProps> = ({
  onNavigatePage,
}) => {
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
      className="relative w-full max-w-4xl mx-auto rounded-[28px] border border-white/85 story-glass px-4 py-4 sm:px-8 sm:py-6"
    >
      {/* Subtle Top Tag & Countdown Summary */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 sm:mb-4 border-b border-dashed border-[#E7C6D1]/75 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-[#8A655D]">
        <span>{birthdayConfig.person.birthdayDisplay}</span>
        <span className="font-hand text-base sm:text-lg normal-case tracking-normal text-[#B6243B]">
          ♡ {countdown.mastheadLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center">
        {/* Left Editorial Typography */}
        <div className="lg:col-span-7 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start mb-1.5">
            <CoquetteBow className="w-13 h-9 sm:w-15 sm:h-10" color="pink" />
          </div>

          <p className="font-hand text-lg sm:text-2xl text-[#8F659B]">
            {birthdayConfig.hero.dedicationBadge}
          </p>

          <h1 className="font-editorial font-bold tracking-tight text-[#4E342E] leading-[0.98] text-3xl sm:text-5xl">
            <span className="block">{birthdayConfig.hero.titleLine1}</span>
            <span className="block mt-0.5 italic text-[#B6243B]">
              {birthdayConfig.hero.titleLine2}
            </span>
          </h1>

          <p className="mt-2 font-serif italic text-base sm:text-xl text-[#6A4A43] max-w-lg mx-auto lg:mx-0 leading-snug">
            {birthdayConfig.hero.subtitle}
          </p>

          {/* Compact Live Countdown Strip */}
          <div
            aria-label="Live countdown to Mahitha's birthday"
            className="mt-3 sm:mt-4 inline-block bg-white/70 border border-[#EEC6D0] rounded-2xl px-3 py-2 shadow-xs"
          >
            {countdown.mode === 'counting' ? (
              <div className="flex items-center justify-center lg:justify-start gap-1.5 sm:gap-2.5">
                {countdownUnits.map((unit) => (
                  <div
                    key={unit.label}
                    className="min-w-[46px] sm:min-w-[56px] rounded-xl bg-[#FFFDF8] border border-[#F1D5DE] px-2 py-1 text-center"
                  >
                    <span className="block font-editorial text-lg sm:text-2xl font-bold text-[#B6243B] tabular-nums leading-tight">
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span className="block text-[9px] uppercase tracking-[0.14em] text-[#7A564D]">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="font-hand text-xl text-[#B6243B] px-2">
                {countdown.mode === 'birthday-today'
                  ? 'it’s officially january 5 — happy birthday, mahitha!! ✨🎀'
                  : 'celebrating our sweetest girl · forever jan 5 magic ♡'}
              </p>
            )}
          </div>

          <div className="mt-3 sm:mt-4 flex justify-center lg:justify-start">
            {onNavigatePage ? (
              <button
                type="button"
                onClick={() => onNavigatePage(1)}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs sm:text-sm font-medium shadow-[0_8px_18px_-6px_rgba(182,36,59,0.5)] cursor-pointer transition-colors"
              >
                <span>turn to next surprise</span>
                <span aria-hidden="true">♡</span>
              </button>
            ) : (
              <a
                href="#memories"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FADADD] hover:bg-[#F5C5CE] text-[#4E342E] text-sm font-medium transition-colors"
              >
                <span>explore our scrapbook</span>
                <span aria-hidden="true">♡</span>
              </a>
            )}
          </div>
        </div>

        {/* Right Save-The-Date Mini Calendar Card */}
        <div className="lg:col-span-5 flex flex-col items-center">
          {/* Compact Mobile Date Banner (keeps Hero strictly 100dvh zero-scroll on small phones) */}
          <div className="sm:hidden w-full max-w-[300px] bg-[#FCECF0]/90 border border-[#ECC6D0] rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-xs">
            <div className="text-left">
              <p className="text-[9px] tracking-[0.2em] uppercase text-[#9E5263] font-semibold">
                Save The Date
              </p>
              <p className="font-editorial text-lg font-bold text-[#4E342E] leading-tight">
                January 2027
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center justify-center font-bold text-sm text-[#FFFDF8] bg-[#B6243B] rounded-full w-8 h-8 shadow-xs">
                5
              </span>
              <RoseIllustration className="w-6 h-6 shrink-0" />
            </div>
          </div>

          <div className="hidden sm:block relative w-full max-w-[275px]">
            <motion.div
              whileHover={{ rotate: 0, y: -3 }}
              className="relative bg-[#FCECF0]/90 border border-[#ECC6D0] rounded-2xl p-3.5 sm:p-4 scrapbook-shadow rotate-1 transition-transform"
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="text-[9px] tracking-[0.22em] uppercase text-[#9E5263] font-semibold">
                    Save The Date
                  </p>
                  <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#4E342E]">
                    January 2027
                  </h2>
                </div>
                <VintageStamp text="BDAY" subtext="JAN 05" color="cherry" className="scale-90" />
              </div>

              {/* Compact January 2027 Grid */}
              <div className="grid grid-cols-7 gap-0.5 text-center text-[10px] sm:text-xs text-[#7A564D] bg-white/85 rounded-xl p-2 border border-[#F2D8DF]">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                  <span key={i} className="font-semibold text-[9px] text-[#A97B85] pb-0.5">
                    {d}
                  </span>
                ))}
                {[0, 1, 2, 3, 4].map((empty) => (
                  <span key={`e-${empty}`} />
                ))}
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) =>
                  day === 5 ? (
                    <span
                      key={day}
                      className="inline-flex items-center justify-center font-bold text-[#FFFDF8] bg-[#B6243B] rounded-full w-5 h-5 mx-auto"
                      title="Mahitha's Birthday!"
                    >
                      5
                    </span>
                  ) : (
                    <span key={day} className="py-0.5 leading-none">
                      {day}
                    </span>
                  )
                )}
              </div>

              <div className="mt-2.5 flex items-center justify-center gap-2">
                <RoseIllustration className="w-6 h-6 shrink-0" />
                <p className="font-hand text-base sm:text-lg text-[#B6243B] leading-tight">
                  sista&apos;s favorite day of the year 🎀
                </p>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [-2, 3, -2], rotate: [8, 14, 8] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:block absolute -top-4 -right-3"
            >
              <ScrapbookSticker type="butterfly" className="w-9 h-9" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
