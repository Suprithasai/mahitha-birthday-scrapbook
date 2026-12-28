import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  CoquetteBow,
  RoseIllustration,
  ScrapbookSticker,
  VintageStamp,
  WashiTape,
} from './ScrapbookDecorations';
import { ShinchanCharacter } from './shinchan/ShinchanCharacter';

const CHAPTER_LINKS = [
  { href: '#memories', label: 'polaroids' },
  { href: '#letter', label: 'my letter' },
  { href: '#reminders', label: 'little notes' },
  { href: '#open-when', label: 'open when' },
  { href: '#cake', label: 'birthday cake' },
];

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
  inBook = false,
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
      className={`relative ${inBook ? 'py-2 sm:py-4 px-1 sm:px-2' : 'pt-8 pb-16 sm:pt-12 sm:pb-24 px-4 sm:px-6'
        } overflow-hidden`}
    >
      {/* Top Magazine Navigation Ribbon (shown when rendered standalone) */}
      {!inBook && (
        <nav
          aria-label="Scrapbook chapters"
          className="max-w-5xl mx-auto mb-10 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {CHAPTER_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 rounded-full bg-[#FFFDF8]/90 border border-[#EEC6D0] text-xs sm:text-sm font-medium text-[#6C4941] hover:bg-[#FADADD] hover:text-[#92162B] hover:border-[#E49FB0] transition-colors scrapbook-shadow"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}

      {/* Main Editorial Poster Layout */}
      <div className="max-w-5xl mx-auto relative">
        {/* Outer Vintage Poster Sheet */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className={`relative bg-[#FFFDF8] ${inBook
            ? 'px-2 py-4 sm:px-6 sm:py-6'
            : 'border border-[#E8D5CB] rounded-[30px] scrapbook-shadow-lg px-5 py-10 sm:px-12 sm:py-14'
            }`}
        >
          {/* Washi tape corners */}
          <WashiTape
            styleVariant="cream-lace"
            className="absolute -top-3 left-8 sm:left-14 -rotate-6"
          />
          <WashiTape
            styleVariant="cherry-dots"
            className="absolute -top-3 right-8 sm:right-14 rotate-6"
          />

          {/* Top Editorial Magazine Masthead */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dashed border-[#E6CFC7] pb-2.5 mb-4 text-xs tracking-[0.2em] uppercase text-[#8A655D]">
            <span>{birthdayConfig.hero.issueTag}</span>
            <span className="font-hand text-base normal-case tracking-normal text-[#B6243B]">
              ♡ {countdown.mastheadLabel}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-center">
            {/* Left / Center Editorial Typography Poster */}
            <div className="lg:col-span-7 text-center lg:text-left relative">
              {/* Cute Top Bow + Happy Shinchan Holding Birthday Cake */}
              <div className="flex items-center justify-center lg:justify-start gap-2 mb-1.5">
                <motion.div
                  animate={{ rotate: [-3, 3, -3] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-block"
                >
                  <CoquetteBow className="w-16 h-11" color="pink" />
                </motion.div>
                <ShinchanCharacter pose="cake" animateMode="float" className="w-16 h-20" />
              </div>

              <p className="font-hand text-xl sm:text-2xl text-[#8F659B] mb-1">
                {birthdayConfig.hero.dedicationBadge}
              </p>

              <h1 className="font-editorial font-bold tracking-tight text-[#4E342E] leading-[0.98] text-3xl sm:text-5xl">
                <span className="block">{birthdayConfig.hero.titleLine1}</span>
                <span className="block mt-1 italic text-[#B6243B]">
                  {birthdayConfig.hero.titleLine2}
                </span>
              </h1>

              {/* Hand-drawn underline flourish */}
              <svg
                viewBox="0 0 280 20"
                className="w-48 sm:w-56 h-4 mx-auto lg:mx-0 mt-2 text-[#E68DA2]"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 12 Q70 2 140 11 T276 8"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>

              <p className="mt-3 font-serif italic text-lg sm:text-xl text-[#6A4A43] max-w-xl mx-auto lg:mx-0 leading-snug">
                {birthdayConfig.hero.subtitle}
              </p>

              {/* Cute Sticker & Tag Pills */}
              <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                {onNavigatePage ? (
                  <button
                    type="button"
                    onClick={() => onNavigatePage(1)}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FADADD] hover:bg-[#F5C5CE] text-[#4E342E] text-sm font-medium cursor-pointer transition-colors"
                  >
                    <span>turn to next surprise</span>
                    <span aria-hidden="true">♡</span>
                  </button>
                ) : (
                  <>
                    <a
                      href="#memories"
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#FADADD] hover:bg-[#F5C5CE] text-[#4E342E] text-sm font-medium transition-colors"
                    >
                      <span>explore our scrapbook</span>
                      <span aria-hidden="true">♡</span>
                    </a>
                    <a
                      href="#letter"
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#E8E0F7] hover:bg-[#DCCEF5] text-[#4E342E] text-sm font-medium transition-colors"
                    >
                      <span>read my letter</span>
                      <span aria-hidden="true">💌</span>
                    </a>
                  </>
                )}
              </div>

              {/* Live Ticking Birthday Countdown Strip */}
              <div
                aria-label="Live countdown to Mahitha's birthday"
                className="mt-4 inline-block bg-[#FAF2E6]/90 border border-dashed border-[#DFB9C3] rounded-2xl px-3.5 py-2.5 scrapbook-shadow"
              >
                {countdown.mode === 'counting' ? (
                  <div>
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#9E5263] font-semibold mb-2">
                      countdown to jan 5, 2027 ♡
                    </p>
                    <div className="flex items-center justify-center lg:justify-start gap-2 sm:gap-3">
                      {countdownUnits.map((unit) => (
                        <div
                          key={unit.label}
                          className="min-w-[54px] sm:min-w-[60px] rounded-xl bg-[#FFFDF8] border border-[#EED3DB] px-2.5 py-1.5 text-center"
                        >
                          <span className="block font-editorial text-xl sm:text-2xl font-bold text-[#B6243B] tabular-nums leading-tight">
                            {String(unit.value).padStart(2, '0')}
                          </span>
                          <span className="block text-[10px] uppercase tracking-[0.14em] text-[#7A564D]">
                            {unit.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="font-hand text-xl sm:text-2xl text-[#B6243B] px-2">
                    {countdown.mode === 'birthday-today'
                      ? 'it’s officially january 5 — happy birthday, mahitha!! ✨🎀'
                      : 'celebrating our sweetest girl · forever jan 5 magic ♡'}
                  </p>
                )}
              </div>
            </div>

            {/* Right Pinterest Moodboard Collage Card */}
            <div className="lg:col-span-5 relative flex flex-col items-center">
              {/* Calendar + Mini Polaroid Collage */}
              <div className="relative w-full max-w-xs sm:max-w-sm">
                {/* Mini Calendar Scrap */}
                <motion.div
                  whileHover={{ rotate: 0, y: -4 }}
                  className="relative bg-[#FCECF0] border border-[#ECC6D0] rounded-2xl p-5 scrapbook-shadow rotate-2 transition-transform"
                >
                  <WashiTape
                    styleVariant="peach-check"
                    className="absolute -top-3 left-1/2 -translate-x-1/2 w-20"
                  />

                  <div className="flex items-center justify-between mb-3 pt-1">
                    <div>
                      <p className="text-[10px] tracking-[0.22em] uppercase text-[#9E5263] font-semibold">
                        Save The Date
                      </p>
                      <h2 className="font-editorial text-2xl font-bold text-[#4E342E]">
                        January 2027
                      </h2>
                    </div>
                    <VintageStamp text="BDAY" subtext="JAN 05" color="cherry" />
                  </div>

                  {/* Miniature Calendar Grid (Jan 2027 starts on Friday!) */}
                  <div className="grid grid-cols-7 gap-1 text-center text-xs text-[#7A564D] bg-[#FFFDF8]/85 rounded-xl p-3 border border-[#F2D8DF]">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                      <span key={i} className="font-semibold text-[10px] text-[#A97B85] pb-1">
                        {d}
                      </span>
                    ))}
                    {/* Empty slots for Sun..Thu (Jan 1, 2027 is Friday) */}
                    {[0, 1, 2, 3, 4].map((empty) => (
                      <span key={`e-${empty}`} />
                    ))}
                    {Array.from({ length: 31 }, (_, i) => i + 1).map((day) =>
                      day === 5 ? (
                        <span
                          key={day}
                          className="relative inline-flex items-center justify-center font-bold text-[#FFFDF8] bg-[#B6243B] rounded-full w-6 h-6 mx-auto shadow-xs"
                          title="Mahitha's Birthday!"
                        >
                          5
                        </span>
                      ) : (
                        <span key={day} className="py-0.5">
                          {day}
                        </span>
                      )
                    )}
                  </div>

                  <p className="mt-3 font-hand text-xl text-[#B6243B] text-center">
                    sista&apos;s favorite day of the year 🎀
                  </p>
                </motion.div>

                {/* Overlapping Mini Scrapbook Note */}
                <motion.div
                  initial={{ rotate: -4 }}
                  whileHover={{ rotate: -1, scale: 1.03 }}
                  className="mt-4 sm:-mt-3 sm:-ml-6 bg-[#FFFDF8] border border-[#E6D5CC] rounded-xl px-4 py-3 scrapbook-shadow max-w-[260px] mx-auto sm:mx-0 flex items-center gap-3"
                >
                  <RoseIllustration className="w-11 h-11 shrink-0" />
                  <p className="font-hand text-lg text-[#5D413A] leading-tight">
                    {birthdayConfig.hero.magazineNote}
                  </p>
                </motion.div>

                {/* Floating Stickers on Poster Edge */}
                <motion.div
                  animate={{ y: [-3, 4, -3], rotate: [8, 14, 8] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-5 -right-3"
                >
                  <ScrapbookSticker type="butterfly" className="w-11 h-11" />
                </motion.div>
                <motion.div
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-4 right-2"
                >
                  <ScrapbookSticker type="daisy" className="w-10 h-10" />
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
