import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { birthdayConfig, type ReminderNote } from '../config/birthdayConfig';
import { ScrapbookSticker } from './ScrapbookDecorations';

const PAPER_CLASSES: Record<ReminderNote['paperVariant'], string> = {
  'lined-cream': 'bg-[#FFFDF8] border-[#E8D7CE]',
  'baby-pink': 'bg-[#FDE6EC] border-[#EFC3CE]',
  'pastel-lavender': 'bg-[#EFE9FB] border-[#D5C6EE]',
  'soft-peach': 'bg-[#FDE8DA] border-[#F0CBB4]',
  'grid-cream': 'bg-[#FFFCF6] border-[#E4D5CB]',
  'scalloped-rose': 'bg-[#FFF6F9] border-dashed border-[#E8AEB9]',
};

export const RemindersCollage: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [activeNote, setActiveNote] = useState<ReminderNote | null>(null);

  const handleSelectNote = (note: ReminderNote) => {
    setExpandedIds((prev) => ({ ...prev, [note.id]: true }));
    setActiveNote(note);
  };

  return (
    <section
      id="reminders"
      className="relative w-full max-w-4xl mx-auto rounded-[28px] border border-white/85 story-glass px-4 py-4 sm:px-7 sm:py-5"
    >
      <div className="mb-3 sm:mb-4 text-center">
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#4E342E] leading-tight">
          {birthdayConfig.reminders.sectionTitle}
        </h2>
        <p className="font-serif italic text-xs sm:text-sm text-[#7A564D]">
          tap any pastel card to open your note
        </p>
      </div>

      {/* Compact 2x4 (mobile) / 4x2 (desktop) Bento Moodboard */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5">
        {birthdayConfig.reminders.items.map((note) => {
          const isExpanded = Boolean(expandedIds[note.id]);

          return (
            <motion.button
              key={note.id}
              type="button"
              onClick={() => handleSelectNote(note)}
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative text-left rounded-2xl border p-2.5 sm:p-3.5 shadow-xs cursor-pointer transition-all hover:shadow-md ${
                PAPER_CLASSES[note.paperVariant]
              }`}
            >
              <div className="flex items-center justify-between text-[9px] tracking-[0.16em] uppercase text-[#9A7870] mb-1">
                <span>{note.tag}</span>
                <span className="text-[#B6243B] font-semibold">
                  {isExpanded ? '♡ opened' : 'tap ♡'}
                </span>
              </div>

              <h3 className="font-serif italic font-semibold text-base sm:text-lg text-[#4E342E] leading-snug group-hover:text-[#B6243B] transition-colors pr-5">
                {note.title}
              </h3>

              <p className="hidden sm:line-clamp-2 mt-1.5 font-hand text-base leading-tight text-[#68473F]/90">
                {note.sweetNote}
              </p>

              <div className="absolute bottom-1.5 right-1.5 transition-transform duration-300 group-hover:scale-110">
                <ScrapbookSticker type={note.sticker} className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Crisp Floating Note Reader Modal */}
      <AnimatePresence>
        {activeNote && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveNote(null)}
            className="fixed inset-0 z-50 bg-[#4E342E]/45 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 14, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative max-w-md w-full rounded-3xl border-2 p-6 sm:p-7 scrapbook-shadow-lg ${
                PAPER_CLASSES[activeNote.paperVariant]
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveNote(null)}
                aria-label="Close reminder note"
                className="absolute top-3.5 right-3.5 p-2 rounded-full bg-white/90 text-[#7A564D] hover:text-[#B6243B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-2">
                <ScrapbookSticker type={activeNote.sticker} className="w-8 h-8" />
                <span className="text-[10px] tracking-[0.2em] uppercase text-[#9A7870] font-semibold">
                  {activeNote.tag} · why you&apos;re special
                </span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#B6243B]">
                {activeNote.title}
              </h3>
              <p className="mt-3 font-hand text-2xl text-[#4E342E] leading-relaxed">
                {activeNote.sweetNote}
              </p>

              <div className="mt-5 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveNote(null)}
                  className="px-4 py-1.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-white text-xs font-medium cursor-pointer transition-colors"
                >
                  keep in heart ♡
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
