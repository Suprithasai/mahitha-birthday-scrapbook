import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Infinity as InfinityIcon,
  Pencil,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { MemoryPhoto, StickerType, TapeStyle } from '../../config/birthdayConfig';
import { resizeImageToDataUrl } from '../../utils/imageUtils';
import { ScrapbookSticker, WashiTape } from '../ScrapbookDecorations';

const INFINITY_STORAGE_KEY = 'mahitha_universe_infinity_photos_v1';
const MAIN_MEMORIES_KEY = 'mahitha_scrapbook_memories_v1';
const SECRET_PHOTO_KEY = 'mahitha_secret_surprise_photo_v1';

export interface InfinityMemoryItem {
  id: string;
  src: string;
  caption: string;
  dateLabel: string;
  tapeStyle: TapeStyle;
  sticker: StickerType;
}

const TAPES: TapeStyle[] = [
  'gingham-pink',
  'lavender-stripe',
  'cream-lace',
  'cherry-dots',
  'peach-check',
  'mint-butter',
];
const STICKERS: StickerType[] = ['heart', 'daisy', 'bow', 'butterfly', 'cherry', 'sparkle'];

/**
 * Loads ONLY real user-uploaded photos (never inventing fake placeholder memories).
 */
function loadRealUploadedPhotos(): InfinityMemoryItem[] {
  try {
    const saved = window.localStorage.getItem(INFINITY_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as InfinityMemoryItem[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // Fallback to checking existing user uploads
  }

  const seeded: InfinityMemoryItem[] = [];
  try {
    const rawMemories = window.localStorage.getItem(MAIN_MEMORIES_KEY);
    if (rawMemories) {
      const parsed = JSON.parse(rawMemories) as MemoryPhoto[];
      if (Array.isArray(parsed)) {
        for (const m of parsed) {
          if (m.isUserUploaded && m.src) {
            seeded.push({
              id: `seed-${m.id}`,
              src: m.src,
              caption: m.caption,
              dateLabel: m.dateLabel,
              tapeStyle: m.tapeStyle,
              sticker: m.sticker,
            });
          }
        }
      }
    }
  } catch {
    // Ignore parse failure
  }

  try {
    const secretPhoto = window.localStorage.getItem(SECRET_PHOTO_KEY);
    if (secretPhoto && !seeded.some((item) => item.src === secretPhoto)) {
      seeded.push({
        id: 'seed-secret-photo',
        src: secretPhoto,
        caption: 'One of my favourite memories with you ♡',
        dateLabel: 'uploaded memory',
        tapeStyle: 'cherry-dots',
        sticker: 'heart',
      });
    }
  } catch {
    // Ignore storage errors
  }

  return seeded;
}

interface InfinityRoomStageProps {
  showFinalTrigger: boolean;
  onTriggerFinale: () => void;
}

export const InfinityRoomStage: React.FC<InfinityRoomStageProps> = ({
  showFinalTrigger,
  onTriggerFinale,
}) => {
  const [photos, setPhotos] = useState<InfinityMemoryItem[]>(loadRealUploadedPhotos);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [captionInput, setCaptionInput] = useState('');
  const [dateInput, setDateInput] = useState('our memory ♡');
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [isEditingCaption, setIsEditingCaption] = useState(false);
  const [captionDraft, setCaptionDraft] = useState('');

  const addFileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(INFINITY_STORAGE_KEY, JSON.stringify(photos));
    } catch {
      // Ignore storage quota errors silently
    }
  }, [photos]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please pick an image file (JPG, PNG, WEBP, etc.).');
      return;
    }
    setUploadError(null);
    const dataUrl = await resizeImageToDataUrl(file);
    setPreviewSrc(dataUrl);
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!previewSrc) {
      setUploadError('Please select a photo first ♡');
      return;
    }
    const idx = photos.length;
    const newItem: InfinityMemoryItem = {
      id: `inf-${Date.now()}`,
      src: previewSrc,
      caption: captionInput.trim() || 'a special moment with Madhu ♡',
      dateLabel: dateInput.trim() || 'forever',
      tapeStyle: TAPES[idx % TAPES.length],
      sticker: STICKERS[idx % STICKERS.length],
    };
    setPhotos((prev) => [...prev, newItem]);
    setPreviewSrc(null);
    setCaptionInput('');
    setDateInput('our memory ♡');
    setIsAddOpen(false);
  };

  const handleSaveCaption = (e: React.FormEvent) => {
    e.preventDefault();
    if (openIndex === null || !photos[openIndex]) return;
    const trimmed = captionDraft.trim();
    if (!trimmed) return;
    const targetId = photos[openIndex].id;
    setPhotos((prev) =>
      prev.map((p) => (p.id === targetId ? { ...p, caption: trimmed } : p))
    );
    setIsEditingCaption(false);
  };

  const handleDeletePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
    setOpenIndex(null);
    setIsEditingCaption(false);
  };

  const openPhoto = openIndex !== null ? photos[openIndex] : null;

  return (
    <div className="space-y-6 text-center">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#3A2454] border border-[#7E5FA3] text-[#FBE0EC] text-xs tracking-[0.2em] uppercase font-semibold mb-2">
          <InfinityIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span>the infinity room</span>
        </span>
        <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#FFFDF8]">
          Our Infinite Scrapbook Gallery ♾️
        </h2>
        <p className="mt-2 font-serif italic text-lg text-[#EAD6E8]">
          upload your real photos together and tap any picture to open it like a scrapbook page
        </p>

        <div className="mt-4">
          <button
            type="button"
            onClick={() => setIsAddOpen((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs sm:text-sm font-semibold shadow-md cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span>add your own photo &amp; caption</span>
          </button>
        </div>
      </div>

      {/* Add Photo Form */}
      <AnimatePresence>
        {isAddOpen && (
          <motion.form
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            onSubmit={handleAddPhoto}
            className="max-w-md mx-auto bg-[#FFFDF8] border-2 border-[#EBC6D1] rounded-2xl p-5 space-y-3 text-left scrapbook-shadow-lg"
          >
            <div className="flex items-center justify-between">
              <p className="font-hand text-2xl text-[#B6243B]">pin to the infinity room ♡</p>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                aria-label="Close upload form"
                className="p-1 rounded-full hover:bg-[#FCECF0] text-[#7A564D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <input
              ref={addFileRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              aria-label="Upload infinity room photo"
              className="hidden"
            />

            <button
              type="button"
              onClick={() => addFileRef.current?.click()}
              className="w-full py-5 px-4 rounded-xl border-2 border-dashed border-[#DFB0BE] bg-[#FAF2E6] hover:bg-[#FCECF0] flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              {previewSrc ? (
                <img
                  src={previewSrc}
                  alt="Infinity room photo preview"
                  className="max-h-40 rounded-lg object-cover"
                />
              ) : (
                <>
                  <Upload className="w-6 h-6 text-[#B6243B]" />
                  <span className="text-xs font-medium text-[#6C4941]">
                    choose a real photo from your device
                  </span>
                </>
              )}
            </button>

            <input
              type="text"
              placeholder="personal caption for this memory..."
              value={captionInput}
              onChange={(e) => setCaptionInput(e.target.value)}
              aria-label="Infinity photo caption"
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] font-hand text-xl text-[#4E342E]"
            />
            <input
              type="text"
              placeholder="date or label (optional)"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
              aria-label="Infinity photo date label"
              className="w-full px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] text-xs text-[#4E342E]"
            />

            {uploadError && <p className="text-xs text-[#B6243B]">{uploadError}</p>}

            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-semibold cursor-pointer transition-colors"
            >
              pin photo to infinity room ✨
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Gallery Grid or Honest Empty Scrapbook Slot */}
      {photos.length === 0 ? (
        <div className="max-w-md mx-auto bg-[#FFFDF8]/95 border-2 border-dashed border-[#E7B5C4] rounded-[24px] p-7 text-center scrapbook-shadow">
          <div className="mx-auto w-14 h-14 rounded-full bg-[#FCE8EE] flex items-center justify-center mb-3">
            <Camera className="w-7 h-7 text-[#B6243B]" aria-hidden="true" />
          </div>
          <p className="font-hand text-2xl text-[#B6243B]">
            your infinity room is waiting for your real photos ♡
          </p>
          <p className="mt-1.5 font-serif italic text-base text-[#7A564D]">
            click &ldquo;add your own photo &amp; caption&rdquo; above to add real snapshots together — no fake placeholders here!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => {
                setOpenIndex(idx);
                setIsEditingCaption(false);
              }}
              whileHover={{ y: -6, rotate: 0, scale: 1.02 }}
              className="group relative bg-[#FFFDF8] border border-[#E7D3CA] rounded-lg p-3 pb-5 scrapbook-shadow text-left cursor-pointer transition-all"
              style={{ transform: `rotate(${idx % 2 === 0 ? -1.8 : 1.8}deg)` }}
            >
              <WashiTape
                styleVariant={photo.tapeStyle}
                className="absolute -top-3 left-1/2 -translate-x-1/2 w-20"
              />
              <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xs bg-[#FAF2E6]">
                <img
                  src={photo.src}
                  alt={photo.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="mt-3 font-hand text-xl text-[#4E342E] leading-snug line-clamp-2">
                {photo.caption}
              </p>
              <span className="block mt-1 text-[10px] uppercase tracking-[0.18em] text-[#9A7870]">
                tap to open scrapbook page →
              </span>
            </motion.button>
          ))}
        </div>
      )}

      {/* Scrapbook-Page Lightbox Modal for Opened Photo */}
      <AnimatePresence>
        {openPhoto && openIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1B1028]/75 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94 }}
              className="relative max-w-md w-full bg-[#FFFDF8] border-2 border-[#EBC6D1] rounded-[24px] p-5 sm:p-6 scrapbook-shadow-lg text-left"
            >
              <WashiTape
                styleVariant={openPhoto.tapeStyle}
                className="absolute -top-3 left-8 -rotate-6"
              />
              <button
                type="button"
                onClick={() => setOpenIndex(null)}
                aria-label="Close scrapbook photo page"
                className="absolute top-3 right-3 p-1.5 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-3 pt-1">
                <ScrapbookSticker type={openPhoto.sticker} className="w-7 h-7" />
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#9A7870]">
                  {openPhoto.dateLabel} · page {openIndex + 1} of {photos.length}
                </span>
              </div>

              <div className="aspect-[4/4.2] w-full overflow-hidden rounded-xl bg-[#FAF2E6] border border-[#E7D3CA]">
                <img
                  src={openPhoto.src}
                  alt={openPhoto.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              {isEditingCaption ? (
                <form onSubmit={handleSaveCaption} className="mt-4 space-y-2">
                  <input
                    type="text"
                    value={captionDraft}
                    onChange={(e) => setCaptionDraft(e.target.value)}
                    aria-label="Edit scrapbook photo caption"
                    className="w-full px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] font-hand text-xl text-[#4E342E]"
                  />
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#B6243B] text-[#FFFDF8] text-xs font-medium cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>save caption</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingCaption(false)}
                      className="px-3 py-1.5 rounded-full bg-[#FAF2E6] text-xs text-[#7A564D] cursor-pointer"
                    >
                      cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="mt-4 flex items-start justify-between gap-2">
                  <p className="font-hand text-2xl text-[#4E342E] leading-snug">
                    {openPhoto.caption}
                  </p>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setCaptionDraft(openPhoto.caption);
                        setIsEditingCaption(true);
                      }}
                      aria-label="Edit caption"
                      className="p-1.5 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] cursor-pointer"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePhoto(openPhoto.id)}
                      aria-label="Delete photo"
                      className="p-1.5 rounded-full bg-[#FAF2E6] hover:bg-[#F5D6DC] text-[#7A564D] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {photos.length > 1 && (
                <div className="mt-4 pt-3 border-t border-dashed border-[#E6CFC7] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex((openIndex - 1 + photos.length) % photos.length)
                    }
                    className="inline-flex items-center gap-1 text-xs text-[#7A564D] hover:text-[#B6243B] cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>prev photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenIndex((openIndex + 1) % photos.length)}
                    className="inline-flex items-center gap-1 text-xs text-[#7A564D] hover:text-[#B6243B] cursor-pointer"
                  >
                    <span>next photo</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Final Unexpected Surprise Glowing Button */}
      {showFinalTrigger && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="pt-4"
        >
          <motion.button
            type="button"
            onClick={onTriggerFinale}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F9D59B] via-[#FADADD] to-[#E8D5F8] text-[#4E342E] font-editorial font-bold text-base sm:text-lg shadow-[0_0_28px_rgba(250,218,221,0.75)] cursor-pointer hover:brightness-105 transition-all"
          >
            <span>Do you really think this is the end?</span>
          </motion.button>
        </motion.div>
      )}
    </div>
  );
};
