import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Check, Pencil, Plus, RotateCcw, Trash2, Upload, X } from 'lucide-react';
import {
  birthdayConfig,
  type MemoryPhoto,
  type StickerType,
  type TapeStyle,
} from '../config/birthdayConfig';
import { ScrapbookSticker, WashiTape } from './ScrapbookDecorations';
import { resizeImageToDataUrl } from '../utils/imageUtils';
import { ShinchanCharacter } from './shinchan/ShinchanCharacter';

const STORAGE_KEY = 'mahitha_scrapbook_memories_v1';

const TAPE_OPTIONS: { value: TapeStyle; label: string }[] = [
  { value: 'gingham-pink', label: 'Pink Gingham' },
  { value: 'lavender-stripe', label: 'Lavender Stripe' },
  { value: 'cream-lace', label: 'Cream Dot' },
  { value: 'cherry-dots', label: 'Cherry Polka' },
  { value: 'peach-check', label: 'Peach Check' },
  { value: 'mint-butter', label: 'Butter Ribbon' },
];

const STICKER_OPTIONS: StickerType[] = [
  'heart',
  'daisy',
  'bow',
  'butterfly',
  'cherry',
  'sparkle',
];

export const MemoriesGallery: React.FC = () => {
  const [memories, setMemories] = useState<MemoryPhoto[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as MemoryPhoto[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback gracefully to config defaults
    }
    return birthdayConfig.memories.items;
  });

  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [selectedMemory, setSelectedMemory] = useState<MemoryPhoto | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [captionDraft, setCaptionDraft] = useState('');

  // Upload form state
  const [newPhotoPreview, setNewPhotoPreview] = useState<string | null>(null);
  const [newCaption, setNewCaption] = useState('');
  const [newDateLabel, setNewDateLabel] = useState('sweet memory ♡');
  const [newTape, setNewTape] = useState<TapeStyle>('gingham-pink');
  const [newSticker, setNewSticker] = useState<StickerType>('heart');
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const replaceInputRef = useRef<HTMLInputElement>(null);
  const replaceTargetIdRef = useRef<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    } catch {
      // Ignore storage quota issues silently while keeping session state intact
    }
  }, [memories]);

  useEffect(() => {
    if (!isUploadOpen && !selectedMemory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsUploadOpen(false);
        setSelectedMemory(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isUploadOpen, selectedMemory]);

  const handleFileSelect = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please pick an image file (JPG, PNG, WEBP, etc.).');
      return;
    }
    setUploadError(null);
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setNewPhotoPreview(dataUrl);
    } catch {
      setUploadError('Could not load that image. Please try another picture.');
    }
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoPreview) {
      setUploadError('Please choose a photo first ♡');
      return;
    }
    const rotations = [-3.1, 2.4, -2.1, 3.0, -1.6, 2.2];
    const item: MemoryPhoto = {
      id: `user-${Date.now()}`,
      src: newPhotoPreview,
      caption: newCaption.trim() || 'a special memory with Sista ♡',
      dateLabel: newDateLabel.trim() || 'forever',
      rotation: rotations[memories.length % rotations.length],
      tapeStyle: newTape,
      sticker: newSticker,
      isUserUploaded: true,
    };
    setMemories((prev) => [...prev, item]);
    setNewPhotoPreview(null);
    setNewCaption('');
    setNewDateLabel('sweet memory ♡');
    setIsUploadOpen(false);
  };

  const triggerReplacePhoto = (id: string) => {
    replaceTargetIdRef.current = id;
    replaceInputRef.current?.click();
  };

  const handleReplaceFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = replaceTargetIdRef.current;
    e.target.value = '';
    if (!file || !targetId || !file.type.startsWith('image/')) return;
    const dataUrl = await resizeImageToDataUrl(file);
    setMemories((prev) =>
      prev.map((m) => (m.id === targetId ? { ...m, src: dataUrl, isUserUploaded: true } : m))
    );
    if (selectedMemory?.id === targetId) {
      setSelectedMemory((prev) => (prev ? { ...prev, src: dataUrl, isUserUploaded: true } : null));
    }
  };

  const startEditingCaption = (item: MemoryPhoto) => {
    setEditingId(item.id);
    setCaptionDraft(item.caption);
  };

  const saveCaption = (id: string) => {
    const trimmed = captionDraft.trim();
    if (trimmed) {
      setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, caption: trimmed } : m)));
      if (selectedMemory?.id === id) {
        setSelectedMemory((prev) => (prev ? { ...prev, caption: trimmed } : null));
      }
    }
    setEditingId(null);
  };

  const deleteMemory = (id: string) => {
    setMemories((prev) => prev.filter((m) => m.id !== id));
    if (selectedMemory?.id === id) setSelectedMemory(null);
  };

  const resetToDefaults = () => {
    setMemories(birthdayConfig.memories.items);
    window.localStorage.removeItem(STORAGE_KEY);
  };

  const hasCustomEdits =
    memories.length !== birthdayConfig.memories.items.length ||
    memories.some((m, i) => m.isUserUploaded || m.caption !== birthdayConfig.memories.items[i]?.caption);

  return (
    <section id="memories" className="relative py-2 sm:py-3 px-1 sm:px-2 max-w-5xl mx-auto">
      {/* Hidden input for replacing any existing Polaroid's photo directly */}
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        onChange={handleReplaceFileChange}
        className="hidden"
        aria-label="Replace polaroid photo"
      />

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-2xl mx-auto mb-5"
      >
        <div className="flex items-center justify-center gap-2 mb-1">
          <ShinchanCharacter pose="excited" animateMode="bounce" className="w-14 h-16" />
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#FADADD] text-[#92162B] text-xs tracking-[0.2em] uppercase font-semibold">
            our little memories
          </span>
        </div>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#4E342E]">
          {birthdayConfig.memories.title}
        </h2>
        <p className="mt-1.5 font-serif italic text-base sm:text-lg text-[#7A564D]">
          {birthdayConfig.memories.subtitle}
        </p>

        {/* Action Toolbar */}
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
          <motion.button
            type="button"
            onClick={() => setIsUploadOpen(true)}
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-sm font-medium shadow-md cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>upload your own photo</span>
          </motion.button>

          {hasCustomEdits && (
            <button
              type="button"
              onClick={resetToDefaults}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#FFFDF8] border border-[#E4C9C0] hover:bg-[#FCECF0] text-[#7A564D] text-xs font-medium cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>reset placeholders</span>
            </button>
          )}
        </div>
      </motion.div>

      {/* Polaroid Scrapbook Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 px-2">
        {memories.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 20, rotate: item.rotation }}
            whileInView={{ opacity: 1, y: 0, rotate: item.rotation }}
            viewport={{ once: true, amount: 0.15 }}
            whileHover={{ rotate: 0, y: -6, scale: 1.02 }}
            transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.25) }}
            className="group relative bg-[#FFFDF8] p-3 pb-5 rounded-[4px] border border-[#EADAD2] scrapbook-shadow"
          >
            {/* Washi Tape */}
            <WashiTape
              styleVariant={item.tapeStyle}
              className="absolute -top-3.5 left-1/2 -translate-x-1/2 -rotate-2 z-10"
            />

            {/* Corner Scrapbook Sticker */}
            <div className="absolute -bottom-3 -right-2 z-10 transform rotate-6 transition-transform group-hover:scale-110">
              <ScrapbookSticker type={item.sticker} className="w-10 h-10" />
            </div>

            {/* Polaroid Image Frame */}
            <div className="relative aspect-square overflow-hidden bg-[#FAF2E6] border border-[#EFE3DC]">
              <button
                type="button"
                onClick={() => setSelectedMemory(item)}
                className="w-full h-full block cursor-pointer focus:outline-none"
                aria-label={`View polaroid: ${item.caption}`}
              >
                <img
                  src={item.src}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </button>

              {/* Quick Photo Actions Overlay */}
              <div className="absolute top-2 right-2 flex items-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => triggerReplacePhoto(item.id)}
                  title="Replace this photo"
                  className="p-2 rounded-full bg-[#FFFDF8]/92 text-[#4E342E] hover:text-[#B6243B] shadow-sm cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
                {item.isUserUploaded && memories.length > 1 && (
                  <button
                    type="button"
                    onClick={() => deleteMemory(item.id)}
                    title="Remove photo"
                    className="p-2 rounded-full bg-[#FFFDF8]/92 text-[#4E342E] hover:text-[#B6243B] shadow-sm cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Handwritten Caption & Date */}
            <div className="mt-4 px-1">
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-[#A27F75] mb-1">
                <span>{item.dateLabel}</span>
                {editingId !== item.id && (
                  <button
                    type="button"
                    onClick={() => startEditingCaption(item)}
                    className="inline-flex items-center gap-1 text-[10px] hover:text-[#B6243B] cursor-pointer"
                    title="Edit caption"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>edit</span>
                  </button>
                )}
              </div>

              {editingId === item.id ? (
                <div className="flex items-center gap-1.5 mt-1">
                  <input
                    type="text"
                    value={captionDraft}
                    onChange={(e) => setCaptionDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveCaption(item.id);
                      if (e.key === 'Escape') setEditingId(null);
                    }}
                    className="w-full px-2.5 py-1 text-base font-hand bg-[#FCECF0] border border-[#E5B8C4] rounded-md focus:outline-none focus:border-[#B6243B]"
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => saveCaption(item.id)}
                    className="p-1.5 rounded-md bg-[#B6243B] text-white cursor-pointer"
                    aria-label="Save caption"
                  >
                    <Check className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <p className="font-hand text-2xl text-[#4E342E] leading-snug min-h-[2.2rem]">
                  {item.caption}
                </p>
              )}
            </div>
          </motion.article>
        ))}
      </div>

      {/* Upload Photo Modal */}
      <AnimatePresence>
        {isUploadOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#4E342E]/45 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setIsUploadOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 18, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 18, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#FFFDF8] border-2 border-[#ECC8D1] rounded-3xl p-6 sm:p-7 scrapbook-shadow-lg max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setIsUploadOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full bg-[#FCECF0] text-[#7A564D] hover:text-[#B6243B] cursor-pointer"
                aria-label="Close upload dialog"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="font-editorial text-2xl font-bold text-[#4E342E]">
                pin a new memory ♡
              </h3>
              <p className="text-sm text-[#7A564D] mt-1">
                add a favorite picture for Mahitha&apos;s scrapbook wall
              </p>

              <form onSubmit={handleAddMemory} className="mt-5 space-y-4">
                {/* Dropzone */}
                <label
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDragging(true);
                  }}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDragging(false);
                    handleFileSelect(e.dataTransfer.files[0]);
                  }}
                  className={`block rounded-2xl border-2 border-dashed p-5 text-center cursor-pointer transition-colors ${
                    isDragging
                      ? 'border-[#B6243B] bg-[#FADADD]/40'
                      : 'border-[#E5B8C4] bg-[#FCECF0]/60 hover:bg-[#FCECF0]'
                  }`}
                >
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileSelect(e.target.files?.[0])}
                    className="hidden"
                  />
                  {newPhotoPreview ? (
                    <div className="space-y-2">
                      <img
                        src={newPhotoPreview}
                        alt="Uploaded memory preview"
                        className="w-44 h-44 object-cover mx-auto rounded-lg border-4 border-white shadow-sm"
                      />
                      <span className="inline-block text-xs text-[#92162B] underline">
                        click to pick a different photo
                      </span>
                    </div>
                  ) : (
                    <div className="py-4 flex flex-col items-center gap-2 text-[#7A564D]">
                      <Upload className="w-7 h-7 text-[#B6243B]" />
                      <span className="text-sm font-medium">
                        click to browse or drop a photo here
                      </span>
                      <span className="text-xs text-[#9C7A71]">JPG, PNG, or WEBP</span>
                    </div>
                  )}
                </label>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#7A564D] font-semibold mb-1">
                    Handwritten Caption
                  </label>
                  <input
                    type="text"
                    value={newCaption}
                    onChange={(e) => setNewCaption(e.target.value)}
                    placeholder="e.g. laughing until we cried, sista ♡"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#FDF9F3] border border-[#E6CFC7] font-hand text-xl focus:outline-none focus:border-[#B6243B]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#7A564D] font-semibold mb-1">
                      Little Tag
                    </label>
                    <input
                      type="text"
                      value={newDateLabel}
                      onChange={(e) => setNewDateLabel(e.target.value)}
                      placeholder="summer 2026"
                      className="w-full px-3 py-2 rounded-xl bg-[#FDF9F3] border border-[#E6CFC7] text-sm focus:outline-none focus:border-[#B6243B]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-[#7A564D] font-semibold mb-1">
                      Washi Tape
                    </label>
                    <select
                      value={newTape}
                      onChange={(e) => setNewTape(e.target.value as TapeStyle)}
                      className="w-full px-3 py-2 rounded-xl bg-[#FDF9F3] border border-[#E6CFC7] text-sm focus:outline-none focus:border-[#B6243B]"
                    >
                      {TAPE_OPTIONS.map((t) => (
                        <option key={t.value} value={t.value}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#7A564D] font-semibold mb-1.5">
                    Corner Sticker
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {STICKER_OPTIONS.map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setNewSticker(st)}
                        className={`p-1.5 rounded-xl border transition-all cursor-pointer ${
                          newSticker === st
                            ? 'bg-[#FADADD] border-[#B6243B] scale-105'
                            : 'bg-[#FDF9F3] border-[#E8D5CB]'
                        }`}
                        title={st}
                      >
                        <ScrapbookSticker type={st} className="w-7 h-7" />
                      </button>
                    ))}
                  </div>
                </div>

                {uploadError && (
                  <p className="text-xs text-[#B6243B] font-medium">{uploadError}</p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-white font-medium shadow-md cursor-pointer transition-colors"
                >
                  pin to scrapbook ♡
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox Modal for Inspecting / Editing a Polaroid */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 bg-[#4E342E]/55 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full bg-[#FFFDF8] p-4 pb-6 rounded-md border border-[#E8D5CB] scrapbook-shadow-lg"
            >
              <WashiTape
                styleVariant={selectedMemory.tapeStyle}
                className="absolute -top-3.5 left-1/2 -translate-x-1/2"
              />
              <button
                type="button"
                onClick={() => setSelectedMemory(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[#FFFDF8]/90 text-[#4E342E] hover:text-[#B6243B] shadow-sm cursor-pointer"
                aria-label="Close photo preview"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="aspect-square bg-[#FAF2E6] overflow-hidden rounded-xs">
                <img
                  src={selectedMemory.src}
                  alt={selectedMemory.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="mt-4 flex items-start justify-between gap-3 px-1">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#9C7A71]">
                    {selectedMemory.dateLabel}
                  </span>
                  <p className="font-hand text-2xl sm:text-3xl text-[#4E342E] leading-snug">
                    {selectedMemory.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => triggerReplacePhoto(selectedMemory.id)}
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] text-xs font-medium cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>swap</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
