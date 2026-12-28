import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Pencil, Plus, RotateCcw, Sparkles, Star, X } from 'lucide-react';
import { birthdayConfig } from '../../config/birthdayConfig';
import { ScrapbookSticker, WashiTape } from '../ScrapbookDecorations';

const STARS_STORAGE_KEY = 'mahitha_universe_stars_v1';

export interface UniverseStar {
  id: string;
  x: number;
  y: number;
  size: 'sm' | 'md' | 'lg';
  category: string;
  title: string;
  note: string;
}

const SIZE_CLASSES: Record<UniverseStar['size'], string> = {
  sm: 'w-7 h-7',
  md: 'w-9 h-9',
  lg: 'w-11 h-11',
};

interface SkyMemoriesStageProps {
  onNextStage: () => void;
}

export const SkyMemoriesStage: React.FC<SkyMemoriesStageProps> = ({ onNextStage }) => {
  const [stars, setStars] = useState<UniverseStar[]>(() => {
    try {
      const saved = window.localStorage.getItem(STARS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as UniverseStar[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to default stars
    }
    return birthdayConfig.universeSecret.stars;
  });

  const [selectedStarId, setSelectedStarId] = useState<string>(
    () => stars[0]?.id || ''
  );
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editNote, setEditNote] = useState('');

  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('real memory ♡');
  const [newNote, setNewNote] = useState('');

  useEffect(() => {
    try {
      window.localStorage.setItem(STARS_STORAGE_KEY, JSON.stringify(stars));
    } catch {
      // Ignore storage quota errors
    }
  }, [stars]);

  const activeStar = stars.find((s) => s.id === selectedStarId) || stars[0];

  const handleSelectStar = (star: UniverseStar) => {
    setSelectedStarId(star.id);
    setIsEditing(false);
  };

  const startEditing = () => {
    if (!activeStar) return;
    setEditTitle(activeStar.title);
    setEditNote(activeStar.note);
    setIsEditing(true);
  };

  const saveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeStar) return;
    const trimmedNote = editNote.trim();
    const trimmedTitle = editTitle.trim();
    if (!trimmedNote) return;

    setStars((prev) =>
      prev.map((s) =>
        s.id === activeStar.id
          ? {
              ...s,
              title: trimmedTitle || s.title,
              note: trimmedNote,
            }
          : s
      )
    );
    setIsEditing(false);
  };

  const handleAddStar = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedNote = newNote.trim();
    if (!trimmedNote) return;
    const idx = stars.length;
    const xCoords = [18, 42, 62, 82, 28, 52, 72];
    const yCoords = [42, 34, 68, 48, 20, 74, 30];
    const created: UniverseStar = {
      id: `custom-star-${Date.now()}`,
      x: xCoords[idx % xCoords.length],
      y: yCoords[idx % yCoords.length],
      size: 'md',
      category: newCategory.trim() || 'real memory ♡',
      title: newTitle.trim() || 'Our Starlight Memory',
      note: trimmedNote,
    };
    setStars((prev) => [...prev, created]);
    setSelectedStarId(created.id);
    setNewTitle('');
    setNewNote('');
    setIsAdding(false);
  };

  const resetStars = () => {
    window.localStorage.removeItem(STARS_STORAGE_KEY);
    setStars(birthdayConfig.universeSecret.stars);
    setSelectedStarId(birthdayConfig.universeSecret.stars[0]?.id || '');
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="text-center max-w-xl mx-auto">
        <span className="inline-block px-3.5 py-1 rounded-full bg-[#3A2454] border border-[#7E5FA3] text-[#FBE0EC] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
          a sky full of memories 🌌
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FFFDF8]">
          Tap Any Glowing Star, Madhu
        </h2>
        <p className="mt-2 font-serif italic text-lg text-[#EAD6E8]">
          every star holds a birthday wish, a reason you&apos;re loved, or your own added memory note
        </p>
      </div>

      {/* Night Sky Constellation Canvas */}
      <div className="relative h-[300px] sm:h-[340px] w-full rounded-[26px] border-2 border-[#7E5FA3]/70 bg-gradient-to-b from-[#170F29] via-[#2B1945] to-[#4A2552] overflow-hidden scrapbook-shadow-lg">
        {/* Ambient Background Tiny Stars */}
        {[
          { left: '8%', top: '14%' },
          { left: '22%', top: '42%' },
          { left: '40%', top: '12%' },
          { left: '58%', top: '38%' },
          { left: '78%', top: '16%' },
          { left: '90%', top: '46%' },
          { left: '14%', top: '68%' },
          { left: '62%', top: '84%' },
          { left: '88%', top: '82%' },
        ].map((dot, idx) => (
          <motion.span
            key={idx}
            animate={{ opacity: [0.3, 0.95, 0.3], scale: [0.9, 1.2, 0.9] }}
            transition={{ duration: 2.5 + idx * 0.4, repeat: Infinity }}
            style={{ left: dot.left, top: dot.top }}
            className="absolute w-1 h-1 rounded-full bg-[#FFE9B8]"
            aria-hidden="true"
          />
        ))}

        {/* Soft Constellation Lines */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
          aria-hidden="true"
        >
          {stars.slice(0, -1).map((star, idx) => {
            const next = stars[idx + 1];
            return (
              <line
                key={`${star.id}-${next.id}`}
                x1={star.x}
                y1={star.y}
                x2={next.x}
                y2={next.y}
                stroke="#F5D3A6"
                strokeWidth="0.35"
                strokeDasharray="1.5 1.5"
              />
            );
          })}
        </svg>

        {/* Interactive Glowing Stars */}
        {stars.map((star, idx) => {
          const isSelected = activeStar?.id === star.id;
          return (
            <motion.button
              key={star.id}
              type="button"
              onClick={() => handleSelectStar(star)}
              style={{ left: `${star.x}%`, top: `${star.y}%` }}
              animate={{ y: [-2, 3, -2] }}
              transition={{ duration: 3.2 + (idx % 3) * 0.7, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.25 }}
              whileTap={{ scale: 0.95 }}
              aria-label={`Open star: ${star.title}`}
              aria-pressed={isSelected}
              className={`group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus:outline-none ${
                isSelected ? 'z-20' : 'z-10'
              }`}
            >
              <span
                className={`rounded-full flex items-center justify-center transition-all ${
                  SIZE_CLASSES[star.size]
                } ${
                  isSelected
                    ? 'bg-[#FFE4A3]/35 ring-2 ring-[#FFE4A3] shadow-[0_0_22px_rgba(255,228,163,0.95)]'
                    : 'bg-[#FFFDF8]/10 hover:bg-[#FFE4A3]/25 shadow-[0_0_12px_rgba(255,228,163,0.55)]'
                }`}
              >
                <Star
                  className={`w-4 h-4 sm:w-5 sm:h-5 ${
                    isSelected
                      ? 'text-[#FFE28A] fill-[#FFE28A]'
                      : 'text-[#FBE2AE] fill-[#FBE2AE]/80'
                  }`}
                />
              </span>
              <span className="mt-1 px-2 py-0.5 rounded-full bg-[#190F2A]/80 text-[10px] text-[#FCE6EE] whitespace-nowrap opacity-90 group-hover:opacity-100">
                {star.title}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Selected Star Handwritten Scrapbook Note */}
      {activeStar && (
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStar.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-xl mx-auto bg-[#FFFDF8] border-2 border-[#ECC6D1] rounded-2xl scrapbook-shadow-lg p-5 sm:p-6 text-left"
          >
            <WashiTape
              styleVariant="lavender-stripe"
              className="absolute -top-3 left-6 -rotate-3"
            />
            <div className="absolute -bottom-3 -right-2">
              <ScrapbookSticker type="sparkle" className="w-9 h-9" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 mb-2">
              <span className="px-3 py-0.5 rounded-full bg-[#EFE9FB] text-[#60448F] text-[10px] uppercase tracking-[0.18em] font-semibold">
                {activeStar.category}
              </span>

              {!isEditing && (
                <button
                  type="button"
                  onClick={startEditing}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] text-xs font-medium cursor-pointer transition-colors"
                >
                  <Pencil className="w-3 h-3" />
                  <span>edit star note</span>
                </button>
              )}
            </div>

            {isEditing ? (
              <form onSubmit={saveEdit} className="space-y-2.5 mt-2">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  aria-label="Star title"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] text-sm font-semibold text-[#4E342E]"
                />
                <textarea
                  rows={3}
                  value={editNote}
                  onChange={(e) => setEditNote(e.target.value)}
                  aria-label="Star handwritten note"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] font-hand text-xl text-[#4E342E]"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#B6243B] text-[#FFFDF8] text-xs font-medium cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>save note</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-3.5 py-1.5 rounded-full bg-[#FAF2E6] text-[#7A564D] text-xs cursor-pointer"
                  >
                    cancel
                  </button>
                </div>
              </form>
            ) : (
              <div>
                <h3 className="font-editorial text-2xl font-bold text-[#4E342E]">
                  {activeStar.title}
                </h3>
                <p className="mt-2 font-hand text-2xl text-[#5D413A] leading-relaxed">
                  {activeStar.note}
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      )}

      {/* Add / Reset Star Controls */}
      <div className="flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setIsAdding((v) => !v)}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FFFDF8]/95 hover:bg-[#FADADD] border border-[#ECC6D1] text-xs font-medium text-[#4E342E] cursor-pointer transition-colors"
        >
          {isAdding ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5 text-[#B6243B]" />}
          <span>{isAdding ? 'close star form' : 'add your own memory star ✨'}</span>
        </button>

        {stars.length !== birthdayConfig.universeSecret.stars.length && (
          <button
            type="button"
            onClick={resetStars}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#3A2454]/80 hover:bg-[#4F3270] border border-[#7E5FA3] text-xs text-[#FCE6EE] cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>reset stars</span>
          </button>
        )}
      </div>

      {/* Add Custom Star Modal/Form */}
      <AnimatePresence>
        {isAdding && (
          <motion.form
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            onSubmit={handleAddStar}
            className="max-w-lg mx-auto bg-[#FFFDF8] border-2 border-[#EBC6D1] rounded-2xl p-5 space-y-3 text-left scrapbook-shadow"
          >
            <p className="font-hand text-2xl text-[#B6243B]">
              add a new memory star to Mahitha&apos;s sky ✨
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder="star title (e.g., Late Night Laughs)"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] text-sm text-[#4E342E]"
              />
              <input
                type="text"
                placeholder="tag (e.g., inside joke)"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] text-sm text-[#4E342E]"
              />
            </div>
            <textarea
              rows={3}
              required
              placeholder="write your real memory, joke, or wish for her..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] font-hand text-xl text-[#4E342E]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-semibold cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>pin star to sky</span>
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Next Stage CTA */}
      <div className="text-center pt-2">
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FBE2AE] hover:bg-[#F7D488] text-[#4E342E] text-sm font-semibold shadow-md cursor-pointer transition-colors"
        >
          <span>continue through the universe ✨</span>
        </button>
      </div>
    </div>
  );
};
