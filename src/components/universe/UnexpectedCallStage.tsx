import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Headphones, Pause, Pencil, Phone, PhoneIncoming, Play, Upload } from 'lucide-react';
import { birthdayConfig } from '../../config/birthdayConfig';

const CALL_NOTE_STORAGE_KEY = 'mahitha_universe_call_note_v1';
const CALL_VOICE_STORAGE_KEY = 'mahitha_universe_voice_v1';
const SECRET_VOICE_FALLBACK_KEY = 'mahitha_secret_surprise_voice_v1';

interface StoredVoice {
  src: string;
  label: string;
}

interface UnexpectedCallStageProps {
  onNextStage: () => void;
}

function loadInitialVoice(defaultSrc: string): StoredVoice {
  for (const key of [CALL_VOICE_STORAGE_KEY, SECRET_VOICE_FALLBACK_KEY]) {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredVoice>;
        if (parsed.src) {
          return {
            src: parsed.src,
            label: parsed.label || "Sista's Birthday Call ♡",
          };
        }
      }
    } catch {
      // Try next fallback
    }
  }
  return {
    src: defaultSrc,
    label: defaultSrc ? "Sista's Birthday Call ♡" : 'Upload your voice recording below ♡',
  };
}

export const UnexpectedCallStage: React.FC<UnexpectedCallStageProps> = ({ onNextStage }) => {
  const [isAnswered, setIsAnswered] = useState(false);

  const [personalNote, setPersonalNote] = useState<string>(() => {
    try {
      const saved = window.localStorage.getItem(CALL_NOTE_STORAGE_KEY);
      if (saved) return saved;
    } catch {
      // Fallback to config default
    }
    return birthdayConfig.universeSecret.phoneCall.personalMessage;
  });
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteDraft, setNoteDraft] = useState(personalNote);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const voiceInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const [voice, setVoice] = useState<StoredVoice>(() =>
    loadInitialVoice(birthdayConfig.universeSecret.phoneCall.defaultVoiceSrc)
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current && typeof URL.revokeObjectURL === 'function') {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const handleSaveNote = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = noteDraft.trim();
    if (!trimmed) return;
    setPersonalNote(trimmed);
    setIsEditingNote(false);
    try {
      window.localStorage.setItem(CALL_NOTE_STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }
  };

  const handleUploadVoice = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (objectUrlRef.current && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    const cleanName = file.name.replace(/\.[^/.]+$/, '') || 'Voice Message';
    const nextLabel = `${cleanName} ♡`;

    const createFallbackObjectUrl = () => {
      if (typeof URL.createObjectURL !== 'function') return '';
      try {
        const url = URL.createObjectURL(file);
        objectUrlRef.current = url;
        return url;
      } catch {
        return '';
      }
    };

    const applySource = (src: string, persist: boolean) => {
      setVoice({ src, label: nextLabel });
      setIsPlaying(false);
      setVoiceNotice('Voice message attached — tap play to listen ♡');
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = src;
        audio.load();
      }
      if (persist) {
        try {
          window.localStorage.setItem(
            CALL_VOICE_STORAGE_KEY,
            JSON.stringify({ src, label: nextLabel })
          );
        } catch {
          // Ignore quota error
        }
      }
    };

    if (file.size <= 2_500_000 && typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          applySource(reader.result, true);
        } else {
          const url = createFallbackObjectUrl();
          if (url) applySource(url, false);
        }
      };
      reader.onerror = () => {
        const url = createFallbackObjectUrl();
        if (url) applySource(url, false);
      };
      reader.readAsDataURL(file);
    } else {
      const url = createFallbackObjectUrl();
      if (url) applySource(url, false);
    }
  };

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!voice.src) {
      setVoiceNotice('Upload a voice recording first to listen to your message ♡');
      return;
    }
    if (!audio) return;

    setVoiceNotice(null);
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      await audio.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
      setVoiceNotice('Tap play again or try uploading an MP3 / WAV / M4A recording.');
    }
  };

  return (
    <div className="space-y-3 text-center max-w-xl mx-auto">
      <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#FFFDF8]">
        {isAnswered ? 'Connected With Your Sista ♡' : 'Incoming Call From Across The Stars...'}
      </h2>

      <audio
        ref={audioRef}
        src={voice.src || undefined}
        preload="metadata"
        onEnded={() => setIsPlaying(false)}
      />

      <input
        ref={voiceInputRef}
        type="file"
        accept="audio/*"
        onChange={handleUploadVoice}
        aria-label="Upload unexpected call voice recording"
        className="hidden"
      />

      <AnimatePresence mode="wait">
        {!isAnswered ? (
          <motion.div
            key="ringing-phone"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            className="relative max-w-md mx-auto bg-[#FFFDF8] border border-[#EBC6D1] rounded-[26px] p-5 sm:p-7 scrapbook-shadow-lg"
          >
            <div className="relative mx-auto w-24 h-24 flex items-center justify-center mb-3">
              <motion.span
                animate={{ scale: [1, 1.45, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 1.6, repeat: Infinity }}
                className="absolute inset-1 rounded-full border-2 border-[#E87A96]"
                aria-hidden="true"
              />
              <motion.div
                animate={{ rotate: [-6, 6, -6, 6, 0] }}
                transition={{ duration: 0.7, repeat: Infinity, repeatDelay: 0.8 }}
                className="relative w-18 h-18 rounded-full bg-[#FCE8EE] border-2 border-[#E5AEBE] flex items-center justify-center shadow-sm"
              >
                <PhoneIncoming className="w-8 h-8 text-[#B6243B]" aria-hidden="true" />
              </motion.div>
            </div>

            <p className="font-hand text-2xl sm:text-3xl text-[#B6243B] leading-snug">
              {birthdayConfig.universeSecret.phoneCall.ringingText}
            </p>
            <p className="mt-1 font-serif italic text-base text-[#7A564D]">
              caller id: your favourite human ♡
            </p>

            <motion.button
              type="button"
              onClick={() => setIsAnswered(true)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-4 inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-[#5B8E6D] hover:bg-[#497659] text-[#FFFDF8] text-sm font-semibold shadow-md cursor-pointer transition-colors"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>{birthdayConfig.universeSecret.phoneCall.answerButtonLabel}</span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="answered-call"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative max-w-lg mx-auto bg-[#FFFDF8] border border-[#EBC6D1] rounded-[26px] p-4 sm:p-6 scrapbook-shadow-lg text-left"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#E5F2E9] text-[#356445] text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-[#4A8B5E] animate-pulse" />
                <span>call connected ♡</span>
              </span>

              {!isEditingNote && (
                <button
                  type="button"
                  onClick={() => {
                    setNoteDraft(personalNote);
                    setIsEditingNote(true);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FCECF0] hover:bg-[#FADADD] text-[#92162B] text-xs font-medium cursor-pointer"
                >
                  <Pencil className="w-3 h-3" />
                  <span>edit message</span>
                </button>
              )}
            </div>

            {isEditingNote ? (
              <form onSubmit={handleSaveNote} className="space-y-2 mb-3">
                <textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  aria-label="Personal phone call message"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#FAF2E6] border border-[#E5C1CB] font-hand text-xl text-[#4E342E]"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1 px-4 py-1.5 rounded-full bg-[#B6243B] text-[#FFFDF8] text-xs font-medium cursor-pointer"
                  >
                    <Check className="w-3 h-3" />
                    <span>save message</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingNote(false)}
                    className="px-3 py-1.5 rounded-full bg-[#FAF2E6] text-[#7A564D] text-xs cursor-pointer"
                  >
                    cancel
                  </button>
                </div>
              </form>
            ) : (
              <p className="font-hand text-xl sm:text-2xl text-[#4E342E] leading-snug mb-3.5">
                {personalNote}
              </p>
            )}

            <div className="rounded-2xl bg-[#FCE8EE] border border-[#EBB8C7] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] font-semibold text-[#92162B]">
                  <Headphones className="w-3.5 h-3.5" />
                  <span>voice receiver</span>
                </span>
                <span className="font-hand text-base text-[#5D413A] truncate">{voice.label}</span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause call voice message' : 'Play call voice message'}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-semibold cursor-pointer transition-colors"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-current" />
                      <span>pause voice</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>listen to call 🎧</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => voiceInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-[#E8E0F7] border border-[#DEC1CA] text-xs font-medium text-[#4E342E] cursor-pointer transition-colors"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>upload voice recording</span>
                </button>
              </div>

              {voiceNotice && <p className="font-hand text-sm text-[#92162B]">{voiceNotice}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <button
          type="button"
          onClick={onNextStage}
          className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#FBE2AE] hover:bg-[#F7D488] text-[#4E342E] text-xs sm:text-sm font-semibold shadow-md cursor-pointer transition-colors"
        >
          <span>open next surprise ✨</span>
        </button>
      </div>
    </div>
  );
};
