import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { CoquetteBow, RoseIllustration, ScrapbookSticker } from './ScrapbookDecorations';
import { SkyMemoriesStage } from './universe/SkyMemoriesStage';
import { UnexpectedCallStage } from './universe/UnexpectedCallStage';
import { FutureLetterStage } from './universe/FutureLetterStage';
import { InfinityRoomStage } from './universe/InfinityRoomStage';

type UniverseStage = 'door' | 'world' | 'finale';
type WorldStation = 'sky' | 'phone' | 'letter' | 'infinity';

const WORLD_STATIONS: Array<{ id: WorldStation; label: string }> = [
  { id: 'sky', label: 'sky of memories 🌌' },
  { id: 'phone', label: 'phone call ☎️' },
  { id: 'letter', label: 'future letter 💌' },
  { id: 'infinity', label: 'infinity room ♾️' },
];

const MAHITHA_CONSTELLATION_PATHS = [
  'M 35 105 L 35 25 L 65 68 L 95 25 L 95 105',
  'M 125 105 L 155 25 L 185 105 M 136 74 L 174 74',
  'M 215 25 L 215 105 M 265 25 L 265 105 M 215 65 L 265 65',
  'M 305 25 L 345 25 M 325 25 L 325 105 M 305 105 L 345 105',
  'M 380 25 L 440 25 M 410 25 L 410 105',
  'M 475 25 L 475 105 M 525 25 L 525 105 M 475 65 L 525 65',
  'M 555 105 L 585 25 L 615 105 M 566 74 L 604 74',
];

const MAHITHA_STAR_POINTS: Array<[number, number]> = [
  [35, 105], [35, 25], [65, 68], [95, 25], [95, 105],
  [125, 105], [155, 25], [185, 105], [136, 74], [174, 74],
  [215, 25], [215, 105], [265, 25], [265, 105], [215, 65], [265, 65],
  [305, 25], [345, 25], [325, 65], [325, 105], [305, 105], [345, 105],
  [380, 25], [410, 25], [440, 25], [410, 65], [410, 105],
  [475, 25], [475, 105], [525, 25], [525, 105], [475, 65], [525, 65],
  [555, 105], [585, 25], [615, 105], [566, 74], [604, 74],
];

interface UniverseSecretExperienceProps {
  onBackToBook: () => void;
}

export const UniverseSecretExperience: React.FC<UniverseSecretExperienceProps> = ({
  onBackToBook,
}) => {
  const [stage, setStage] = useState<UniverseStage>('door');
  const [isDoorOpening, setIsDoorOpening] = useState(false);
  const [station, setStation] = useState<WorldStation>('sky');
  const [visited, setVisited] = useState<Record<WorldStation, boolean>>({
    sky: true,
    phone: false,
    letter: false,
    infinity: false,
  });

  const enterStation = (next: WorldStation) => {
    setStation(next);
    setVisited((prev) => ({ ...prev, [next]: true }));
  };

  const handleOpenDoor = () => {
    if (isDoorOpening) return;
    setIsDoorOpening(true);
    window.setTimeout(() => {
      setStage('world');
      setStation('sky');
      setVisited({ sky: true, phone: false, letter: false, infinity: false });
      setIsDoorOpening(false);
    }, 640);
  };

  const handleReplay = () => {
    setIsDoorOpening(false);
    setStage('door');
    setStation('sky');
    setVisited({ sky: true, phone: false, letter: false, infinity: false });
  };

  const allVisited = visited.sky && visited.phone && visited.letter && visited.infinity;

  return (
    <div
      aria-label="The Universe Has a Secret For You, Mahitha"
      className={`relative z-10 h-[100dvh] w-full overflow-hidden transition-colors duration-1000 ${
        stage === 'finale'
          ? 'bg-gradient-to-b from-[#F7C6D7] via-[#FCE1BC] to-[#FFF4D6]'
          : 'bg-gradient-to-b from-[#160D28] via-[#2D1944] to-[#4F2556]'
      }`}
    >
      {/* Ambient Starlight Particles */}
      {stage !== 'finale' && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          {[
            { left: '7%', top: '12%' },
            { left: '20%', top: '34%' },
            { left: '84%', top: '16%' },
            { left: '92%', top: '44%' },
            { left: '11%', top: '76%' },
            { left: '86%', top: '80%' },
          ].map((pos, i) => (
            <motion.span
              key={i}
              animate={{ opacity: [0.25, 0.9, 0.25], scale: [0.9, 1.25, 0.9] }}
              transition={{ duration: 3 + i * 0.5, repeat: Infinity }}
              style={pos}
              className="absolute text-[#FBE2AE] text-sm"
            >
              ✦
            </motion.span>
          ))}
        </div>
      )}

      <div className="relative z-10 h-full flex flex-col justify-between max-w-5xl mx-auto py-2.5 sm:py-4 px-3 sm:px-6">
        {/* Top Minimal Header */}
        <div className="shrink-0 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={onBackToBook}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-colors ${
              stage === 'finale'
                ? 'bg-white/90 hover:bg-[#FADADD] border border-[#E7B8C6] text-[#4E342E]'
                : 'bg-white/15 hover:bg-white/25 border border-[#C7A6E2]/50 text-[#FFFDF8]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>back to scrapbook</span>
          </button>

          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] uppercase tracking-[0.2em] font-semibold ${
              stage === 'finale'
                ? 'bg-white/85 border border-[#E7B8C6] text-[#92162B]'
                : 'bg-[#3D2558]/90 border border-[#8E6FB5] text-[#FBE2AE]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>universe secret</span>
          </span>
        </div>

        {/* Center Full-Screen Stage */}
        <div className="flex-1 min-h-0 flex items-center justify-center w-full overflow-y-auto no-scrollbar py-1">
          <AnimatePresence mode="wait">
            {/* STAGE 1: THE MYSTERY DOOR */}
            {stage === 'door' && (
              <motion.div
                key="universe-door"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 1.04 }}
                transition={{ duration: 0.45 }}
                className="text-center max-w-xl mx-auto"
              >
                <h1 className="font-editorial text-xl sm:text-3xl font-bold tracking-wide text-[#FBE2AE] drop-shadow-sm">
                  {birthdayConfig.universeSecret.title}
                </h1>

                <p className="mt-2 font-hand text-xl sm:text-2xl text-[#FCE6EE] leading-snug">
                  {birthdayConfig.universeSecret.doorMessage}
                </p>

                <div style={{ perspective: 1100 }} className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={handleOpenDoor}
                    aria-label="Open the mystery door"
                    className="group relative cursor-pointer focus:outline-none"
                  >
                    <div
                      aria-hidden="true"
                      className="w-40 h-56 sm:w-48 sm:h-68 rounded-t-full bg-gradient-to-b from-[#FFF3C9] via-[#FADADD] to-[#F7B8CC] p-2 shadow-[0_0_50px_rgba(251,226,174,0.45)]"
                    >
                      <motion.div
                        animate={
                          isDoorOpening
                            ? { rotateY: -82, opacity: 0.85 }
                            : { rotateY: 0, opacity: 1 }
                        }
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        style={{ transformOrigin: 'left center' }}
                        className="relative w-full h-full rounded-t-full bg-gradient-to-b from-[#FADAE4] via-[#F7C5D6] to-[#ECAAC0] border-2 border-[#FFFDF8] flex flex-col items-center justify-between py-6 px-4 overflow-hidden"
                      >
                        <CoquetteBow className="w-16 h-11 group-hover:scale-105 transition-transform" color="cream" />

                        <div className="bg-[#FFFDF8] border border-[#E5B8C6] rounded-xl px-3.5 py-2 scrapbook-shadow -rotate-2">
                          <p className="font-hand text-lg sm:text-xl text-[#B6243B]">for sista ♡</p>
                          <p className="text-[9px] uppercase tracking-[0.18em] text-[#8D655D]">
                            tap to step inside
                          </p>
                        </div>

                        <div className="w-full flex justify-end pr-2">
                          <span className="w-3.5 h-3.5 rounded-full bg-[#F6D38A] border border-[#B8893A] shadow-sm" />
                        </div>
                      </motion.div>
                    </div>
                  </button>
                </div>
              </motion.div>
            )}

            {/* STAGE 2-5: DREAMY MAGICAL UNIVERSE WORLD */}
            {stage === 'world' && (
              <motion.div
                key="universe-world"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="w-full my-auto flex flex-col justify-center gap-3 py-1"
              >
                {/* Compact Station Selector */}
                <div className="shrink-0 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  {WORLD_STATIONS.map((item) => {
                    const isActive = station === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => enterStation(item.id)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium cursor-pointer transition-all ${
                          isActive
                            ? 'bg-[#FBE2AE] text-[#4E342E] shadow-md'
                            : 'bg-white/15 hover:bg-white/25 text-[#FCE6EE] border border-[#C7A6E2]/40'
                        }`}
                      >
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Station Content Stage */}
                <div className="flex-1 min-h-0 flex items-center justify-center w-full">
                  <AnimatePresence mode="wait">
                    {station === 'sky' && (
                      <motion.div
                        key="station-sky"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="w-full"
                      >
                        <SkyMemoriesStage onNextStage={() => enterStation('phone')} />
                      </motion.div>
                    )}

                    {station === 'phone' && (
                      <motion.div
                        key="station-phone"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="w-full"
                      >
                        <UnexpectedCallStage onNextStage={() => enterStation('letter')} />
                      </motion.div>
                    )}

                    {station === 'letter' && (
                      <motion.div
                        key="station-letter"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="w-full"
                      >
                        <FutureLetterStage onNextStage={() => enterStation('infinity')} />
                      </motion.div>
                    )}

                    {station === 'infinity' && (
                      <motion.div
                        key="station-infinity"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="w-full"
                      >
                        <InfinityRoomStage
                          showFinalTrigger
                          onTriggerFinale={() => setStage('finale')}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {allVisited && station !== 'infinity' && (
                  <div className="shrink-0 text-center">
                    <button
                      type="button"
                      onClick={() => setStage('finale')}
                      className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-gradient-to-r from-[#F9D59B] via-[#FADADD] to-[#E8D5F8] text-[#4E342E] font-editorial font-bold text-sm shadow-[0_0_24px_rgba(250,218,221,0.75)] cursor-pointer"
                    >
                      <span>{birthdayConfig.universeSecret.finale.triggerButtonText}</span>
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {/* STAGE 6: PINK & GOLDEN SKY + STAR CONSTELLATION "MAHITHA" + FINAL MESSAGE */}
            {stage === 'finale' && (
              <motion.div
                key="universe-finale"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
                className="relative w-full text-center overflow-hidden"
              >
                <div aria-hidden="true" className="pointer-events-none">
                  <motion.div
                    animate={{ y: [-6, 6, -6], rotate: [-4, 4, -4] }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="hidden sm:block absolute top-2 left-4"
                  >
                    <ScrapbookSticker type="daisy" className="w-10 h-10" />
                  </motion.div>
                  <motion.div
                    animate={{ y: [6, -6, 6], rotate: [4, -4, 4] }}
                    transition={{ duration: 6.5, repeat: Infinity }}
                    className="hidden sm:block absolute top-2 right-4"
                  >
                    <RoseIllustration className="w-10 h-10" />
                  </motion.div>
                </div>

                <div className="max-w-xl mx-auto mb-3">
                  <p className="text-[10px] uppercase tracking-[0.26em] font-semibold text-[#92162B] mb-1">
                    written across the stars
                  </p>

                  <svg
                    viewBox="0 0 650 130"
                    className="w-full h-auto max-h-[82px] sm:max-h-[105px] drop-shadow-[0_4px_14px_rgba(182,36,59,0.22)]"
                    role="img"
                    aria-label="Stars forming the name MAHITHA in the pink and golden sky"
                  >
                    {MAHITHA_CONSTELLATION_PATHS.map((d, idx) => (
                      <motion.path
                        key={idx}
                        d={d}
                        fill="none"
                        stroke="#B6243B"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 0.9 }}
                        transition={{ duration: 1.0, delay: 0.12 + idx * 0.14, ease: 'easeInOut' }}
                      />
                    ))}

                    {MAHITHA_STAR_POINTS.map(([cx, cy], idx) => (
                      <motion.g
                        key={`${cx}-${cy}-${idx}`}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: [0, 1.35, 1], opacity: 1 }}
                        transition={{ duration: 0.4, delay: 0.08 + idx * 0.025 }}
                        style={{ transformOrigin: `${cx}px ${cy}px` }}
                      >
                        <circle cx={cx} cy={cy} r="5.5" fill="#FFF7D6" opacity="0.85" />
                        <circle cx={cx} cy={cy} r="2.8" fill="#D4952B" />
                      </motion.g>
                    ))}
                  </svg>

                  <span className="sr-only">MAHITHA</span>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.6 }}
                  className="relative max-w-2xl mx-auto rounded-[28px] border border-white/85 story-glass px-5 py-4 sm:px-9 sm:py-6"
                >
                  <div className="flex items-center justify-center mb-2">
                    <CoquetteBow className="w-14 h-9" color="pink" />
                  </div>

                  <div className="font-hand text-lg sm:text-2xl leading-snug text-[#4E342E] whitespace-pre-wrap">
                    {birthdayConfig.universeSecret.finale.message}
                  </div>

                  <p className="mt-3 font-editorial italic font-bold text-2xl sm:text-3xl text-[#B6243B]">
                    {birthdayConfig.universeSecret.finale.signOff}
                  </p>

                  <div className="mt-4 pt-3 border-t border-dashed border-[#E6CFC7] flex flex-wrap items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-semibold shadow-sm cursor-pointer transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Replay Universe Surprise ✨</span>
                    </button>
                    <button
                      type="button"
                      onClick={onBackToBook}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] border border-[#E5B8C5] text-[#6E4940] text-xs font-medium cursor-pointer transition-colors"
                    >
                      <span>Return to Scrapbook</span>
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div aria-hidden="true" className="shrink-0 h-1" />
      </div>
    </div>
  );
};
