import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Sparkles } from 'lucide-react';
import { birthdayConfig } from '../config/birthdayConfig';
import {
  CoquetteBow,
  RoseIllustration,
  VintageStamp,
  WashiTape,
  WaxSeal,
} from './ScrapbookDecorations';
import { ShinchanCharacter } from './shinchan/ShinchanCharacter';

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
    <footer id="goodbye" className="relative py-2 sm:py-3 px-1 sm:px-2 max-w-3xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="relative bg-[#FDE8EE]/92 border-2 border-[#ECC1CE] rounded-[28px] scrapbook-shadow-lg px-5 py-6 sm:px-9 sm:py-7 text-center"
      >
        <WashiTape
          styleVariant="gingham-pink"
          className="absolute -top-3 left-10 -rotate-6"
        />
        <WashiTape
          styleVariant="cream-lace"
          className="absolute -top-3 right-10 rotate-6"
        />

        {/* Top Bow, Pressed Rose & Blushing Shinchan */}
        <div className="flex items-center justify-center gap-3 mb-2">
          <ShinchanCharacter pose="heart" animateMode="float" className="w-14 h-16" />
          <CoquetteBow className="w-16 h-11" color="cherry" />
          <RoseIllustration className="w-9 h-9" />
        </div>

        <VintageStamp
          text={birthdayConfig.goodbye.stampText}
          subtext="JAN 05 · 2027"
          color="cherry"
          className="mb-4 -rotate-2"
        />

        {/* Exact Heartfelt Closing Note */}
        <div className="max-w-xl mx-auto space-y-2.5 font-hand text-xl sm:text-2xl leading-relaxed text-[#4E342E]">
          {birthdayConfig.goodbye.lines.map((line, idx) => {
            const isGreeting = idx === 0;
            const isBirthdayLine = line.toLowerCase().includes('happy birthday');
            const isSignoff = idx === birthdayConfig.goodbye.lines.length - 1;

            return (
              <p
                key={idx}
                className={
                  isGreeting
                    ? 'text-2xl sm:text-3xl text-[#B6243B] font-semibold'
                    : isBirthdayLine
                      ? 'font-editorial italic font-bold text-2xl sm:text-3xl text-[#B6243B] pt-1'
                      : isSignoff
                        ? 'text-[#92162B] text-2xl pt-0.5'
                        : ''
                }
              >
                {line}
              </p>
            );
          })}
        </div>

        {/* Bottom Wax Seal, Hidden Surprise Trigger & Replay */}
        <div className="mt-6 pt-4 border-t border-dashed border-[#E3B4C2] flex flex-wrap items-center justify-center gap-3">
          <WaxSeal className="w-12 h-12" label="♡" />

          {onOpenSecretSurprise && (
            <button
              type="button"
              onClick={onOpenSecretSurprise}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-semibold tracking-wide shadow-sm cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>psst... secret birthday surprise 💌</span>
            </button>
          )}

          {onOpenUniverseExperience && (
            <button
              type="button"
              onClick={onOpenUniverseExperience}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#2C1A42] hover:bg-[#3F265D] border border-[#8E6FB5] text-[#FBE2AE] text-xs font-semibold tracking-wide shadow-sm cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>the universe has a secret for you ✨</span>
            </button>
          )}

          <button
            type="button"
            onClick={onReplayIntro}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFFDF8] hover:bg-[#FADADD] border border-[#E5B8C5] text-[#6E4940] text-xs font-medium tracking-wide cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>replay surprise from the start 🎀</span>
          </button>
        </div>
      </motion.div>
    </footer>
  );
};
