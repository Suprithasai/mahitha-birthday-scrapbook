import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import { CoquetteBow, RoseIllustration, ScrapbookSticker, WashiTape } from './ScrapbookDecorations';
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

// Constellation stroke segments spelling "MAHITHA" across viewBox 0..650 x 0..130
const MAHITHA_CONSTELLATION_PATHS = [
  // M
  'M 35 105 L 35 25 L 65 68 L 95 25 L 95 105',
  // A
  'M 125 105 L 155 25 L 185 105 M 136 74 L 174 74',
  // H
  'M 215 25 L 215 105 M 265 25 L 265 105 M 215 65 L 265 65',
  // I
  'M 305 25 L 345 25 M 325 25 L 325 105 M 305 105 L 345 105',
  // T
  'M 380 25 L 440 25 M 410 25 L 410 105',
  // H
  'M 475 25 L 475 105 M 525 25 L 525 105 M 475 65 L 525 65',
  // A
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
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDoor = () => {
    if (isDoorOpening) return;
    setIsDoorOpening(true);
    window.setTimeout(() => {
      setStage('world');
      setStation('sky');
      setVisited({ sky: true, phone: false, letter: false, infinity: false });
      setIsDoorOpening(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 680);
  };

  const handleReplay = () => {
    setIsDoorOpening(false);
    setStage('door');
    setStation('sky');
    setVisited({ sky: true, phone: false, letter: false, infinity: false });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const allVisited = visited.sky && visited.phone && visited.letter && visited.infinity;

  return (
    <div
      aria-label="The Universe Has a Secret For You, Mahitha"
      className={`relative z-10 min-h-screen transition-colors duration-1000 ${
        stage === 'finale'
          ? 'bg-gradient-to-b from-[#F7C6D7] via-[#FCE1BC] to-[#FFF4D6]'
          : 'bg-gradient-to-b from-[#1D1230] via-[#341E4B] to-[#562A59]'
      }`}
    >
      {/* Ambient Starlight Backdrop (Door & Dreamy World) */}
      {stage !== 'finale' && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden z-0">
          {[
            { left: '7%', top: '12%' },
            { left: '19%', top: '34%' },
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

      <div className="relative z-10 min-h-[100dvh] flex flex-col justify-center max-w-4xl mx-auto py-4 sm:py-6 px-4 sm:px-6">
        {/* Top Bar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToBook}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-medium cursor-pointer transition-colors ${
              stage === 'finale'
                ? 'bg-[#FFFDF8]/90 hover:bg-[#FADADD] border border-[#E7B8C6] text-[#4E342E]'
                : 'bg-[#FFFDF8]/15 hover:bg-[#FFFDF8]/25 border border-[#C7A6E2]/50 text-[#FFFDF8]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>back to scrapbook</span>
          </button>

          <span
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.2em] font-semibold ${
              stage === 'finale'
                ? 'bg-[#FFFDF8]/85 border border-[#E7B8C6] text-[#92162B]'
                : 'bg-[#3D2558]/90 border border-[#8E6FB5] text-[#FBE2AE]'
            }`}
          >
            <Sparkles className="w-3 h-3" />
            <span>universe secret · jan 05, 2027</span>
          </span>
        </div>

        <AnimatePresence mode="wait">
          {/* STAGE 1: THE MYSTERY DOOR */}
          {stage === 'door' && (
            <motion.div
              key="universe-door"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.5 }}
              className="text-center py-4 sm:py-8"
            >
              <h1 className="font-editorial text-2xl sm:text-4xl font-bold tracking-wide text-[#FBE2AE] drop-shadow-sm">
                {birthdayConfig.universeSecret.title}
              </h1>

              <p className="mt-4 font-hand text-2xl sm:text-3xl text-[#FCE6EE] max-w-xl mx-auto leading-snug">
                {birthdayConfig.universeSecret.doorMessage}
              </p>

              {/* Animated Vintage Mystery Door */}
              <div style={{ perspective: 1100 }} className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={handleOpenDoor}
                  aria-label="Open the mystery door"
                  className="group relative cursor-pointer focus:outline-none"
                >
                  {/* Warm Starlight Behind Door Frame */}
                  <div
                    aria-hidden="true"
                    className="w-48 h-68 sm:w-56 sm:h-80 rounded-t-full bg-gradient-to-b from-[#FFF3C9] via-[#FADADD] to-[#F7B8CC] p-2.5 shadow-[0_0_50px_rgba(251,226,174,0.45)]"
                  >
                    <motion.div
                      animate={
                        isDoorOpening
                          ? { rotateY: -82, opacity: 0.85 }
                          : { rotateY: 0, opacity: 1 }
                      }
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center' }}
                      className="relative w-full h-full rounded-t-full bg-gradient-to-b from-[#FADAE4] via-[#F7C5D6] to-[#ECAAC0] border-2 border-[#FFFDF8] flex flex-col items-center justify-between py-8 px-5 overflow-hidden"
                    >
                      {/* Top Door Wreath Bow */}
                      <CoquetteBow className="w-20 h-14 group-hover:scale-105 transition-transform" color="cream" />

                      {/* Hanging Door Tag */}
                      <div className="bg-[#FFFDF8] border border-[#E5B8C6] rounded-xl px-4 py-2.5 scrapbook-shadow -rotate-2">
                        <p className="font-hand text-xl text-[#B6243B]">for sista ♡</p>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#8D655D]">
                          tap to step inside
                        </p>
                      </div>

                      {/* Gold Doorknob */}
                      <div className="w-full flex justify-end pr-2">
                        <span className="w-4 h-4 rounded-full bg-[#F6D38A] border border-[#B8893A] shadow-sm" />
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
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              {/* Dreamy World Station Pills */}
              <div className="flex flex-wrap items-center justify-center gap-2">
                {WORLD_STATIONS.map((item) => {
                  const isActive = station === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => enterStation(item.id)}
                      aria-current={isActive ? 'step' : undefined}
                      className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer transition-all ${
                        isActive
                          ? 'bg-[#FBE2AE] text-[#4E342E] shadow-md'
                          : 'bg-[#FFFDF8]/15 hover:bg-[#FFFDF8]/25 text-[#FCE6EE] border border-[#C7A6E2]/40'
                      }`}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                {station === 'sky' && (
                  <motion.div
                    key="station-sky"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <SkyMemoriesStage onNextStage={() => enterStation('phone')} />
                  </motion.div>
                )}

                {station === 'phone' && (
                  <motion.div
                    key="station-phone"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <UnexpectedCallStage onNextStage={() => enterStation('letter')} />
                  </motion.div>
                )}

                {station === 'letter' && (
                  <motion.div
                    key="station-letter"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <FutureLetterStage onNextStage={() => enterStation('infinity')} />
                  </motion.div>
                )}

                {station === 'infinity' && (
                  <motion.div
                    key="station-infinity"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <InfinityRoomStage
                      showFinalTrigger
                      onTriggerFinale={() => {
                        setStage('finale');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Show Finale Trigger Globally Once All Stations Are Explored (outside Infinity Room) */}
              {allVisited && station !== 'infinity' && (
                <div className="text-center pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setStage('finale');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F9D59B] via-[#FADADD] to-[#E8D5F8] text-[#4E342E] font-editorial font-bold text-base shadow-[0_0_24px_rgba(250,218,221,0.75)] cursor-pointer"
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
              transition={{ duration: 0.9 }}
              className="relative py-6 text-center overflow-hidden"
            >
              {/* Floating Flowers, Hearts & Sparkles */}
              <div aria-hidden="true" className="pointer-events-none">
                <motion.div
                  animate={{ y: [-8, 8, -8], rotate: [-5, 5, -5] }}
                  transition={{ duration: 6, repeat: Infinity }}
                  className="hidden sm:block absolute top-8 left-6"
                >
                  <ScrapbookSticker type="daisy" className="w-12 h-12" />
                </motion.div>
                <motion.div
                  animate={{ y: [8, -8, 8], rotate: [5, -5, 5] }}
                  transition={{ duration: 6.5, repeat: Infinity }}
                  className="hidden sm:block absolute top-10 right-6"
                >
                  <RoseIllustration className="w-12 h-12" />
                </motion.div>
              </div>

              {/* Cinematic Star Constellation Forming "MAHITHA" */}
              <div className="max-w-3xl mx-auto mb-6">
                <p className="text-[11px] uppercase tracking-[0.26em] font-semibold text-[#92162B] mb-2">
                  written across the stars
                </p>

                <svg
                  viewBox="0 0 650 130"
                  className="w-full h-auto drop-shadow-[0_4px_14px_rgba(182,36,59,0.25)]"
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
                      transition={{ duration: 1.1, delay: 0.15 + idx * 0.16, ease: 'easeInOut' }}
                    />
                  ))}

                  {MAHITHA_STAR_POINTS.map(([cx, cy], idx) => (
                    <motion.g
                      key={`${cx}-${cy}-${idx}`}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: [0, 1.35, 1], opacity: 1 }}
                      transition={{ duration: 0.45, delay: 0.1 + idx * 0.03 }}
                      style={{ transformOrigin: `${cx}px ${cy}px` }}
                    >
                      <circle cx={cx} cy={cy} r="5.5" fill="#FFF7D6" opacity="0.85" />
                      <circle cx={cx} cy={cy} r="2.8" fill="#D4952B" />
                    </motion.g>
                  ))}
                </svg>

                <span className="sr-only">MAHITHA</span>
              </div>

              {/* Final Full-Screen Handwritten Keepsake Card */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.7 }}
                className="relative max-w-2xl mx-auto bg-[#FFFDF8]/92 border-2 border-[#EBB8C7] rounded-[30px] scrapbook-shadow-lg px-7 py-9 sm:px-12 sm:py-11"
              >
                <WashiTape
                  styleVariant="gingham-pink"
                  className="absolute -top-3 left-8 -rotate-6"
                />
                <WashiTape
                  styleVariant="cream-lace"
                  className="absolute -top-3 right-8 rotate-6"
                />

                <div className="flex items-center justify-center gap-2 mb-4">
                  <CoquetteBow className="w-16 h-11" color="pink" />
                </div>

                <div className="font-hand text-2xl sm:text-[29px] leading-[1.55] text-[#4E342E] whitespace-pre-wrap">
                  {birthdayConfig.universeSecret.finale.message}
                </div>

                <p className="mt-6 font-editorial italic font-bold text-3xl sm:text-4xl text-[#B6243B]">
                  {birthdayConfig.universeSecret.finale.signOff}
                </p>

                <div className="mt-8 pt-5 border-t border-dashed border-[#E6CFC7] flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs sm:text-sm font-semibold shadow-sm cursor-pointer transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Replay Universe Surprise ✨</span>
                  </button>
                  <button
                    type="button"
                    onClick={onBackToBook}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] border border-[#E5B8C5] text-[#6E4940] text-xs sm:text-sm font-medium cursor-pointer transition-colors"
                  >
                    <span>Return to Scrapbook</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
