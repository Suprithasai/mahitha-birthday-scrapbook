import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { birthdayConfig, type ReminderNote } from '../config/birthdayConfig';
import { ScrapbookSticker, WashiTape } from './ScrapbookDecorations';
import { ShinchanCharacter } from './shinchan/ShinchanCharacter';

const PAPER_CLASSES: Record<ReminderNote['paperVariant'], string> = {
  'lined-cream': 'paper-lined border-[#E8D7CE]',
  'baby-pink': 'bg-[#FDE6EC] border-[#EFC3CE]',
  'pastel-lavender': 'bg-[#EFE9FB] border-[#D5C6EE]',
  'soft-peach': 'bg-[#FDE8DA] border-[#F0CBB4]',
  'grid-cream': 'paper-grid border-[#E4D5CB]',
  'scalloped-rose': 'bg-[#FFFDF8] border-2 border-dashed border-[#E8AEB9]',
};

export const RemindersCollage: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleNote = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="reminders" className="relative py-2 sm:py-3 px-1 sm:px-2 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-5"
      >
        <div className="flex items-center justify-center gap-2 mb-1">
          <ShinchanCharacter pose="laughing" animateMode="bounce" className="w-14 h-16" />
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FCE3D2] text-[#8E4932] text-xs tracking-[0.2em] uppercase font-semibold">
            moodboard scraps
          </span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#4E342E]">
          {birthdayConfig.reminders.sectionTitle}
        </h2>
        <p className="mt-1.5 font-serif italic text-base sm:text-lg text-[#7A564D]">
          {birthdayConfig.reminders.sectionSubtitle}
        </p>
      </motion.div>

      {/* Aligned Scrapbook Note Collage Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {birthdayConfig.reminders.items.map((note, idx) => {
          const isExpanded = Boolean(expandedIds[note.id]);
          const isLined = note.paperVariant === 'lined-cream';

          return (
            <motion.button
              key={note.id}
              type="button"
              onClick={() => toggleNote(note.id)}
              initial={{ opacity: 0, y: 18, rotate: note.rotation }}
              whileInView={{ opacity: 1, y: 0, rotate: note.rotation }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={{ rotate: 0, y: -5, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.2) }}
              className={`group relative text-left rounded-2xl border p-4 pt-5 scrapbook-shadow cursor-pointer transition-shadow hover:scrapbook-shadow-lg ${
                PAPER_CLASSES[note.paperVariant]
              }`}
            >
              {/* Washi Tape or Paperclip Accent */}
              <WashiTape
                styleVariant={
                  idx % 3 === 0
                    ? 'gingham-pink'
                    : idx % 3 === 1
                      ? 'lavender-stripe'
                      : 'cream-lace'
                }
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-20"
              />

              {/* Sticker */}
              <div className="absolute -bottom-3 -right-2 transition-transform duration-300 group-hover:scale-115 group-hover:rotate-12">
                <ScrapbookSticker type={note.sticker} className="w-9 h-9" />
              </div>

              <div className={isLined ? 'pl-5' : ''}>
                <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-[#9A7870] mb-2">
                  <span>{note.tag}</span>
                  <span className="text-[#B6243B] opacity-75 group-hover:opacity-100">
                    {isExpanded ? '♡ opened' : 'tap me ♡'}
                  </span>
                </div>

                <h3 className="font-serif italic font-semibold text-2xl text-[#4E342E] leading-snug group-hover:text-[#B6243B] transition-colors">
                  {note.title}
                </h3>

                {/* Sweet Personal Message (smoothly revealed on tap or visible preview on hover) */}
                <motion.div
                  initial={false}
                  animate={{
                    height: isExpanded ? 'auto' : undefined,
                  }}
                  className="mt-3"
                >
                  <p
                    className={`font-hand text-xl leading-snug text-[#68473F] transition-all duration-300 ${
                      isExpanded
                        ? 'opacity-100'
                        : 'opacity-80 group-hover:opacity-100 line-clamp-3'
                    }`}
                  >
                    {note.sweetNote}
                  </p>
                </motion.div>
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
};
