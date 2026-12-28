import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Headphones, Mic, Pause, Play, RotateCcw, Upload } from 'lucide-react';
import { WashiTape } from './ScrapbookDecorations';

const VOICE_STORAGE_KEY = 'mahitha_secret_surprise_voice_v1';

interface StoredVoice {
  src: string;
  label: string;
}

interface CassetteVoicePlayerProps {
  defaultSrc?: string;
}

function formatSeconds(secs: number): string {
  if (!Number.isFinite(secs) || secs < 0) return '0:00';
  const whole = Math.floor(secs);
  const m = Math.floor(whole / 60);
  const s = whole % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const CassetteVoicePlayer: React.FC<CassetteVoicePlayerProps> = ({
  defaultSrc = '',
}) => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);

  const [voice, setVoice] = useState<StoredVoice>(() => {
    try {
      const saved = window.localStorage.getItem(VOICE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<StoredVoice>;
        if (parsed.src) {
          return {
            src: parsed.src,
            label: parsed.label || "Sista's Voice Message ♡",
          };
        }
      }
    } catch {
      // Fallback to default config source
    }
    return {
      src: defaultSrc,
      label: defaultSrc ? "Sista's Voice Message ♡" : 'Tap upload to add your voice note ♡',
    };
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current && typeof URL.revokeObjectURL === 'function') {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  const hasRecording = Boolean(voice.src);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!hasRecording) {
      setStatusMessage('Upload a voice recording first to play your birthday message ♡');
      return;
    }
    if (!audio) return;

    setStatusMessage(null);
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
      setStatusMessage('Tap play again or try uploading an MP3 / WAV / M4A voice file.');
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

    const cleanTitle = file.name.replace(/\.[^/.]+$/, '') || 'Birthday Voice Note';
    const nextLabel = `${cleanTitle} ♡`;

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

    const applyNewSource = (src: string, persist: boolean) => {
      setVoice({ src, label: nextLabel });
      setIsPlaying(false);
      setCurrentTime(0);
      setDuration(0);
      setStatusMessage('Voice message ready — tap play whenever Mahitha is listening ♡');

      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.src = src;
        audio.load();
      }

      if (persist) {
        try {
          window.localStorage.setItem(
            VOICE_STORAGE_KEY,
            JSON.stringify({ src, label: nextLabel })
          );
        } catch {
          // Keep in-session playback even if storage quota is exceeded
        }
      }
    };

    if (file.size <= 2_500_000 && typeof FileReader !== 'undefined') {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          applyNewSource(reader.result, true);
        } else {
          const fallbackUrl = createFallbackObjectUrl();
          if (fallbackUrl) applyNewSource(fallbackUrl, false);
        }
      };
      reader.onerror = () => {
        const fallbackUrl = createFallbackObjectUrl();
        if (fallbackUrl) applyNewSource(fallbackUrl, false);
      };
      reader.readAsDataURL(file);
    } else {
      const fallbackUrl = createFallbackObjectUrl();
      if (fallbackUrl) applyNewSource(fallbackUrl, false);
    }
  };

  const resetVoice = () => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
    }
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setStatusMessage(null);
    window.localStorage.removeItem(VOICE_STORAGE_KEY);
    setVoice({
      src: defaultSrc,
      label: defaultSrc ? "Sista's Voice Message ♡" : 'Tap upload to add your voice note ♡',
    });
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="relative max-w-md mx-auto bg-[#FCE4EC] border-2 border-[#E3AEBE] rounded-[26px] p-4 sm:p-5 scrapbook-shadow-lg text-left">
      <WashiTape
        styleVariant="lavender-stripe"
        className="absolute -top-3 left-1/2 -translate-x-1/2 w-24"
      />

      <audio
        ref={audioRef}
        src={voice.src || undefined}
        preload="metadata"
        onTimeUpdate={() => setCurrentTime(audioRef.current?.currentTime ?? 0)}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration ?? 0)}
        onEnded={() => setIsPlaying(false)}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleUploadVoice}
        aria-label="Upload birthday voice recording"
        className="hidden"
      />

      {/* Header Label */}
      <div className="flex items-center justify-between gap-2 mb-3 pt-1">
        <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#92162B]">
          <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
          <span>voice message</span>
        </span>
        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-[#7A564D]">
          <Mic className="w-3 h-3 text-[#B6243B]" aria-hidden="true" />
          <span>vintage cassette</span>
        </span>
      </div>

      {/* Cute Pastel Cassette Body */}
      <div className="rounded-2xl bg-[#FFFDF8] border border-[#E7C6D0] p-3.5 sm:p-4 shadow-inner">
        {/* Cassette Label Strip */}
        <div className="rounded-xl bg-[#FAF2E6] border border-dashed border-[#DFB6C2] px-3 py-2 text-center mb-3">
          <p className="font-hand text-xl text-[#4E342E] truncate">{voice.label}</p>
        </div>

        {/* Cassette Tape Window with Two Animated Reels */}
        <div className="relative rounded-xl bg-[#4E342E] px-4 py-3 flex items-center justify-between gap-3 mb-3">
          {[0, 1].map((reel) => (
            <motion.div
              key={reel}
              animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
              transition={
                isPlaying
                  ? { duration: 2.4, repeat: Infinity, ease: 'linear' }
                  : { duration: 0.2 }
              }
              className="w-9 h-9 rounded-full bg-[#FFFDF8] border-2 border-[#FADADD] flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <span className="w-3 h-3 rounded-full bg-[#B6243B]" />
            </motion.div>
          ))}

          {/* Tape Window Center Strip */}
          <div className="flex-1 h-5 rounded-md bg-[#33201C] border border-[#7A564D]/50 overflow-hidden flex items-center px-1.5">
            <div className="w-full h-1.5 rounded-full bg-[#7A564D]/45 overflow-hidden">
              <div
                className="h-full bg-[#F49CB3] transition-all duration-150"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Play / Pause & Upload Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause voice message' : 'Play voice message'}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-semibold tracking-wide cursor-pointer transition-colors"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span>pause message</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>listen to voice 🎧</span>
                </>
              )}
            </button>

            <span className="text-[11px] font-mono text-[#8A655D]">
              {formatSeconds(currentTime)} / {formatSeconds(duration)}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#E8E0F7] hover:bg-[#DCD0F4] text-[#4E342E] text-xs font-medium cursor-pointer transition-colors"
            >
              <Upload className="w-3 h-3" />
              <span>upload voice recording</span>
            </button>

            {voice.src && voice.src !== defaultSrc && (
              <button
                type="button"
                onClick={resetVoice}
                aria-label="Reset voice recording"
                className="p-1.5 rounded-full bg-[#FAF2E6] hover:bg-[#FADADD] text-[#7A564D] cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {statusMessage && (
          <p className="mt-2.5 font-hand text-base text-[#92162B] text-center">
            {statusMessage}
          </p>
        )}
      </div>
    </div>
  );
};
