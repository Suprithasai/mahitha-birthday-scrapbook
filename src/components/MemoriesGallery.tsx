import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  birthdayConfig,
  type MemoryPhoto,
  type StickerType,
  type TapeStyle,
} from '../config/birthdayConfig';
import { ScrapbookSticker, WashiTape } from './ScrapbookDecorations';
import { resizeImageToDataUrl } from '../utils/imageUtils';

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
  const stripRef = useRef<HTMLDivElement>(null);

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

  const scrollStrip = (dir: -1 | 1) => {
    const el = stripRef.current;
    if (el && typeof el.scrollBy === 'function') {
      el.scrollBy({ left: dir * 240, behavior: 'smooth' });
    }
  };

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
    const rotations = [-2.6, 2.1, -1.8, 2.5, -1.4, 1.9];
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
    <section
      id="memories"
      className="relative w-full max-w-5xl mx-auto rounded-[28px] border border-white/85 story-glass px-4 py-4 sm:px-7 sm:py-5"
    >
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        onChange={handleReplaceFileChange}
        className="hidden"
        aria-label="Replace polaroid photo"
      />

      {/* Compact Section Header + Upload Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 mb-3">
        <div className="text-center sm:text-left">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#4E342E] leading-tight">
            {birthdayConfig.memories.title}
          </h2>
          <p className="font-serif italic text-xs sm:text-sm text-[#7A564D]">
            swipe or scroll sideways · tap any photo to zoom, edit, or swap
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
          <motion.button
            type="button"
            onClick={() => setIsUploadOpen(true)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-medium shadow-sm cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>upload your own photo</span>
          </motion.button>

          {hasCustomEdits && (
            <button
              type="button"
              onClick={resetToDefaults}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white/85 border border-[#E4C9C0] hover:bg-[#FCECF0] text-[#7A564D] text-xs font-medium cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>reset placeholders</span>
            </button>
          )}
        </div>
      </div>

      {/* Zero-Vertical-Scroll Horizontal Polaroid Filmstrip */}
      <div className="relative">
        <button
          type="button"
          onClick={() => scrollStrip(-1)}
          aria-label="Scroll polaroids left"
          className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-[#FADADD] border border-[#EBC6D1] items-center justify-center text-[#4E342E] shadow-md cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => scrollStrip(1)}
          aria-label="Scroll polaroids right"
          className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-2 z-20 w-8 h-8 rounded-full bg-white/90 hover:bg-[#FADADD] border border-[#EBC6D1] items-center justify-center text-[#4E342E] shadow-md cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div
          ref={stripRef}
          data-horizontal-scroll="true"
          className="flex items-stretch gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar py-3 px-2"
        >
          {memories.map((item) => (
            <motion.article
              key={item.id}
              whileHover={{ rotate: 0, y: -4, scale: 1.02 }}
              style={{ rotate: item.rotation }}
              className="group relative w-[186px] sm:w-[208px] shrink-0 snap-center bg-[#FFFDF8] p-2.5 pb-3.5 rounded-lg border border-[#EADAD2] scrapbook-shadow transition-transform"
            >
              <WashiTape
                styleVariant={item.tapeStyle}
                className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 z-10 scale-90"
              />

              <div className="absolute -bottom-2.5 -right-2 z-10 transform rotate-6">
                <ScrapbookSticker type={item.sticker} className="w-8 h-8" />
              </div>

              <div className="relative h-[150px] sm:h-[168px] overflow-hidden bg-[#FAF2E6] border border-[#EFE3DC] rounded-xs">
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

                <div className="absolute top-1.5 right-1.5 flex items-center gap-1 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                  <button
                    type="button"
                    onClick={() => triggerReplacePhoto(item.id)}
                    title="Replace this photo"
                    className="p-1.5 rounded-full bg-white/92 text-[#4E342E] hover:text-[#B6243B] shadow-sm cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                  {item.isUserUploaded && memories.length > 1 && (
                    <button
                      type="button"
                      onClick={() => deleteMemory(item.id)}
                      title="Remove photo"
                      className="p-1.5 rounded-full bg-white/92 text-[#4E342E] hover:text-[#B6243B] shadow-sm cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-2.5 px-0.5">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.16em] text-[#A27F75]">
                  <span>{item.dateLabel}</span>
                  {editingId !== item.id && (
                    <button
                      type="button"
                      onClick={() => startEditingCaption(item)}
                      className="inline-flex items-center gap-0.5 text-[10px] hover:text-[#B6243B] cursor-pointer"
                      title="Edit caption"
                    >
                      <Pencil className="w-2.5 h-2.5" />
                      <span>edit</span>
                    </button>
                  )}
                </div>

                {editingId === item.id ? (
                  <div className="flex items-center gap-1 mt-1">
                    <input
                      type="text"
                      value={captionDraft}
                      onChange={(e) => setCaptionDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveCaption(item.id);
                        if (e.key === 'Escape') setEditingId(null);
                      }}
                      className="w-full px-2 py-0.5 text-sm font-hand bg-[#FCECF0] border border-[#E5B8C4] rounded-md focus:outline-none focus:border-[#B6243B]"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => saveCaption(item.id)}
                      className="p-1 rounded-md bg-[#B6243B] text-white cursor-pointer"
                      aria-label="Save caption"
                    >
                      <Check className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <p className="mt-0.5 font-hand text-lg sm:text-xl text-[#4E342E] leading-tight line-clamp-2 min-h-[2.4rem]">
                    {item.caption}
                  </p>
                )}
              </div>
            </motion.article>
          ))}
        </div>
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
              className="relative w-full max-w-md bg-[#FFFDF8] border-2 border-[#ECC8D1] rounded-3xl p-6 sm:p-7 scrapbook-shadow-lg max-h-[90dvh] overflow-y-auto"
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
                        className="w-40 h-40 object-cover mx-auto rounded-lg border-4 border-white shadow-sm"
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

      {/* Lightbox Modal for Inspecting a Polaroid */}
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
