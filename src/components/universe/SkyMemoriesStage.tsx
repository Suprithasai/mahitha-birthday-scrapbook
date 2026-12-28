import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Pencil, Plus, RotateCcw, Sparkles, Star, X } from 'lucide-react';
import { birthdayConfig } from '../../config/birthdayConfig';
import { ScrapbookSticker } from '../ScrapbookDecorations';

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
  sm: 'w-6 h-6 sm:w-7 sm:h-7',
  md: 'w-8 h-8 sm:w-9 sm:h-9',
  lg: 'w-9 h-9 sm:w-10 sm:h-10',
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

  const [selectedStarId, setSelectedStarId] = useState<string>(() => stars[0]?.id || '');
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
    <div className="space-y-3 w-full max-w-4xl mx-auto">
      <div className="text-center">
        <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FFFDF8]">
          Tap Any Glowing Star, Madhu
        </h2>
        <p className="font-serif italic text-xs sm:text-sm text-[#EAD6E8]">
          every star holds a wish, a reason you&apos;re loved, or your own added memory
        </p>
      </div>

      {/* Side-by-Side Constellation Sky & Handwritten Note Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        {/* Left Starry Canvas */}
        <div className="lg:col-span-7 relative h-[215px] sm:h-[265px] w-full rounded-[24px] border border-[#9E7EC6]/60 bg-gradient-to-b from-[#170F29]/95 via-[#2B1945]/95 to-[#4A2552]/95 overflow-hidden shadow-lg">
          {[
            { left: '8%', top: '14%' },
            { left: '22%', top: '42%' },
            { left: '40%', top: '12%' },
            { left: '58%', top: '38%' },
            { left: '78%', top: '16%' },
            { left: '90%', top: '46%' },
            { left: '14%', top: '68%' },
            { left: '62%', top: '84%' },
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

          {stars.map((star, idx) => {
            const isSelected = activeStar?.id === star.id;
            return (
              <motion.button
                key={star.id}
                type="button"
                onClick={() => handleSelectStar(star)}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                animate={{ y: [-2, 2, -2] }}
                transition={{ duration: 3.2 + (idx % 3) * 0.7, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.2 }}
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
                      ? 'bg-[#FFE4A3]/35 ring-2 ring-[#FFE4A3] shadow-[0_0_20px_rgba(255,228,163,0.95)]'
                      : 'bg-white/10 hover:bg-[#FFE4A3]/25 shadow-[0_0_10px_rgba(255,228,163,0.5)]'
                  }`}
                >
                  <Star
                    className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                      isSelected
                        ? 'text-[#FFE28A] fill-[#FFE28A]'
                        : 'text-[#FBE2AE] fill-[#FBE2AE]/80'
                    }`}
                  />
                </span>
                <span className="mt-0.5 px-1.5 py-0.5 rounded-full bg-[#190F2A]/85 text-[9px] text-[#FCE6EE] whitespace-nowrap">
                  {star.title}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Right Selected Star Card */}
        <div className="lg:col-span-5 flex flex-col justify-center">
          {activeStar && (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStar.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="relative bg-[#FFFDF8] border border-[#ECC6D1] rounded-2xl shadow-lg p-4 sm:p-5 text-left h-full max-h-[265px] overflow-y-auto"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EFE9FB] text-[#60448F] text-[10px] uppercase tracking-[0.16em] font-semibold">
                    {activeStar.category}
                  </span>

                  {!isEditing && (
                    <button
                      type="button"
                      onClick={startEditing}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] text-xs font-medium cursor-pointer transition-colors"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>edit star note</span>
                    </button>
                  )}
                </div>

                {isEditing ? (
                  <form onSubmit={saveEdit} className="space-y-2 mt-1">
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      aria-label="Star title"
                      className="w-full px-3 py-1.5 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] text-sm font-semibold text-[#4E342E]"
                    />
                    <textarea
                      rows={3}
                      value={editNote}
                      onChange={(e) => setEditNote(e.target.value)}
                      aria-label="Star handwritten note"
                      className="w-full px-3 py-1.5 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] font-hand text-lg text-[#4E342E]"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-[#B6243B] text-[#FFFDF8] text-xs font-medium cursor-pointer"
                      >
                        <Check className="w-3 h-3" />
                        <span>save note</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-3 py-1 rounded-full bg-[#FAF2E6] text-[#7A564D] text-xs cursor-pointer"
                      >
                        cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div>
                    <h3 className="font-editorial text-xl font-bold text-[#4E342E]">
                      {activeStar.title}
                    </h3>
                    <p className="mt-1.5 font-hand text-xl text-[#5D413A] leading-snug">
                      {activeStar.note}
                    </p>
                  </div>
                )}

                <div className="mt-3 flex justify-end">
                  <ScrapbookSticker type="sparkle" className="w-7 h-7" />
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Bottom Controls Row */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => setIsAdding(true)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/95 hover:bg-[#FADADD] border border-[#ECC6D1] text-xs font-medium text-[#4E342E] cursor-pointer transition-colors"
        >
          <Plus className="w-3.5 h-3.5 text-[#B6243B]" />
          <span>add your own memory star ✨</span>
        </button>

        {stars.length !== birthdayConfig.universeSecret.stars.length && (
          <button
            type="button"
            onClick={resetStars}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#3A2454]/85 hover:bg-[#4F3270] border border-[#7E5FA3] text-xs text-[#FCE6EE] cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3 h-3" />
            <span>reset stars</span>
          </button>
        )}

        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-1.5 px-5 py-1.5 rounded-full bg-[#FBE2AE] hover:bg-[#F7D488] text-[#4E342E] text-xs sm:text-sm font-semibold shadow-md cursor-pointer transition-colors"
        >
          <span>continue through the universe ✨</span>
        </button>
      </div>

      {/* Add Star Modal */}
      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAdding(false)}
            className="fixed inset-0 z-50 bg-[#140B24]/70 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              onSubmit={handleAddStar}
              className="relative max-w-md w-full bg-[#FFFDF8] border-2 border-[#EBC6D1] rounded-3xl p-5 sm:p-6 space-y-3 text-left scrapbook-shadow-lg"
            >
              <button
                type="button"
                onClick={() => setIsAdding(false)}
                aria-label="Close star form"
                className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-[#FCECF0] text-[#7A564D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
