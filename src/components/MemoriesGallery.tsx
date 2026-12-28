import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Pencil,
  Play,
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
const SLIDESHOW_INTERVAL_MS = 3400;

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

  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHoveringCamera, setIsHoveringCamera] = useState(false);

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

  const safeActiveIndex =
    memories.length > 0 ? ((activeIndex % memories.length) + memories.length) % memories.length : 0;
  const activeMemory = memories[safeActiveIndex] ?? birthdayConfig.memories.items[0];

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
    } catch {
      // Ignore storage quota issues silently while keeping session state intact
    }
  }, [memories]);

  // Auto-cycle photos one after another inside the Nikon camera LCD screen
  useEffect(() => {
    if (
      !isAutoPlaying ||
      isHoveringCamera ||
      isUploadOpen ||
      Boolean(selectedMemory) ||
      Boolean(editingId) ||
      memories.length <= 1
    ) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % memories.length);
    }, SLIDESHOW_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [isAutoPlaying, isHoveringCamera, isUploadOpen, selectedMemory, editingId, memories.length]);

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

  const stepPhoto = (dir: -1 | 1) => {
    if (memories.length <= 1) return;
    setActiveIndex((prev) => (prev + dir + memories.length) % memories.length);
  };

  const handleFileSelect = async (file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please pick a JPG, PNG, or WEBP image file.');
      return;
    }
    setUploadError(null);
    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setNewPhotoPreview(dataUrl);
    } catch {
      setUploadError('Could not read that photo. Please try another file.');
    }
  };

  const handleAddMemory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPhotoPreview) {
      setUploadError('Pick a photo first so we can view it inside the camera ♡');
      return;
    }

    const nextMemory: MemoryPhoto = {
      id: `mem-${Date.now()}`,
      src: newPhotoPreview,
      caption: newCaption.trim() || 'favorite memory together ♡',
      dateLabel: newDateLabel.trim() || '2027',
      rotation: (memories.length % 2 === 0 ? -1 : 1) * ((memories.length % 3) + 1.2),
      tapeStyle: newTape,
      sticker: newSticker,
      isUserUploaded: true,
    };

    const nextList = [nextMemory, ...memories];
    setMemories(nextList);
    setActiveIndex(0);
    setIsUploadOpen(false);
    setNewPhotoPreview(null);
    setNewCaption('');
    setNewDateLabel('sweet memory ♡');
    setUploadError(null);
  };

  const triggerReplacePhoto = (id: string) => {
    replaceTargetIdRef.current = id;
    replaceInputRef.current?.click();
  };

  const handleReplaceFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const targetId = replaceTargetIdRef.current;
    e.target.value = '';
    if (!file || !targetId) return;

    try {
      const dataUrl = await resizeImageToDataUrl(file);
      setMemories((prev) =>
        prev.map((m) => (m.id === targetId ? { ...m, src: dataUrl, isUserUploaded: true } : m))
      );
      if (selectedMemory?.id === targetId) {
        setSelectedMemory((prev) => (prev ? { ...prev, src: dataUrl, isUserUploaded: true } : null));
      }
    } catch {
      // Fail gracefully without interrupting interaction
    }
  };

  const startEditCaption = (memory: MemoryPhoto, idx: number) => {
    setActiveIndex(idx);
    setEditingId(memory.id);
    setCaptionDraft(memory.caption);
  };

  const saveEditCaption = (id: string) => {
    const clean = captionDraft.trim();
    if (clean) {
      setMemories((prev) => prev.map((m) => (m.id === id ? { ...m, caption: clean } : m)));
      if (selectedMemory?.id === id) {
        setSelectedMemory((prev) => (prev ? { ...prev, caption: clean } : null));
      }
    }
    setEditingId(null);
  };

  const handleDeleteMemory = (id: string) => {
    if (memories.length <= 1) return;
    setMemories((prev) => {
      const filtered = prev.filter((m) => m.id !== id);
      if (safeActiveIndex >= filtered.length) {
        setActiveIndex(Math.max(0, filtered.length - 1));
      }
      return filtered;
    });
    if (selectedMemory?.id === id) {
      setSelectedMemory(null);
    }
  };

  const handleResetSamples = () => {
    setMemories(birthdayConfig.memories.items);
    setActiveIndex(0);
    setEditingId(null);
  };

  return (
    <section
      id="memories-section"
      className="relative z-10 h-[calc(100dvh-1rem)] sm:h-[calc(100dvh-2rem)] flex flex-col items-center justify-between px-4 sm:px-14 py-2 sm:py-3 overflow-hidden"
    >
      {/* Hidden Input for Swapping a Photo Directly */}
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/*"
        onChange={handleReplaceFileChange}
        className="hidden"
        aria-label="Replace polaroid photo"
      />

      {/* Top Subtle Burgundy Toolbar */}
      <div className="relative z-30 w-full max-w-3xl flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#47100F]/80 border border-[#F5CBD3]/25 backdrop-blur-sm font-hand text-lg sm:text-xl text-[#FFF6ED] shadow-sm">
          {birthdayConfig.memories.title}
        </span>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIsUploadOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F8DADF] hover:bg-white text-[#6B1D1B] text-xs font-semibold shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Upload Your Own Photo
          </button>

          <button
            type="button"
            onClick={handleResetSamples}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#47100F]/75 hover:bg-[#5B1615] text-[#F5CBD3] border border-[#F5CBD3]/25 text-xs transition-colors cursor-pointer"
            title="Reset placeholders"
            aria-label="Reset placeholders"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Centerpiece Camera Collage matching Reference Layout */}
      <div className="relative z-20 flex-1 w-full flex items-center justify-center min-h-0 py-10 sm:py-12">
        <div
          className="relative w-[min(80vw,420px)] sm:w-[min(64vw,470px)] md:w-[min(54vw,500px)] aspect-[3840/2397] select-none"
          onMouseEnter={() => setIsHoveringCamera(true)}
          onMouseLeave={() => setIsHoveringCamera(false)}
        >
          {/* Back Layer: Crumpled Parchment & Vintage Watercolor Envelope */}
          <motion.img
            src="/stickers/vintage-envelope-backdrop.webp"
            alt=""
            aria-hidden="true"
            animate={{ rotate: [0, 0.7, 0, -0.5, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[51%] w-[102%] max-w-none drop-shadow-[0_18px_28px_rgba(24,5,5,0.48)]"
          />

          {/* Camera LCD Screen Window (Positioned inside exact transparent Nikon bezel aperture) */}
          <button
            type="button"
            onClick={() => setSelectedMemory(activeMemory)}
            aria-label={`View memory: ${activeMemory.caption}`}
            className="group absolute z-10 overflow-hidden bg-[#190808] cursor-pointer focus:outline-none"
            style={{
              left: '8.81%',
              top: '17.86%',
              width: '57.75%',
              height: '70.71%',
            }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeMemory.id}
                src={activeMemory.src}
                alt={activeMemory.caption}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.48, ease: 'easeOut' }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>

            {/* Subtle LCD glass reflection & hover zoom cue */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-black/15 via-transparent to-white/10"
            />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-black/55 text-[#FFF8F0] text-[10px] font-medium backdrop-blur-xs">
              tap to zoom
            </span>
          </button>

          {/* Mid Layer: Deep Maroon Nikon Digital Camera Frame */}
          <img
            src="/stickers/nikon-camera.webp"
            alt="Vintage maroon Nikon digital camera displaying Mahitha's memories"
            className="pointer-events-none relative z-20 w-full h-full object-contain drop-shadow-[0_18px_32px_rgba(24,5,5,0.55)]"
          />

          {/* Interactive Transparent Hardware Control Hotspots on Camera Body */}
          <button
            type="button"
            onClick={() => setIsAutoPlaying((prev) => !prev)}
            aria-label={isAutoPlaying ? 'Pause camera slideshow' : 'Play camera slideshow'}
            title={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
            className="absolute z-30 rounded-md cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F7D7DF]"
            style={{ left: '76%', top: '42%', width: '7.5%', height: '9%' }}
          />
          <button
            type="button"
            onClick={() => stepPhoto(-1)}
            aria-label="Previous memory"
            title="Previous photo"
            className="absolute z-30 rounded-full cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F7D7DF]"
            style={{ left: '72.5%', top: '57%', width: '6.5%', height: '16%' }}
          />
          <button
            type="button"
            onClick={() => setSelectedMemory(activeMemory)}
            aria-label="Inspect current memory"
            title="Open full view"
            className="absolute z-30 rounded-full cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F7D7DF]"
            style={{ left: '79%', top: '59%', width: '5.5%', height: '12%' }}
          />
          <button
            type="button"
            onClick={() => stepPhoto(1)}
            aria-label="Next memory"
            title="Next photo"
            className="absolute z-30 rounded-full cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F7D7DF]"
            style={{ left: '84.5%', top: '57%', width: '6.5%', height: '16%' }}
          />
          {memories.length > 1 && (
            <button
              type="button"
              onClick={() => handleDeleteMemory(activeMemory.id)}
              aria-label="Delete active memory"
              title="Remove current photo"
              className="absolute z-30 rounded-full cursor-pointer focus-visible:ring-2 focus-visible:ring-[#F7D7DF]"
              style={{ left: '85%', top: '79%', width: '7%', height: '10%' }}
            />
          )}

          {/* Front Layer: 5 4K .webp Scrapbook Collage Stickers */}
          <motion.img
            src="/stickers/burgundy-peony.webp"
            alt=""
            aria-hidden="true"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute z-[25] -left-[10%] -top-[5%] w-[31%] drop-shadow-[0_10px_18px_rgba(24,5,5,0.45)]"
          />

          <motion.img
            src="/stickers/crimson-hearts.webp"
            alt=""
            aria-hidden="true"
            animate={{ y: [0, -4, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute z-[25] right-[11%] -top-[23%] w-[16%] drop-shadow-[0_8px_14px_rgba(24,5,5,0.38)]"
          />

          <motion.img
            src="/stickers/disco-ball.webp"
            alt=""
            aria-hidden="true"
            animate={{ rotate: [0, 6, 0, -4, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute z-[25] -right-[7%] -top-[9%] w-[20.5%] drop-shadow-[0_10px_18px_rgba(24,5,5,0.42)]"
          />

          <motion.img
            src="/stickers/white-swan.webp"
            alt=""
            aria-hidden="true"
            animate={{ y: [0, -5, 0, -2, 0], rotate: [0, -2, 0.8, -1.2, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute z-[25] -left-[11%] bottom-[2%] w-[34%] drop-shadow-[0_12px_20px_rgba(24,5,5,0.45)]"
          />

          <motion.img
            src="/stickers/white-lily.webp"
            alt=""
            aria-hidden="true"
            animate={{ y: [0, 3, 0], rotate: [0, -1.5, 0] }}
            transition={{ duration: 7.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute z-[25] -right-[8%] -bottom-[9%] w-[24.5%] drop-shadow-[0_10px_18px_rgba(24,5,5,0.42)]"
          />
        </div>
      </div>

      {/* Bottom Compact Caption Bar & Mini Film-Roll Strip */}
      <div className="relative z-30 w-full max-w-2xl flex flex-col items-center gap-2 pb-1">
        {/* Active Caption + Playback Controls */}
        <div className="w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-[#47100F]/82 border border-[#F5CBD3]/25 backdrop-blur-sm shadow-md">
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => stepPhoto(-1)}
              className="p-1.5 rounded-full bg-[#6B1D1B] hover:bg-[#822623] text-[#FFF6ED] transition-colors cursor-pointer"
              aria-label="Previous slide photo"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setIsAutoPlaying((prev) => !prev)}
              className="p-1.5 rounded-full bg-[#6B1D1B] hover:bg-[#822623] text-[#F8DADF] transition-colors cursor-pointer"
              aria-label={isAutoPlaying ? 'Pause slideshow' : 'Play slideshow'}
            >
              {isAutoPlaying ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => stepPhoto(1)}
              className="p-1.5 rounded-full bg-[#6B1D1B] hover:bg-[#822623] text-[#FFF6ED] transition-colors cursor-pointer"
              aria-label="Next slide photo"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex-1 min-w-0 text-center">
            {editingId === activeMemory.id ? (
              <div className="flex items-center justify-center gap-1.5">
                <input
                  type="text"
                  value={captionDraft}
                  onChange={(e) => setCaptionDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') saveEditCaption(activeMemory.id);
                    if (e.key === 'Escape') setEditingId(null);
                  }}
                  className="w-full max-w-xs px-2.5 py-1 text-sm bg-[#FFFDF8] text-[#4E342E] border border-[#F5CBD3] rounded-lg focus:outline-none font-hand text-lg"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => saveEditCaption(activeMemory.id)}
                  className="p-1.5 rounded-full bg-[#E66B80] hover:bg-[#B6243B] text-white cursor-pointer"
                  aria-label="Save caption"
                >
                  <Check className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <p className="font-hand text-lg sm:text-xl text-[#FFF8F0] truncate">
                {activeMemory.caption}
              </p>
            )}
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => triggerReplacePhoto(activeMemory.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#6B1D1B] hover:bg-[#822623] text-[#F8DADF] text-[11px] font-medium cursor-pointer transition-colors"
            >
              <Camera className="w-3 h-3" />
              <span className="hidden sm:inline">Swap</span>
            </button>
          </div>
        </div>

        {/* Mini Film-Roll Thumbnail Strip */}
        <div
          data-horizontal-scroll="true"
          className="w-full flex items-center justify-center gap-2 overflow-x-auto no-scrollbar px-2 py-1"
        >
          {memories.map((memory, idx) => {
            const isCurrent = idx === safeActiveIndex;
            return (
              <div
                key={memory.id}
                className={`relative shrink-0 flex items-center gap-1 p-1 rounded-xl border transition-all ${
                  isCurrent
                    ? 'bg-[#FFFDF8]/95 border-[#FFFDF8] shadow-md scale-105'
                    : 'bg-[#47100F]/70 border-[#F5CBD3]/25 hover:bg-[#5B1615]/85'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Select memory: ${memory.dateLabel}`}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg overflow-hidden bg-[#2D0A09] cursor-pointer block"
                >
                  <img
                    src={memory.src}
                    alt=""
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => startEditCaption(memory, idx)}
                  aria-label={`Edit caption ${idx + 1}`}
                  title="Edit caption"
                  className={`p-1 rounded-md cursor-pointer transition-colors ${
                    isCurrent
                      ? 'text-[#6B1D1B] hover:bg-[#FADADD]'
                      : 'text-[#F8DADF] hover:text-white'
                  }`}
                >
                  <Pencil className="w-3 h-3" />
                </button>

                {memories.length > 1 && (
                  <button
                    type="button"
                    onClick={() => handleDeleteMemory(memory.id)}
                    aria-label={`Remove memory ${idx + 1}`}
                    title="Delete"
                    className={`p-1 rounded-md cursor-pointer transition-colors ${
                      isCurrent
                        ? 'text-[#8C4A48] hover:text-[#B6243B]'
                        : 'text-[#E3A9B4] hover:text-white'
                    }`}
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Upload Photo Modal */}
      <AnimatePresence>
        {isUploadOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsUploadOpen(false)}
            className="fixed inset-0 z-50 bg-[#2C0807]/65 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 18, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 18, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-[#FFFDF8] border-2 border-[#ECC8D1] rounded-3xl p-6 sm:p-7 scrapbook-shadow-lg max-h-[90dvh] overflow-y-auto text-[#4E342E]"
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
                add a favorite picture for Mahitha&apos;s camera reel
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

      {/* Lightbox Modal for Inspecting a Memory */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
            className="fixed inset-0 z-50 bg-[#2C0807]/70 backdrop-blur-xs flex items-center justify-center p-4 text-[#4E342E]"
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
                  Swap
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
