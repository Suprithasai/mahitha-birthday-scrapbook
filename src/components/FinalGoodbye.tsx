import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  CoquetteBow,
  RoseIllustration,
  VintageStamp,
  WaxSeal,
} from './ScrapbookDecorations';

interface FinalGoodbyeProps {
  onReplayIntro: () => void;
  onOpenSecretSurprise?: () => void;
  onOpenUniverseExperience?: () => void;
}

export const FinalGoodbye: React.FC<FinalGoodbyeProps> = ({
  onReplayIntro,
  onOpenSecretSurprise,
  onOpenUniverseExperience,
}) => {
  return (
    <footer
      id="goodbye"
      className="relative w-full max-w-2xl mx-auto rounded-[28px] border border-white/85 story-glass px-5 py-5 sm:px-9 sm:py-6 text-center"
    >
      <div className="flex items-center justify-center gap-3 mb-2">
        <CoquetteBow className="w-14 h-9" color="cherry" />
        <RoseIllustration className="w-8 h-8" />
      </div>

      <VintageStamp
        text={birthdayConfig.goodbye.stampText}
        subtext="JAN 05 · 2027"
        color="cherry"
        className="mb-3 -rotate-2 scale-90"
      />

      {/* Heartfelt Closing Keepsake Lines */}
      <div className="max-w-lg mx-auto space-y-1.5 font-hand text-lg sm:text-xl leading-snug text-[#4E342E]">
        {birthdayConfig.goodbye.lines.map((line, idx) => {
          const isGreeting = idx === 0;
          const isBirthdayLine = line.toLowerCase().includes('happy birthday');
          const isSignoff = idx === birthdayConfig.goodbye.lines.length - 1;

          return (
            <p
              key={idx}
              className={
                isGreeting
                  ? 'text-xl sm:text-2xl text-[#B6243B] font-semibold'
                  : isBirthdayLine
                    ? 'font-editorial italic font-bold text-xl sm:text-2xl text-[#B6243B] pt-0.5'
                    : isSignoff
                      ? 'text-[#92162B] text-xl pt-0.5'
                      : ''
              }
            >
              {line}
            </p>
          );
        })}
      </div>

      {/* Bottom Seal, Secret Experience Triggers & Replay */}
      <div className="mt-4 pt-3.5 border-t border-dashed border-[#E3B4C2]/80 flex flex-wrap items-center justify-center gap-2.5">
        <WaxSeal className="w-10 h-10" label="♡" />

        {onOpenSecretSurprise && (
          <button
            type="button"
            onClick={onOpenSecretSurprise}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-semibold shadow-sm cursor-pointer transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>psst... secret birthday surprise 💌</span>
          </button>
        )}

        {onOpenUniverseExperience && (
          <motion.button
            type="button"
            onClick={onOpenUniverseExperience}
            whileHover={{ scale: 1.03 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#2C1A42] hover:bg-[#3F265D] text-[#FBE2AE] border border-[#C69BF0] text-xs font-semibold shadow-sm cursor-pointer transition-colors"
          >
            <span>the universe has a secret for you... ✨</span>
          </motion.button>
        )}

        <button
          type="button"
          onClick={onReplayIntro}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/85 hover:bg-[#FADADD] border border-[#E5B8C5] text-xs font-medium text-[#6E4940] cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>replay</span>
        </button>
      </div>
    </footer>
  );
};
