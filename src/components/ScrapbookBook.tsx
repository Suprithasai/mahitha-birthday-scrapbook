import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface BookPageDefinition {
  id: string;
  chapterLabel: string;
  render: (goToPage: (index: number) => void) => React.ReactNode;
}

interface ScrapbookBookProps {
  pages: BookPageDefinition[];
  currentPage: number;
  direction: number;
  onPageChange: (nextIndex: number) => void;
}

const storySlideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 36 : -36,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -36 : 36,
    scale: 0.985,
  }),
};

export const ScrapbookBook: React.FC<ScrapbookBookProps> = ({
  pages,
  currentPage,
  direction,
  onPageChange,
}) => {
  const totalPages = pages.length;
  const activePage = pages[currentPage];
  const hasPrev = currentPage > 0;
  const hasNext = currentPage < totalPages - 1;

  const touchStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && hasNext) {
        onPageChange(currentPage + 1);
      } else if (e.key === 'ArrowLeft' && hasPrev) {
        onPageChange(currentPage - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, hasPrev, hasNext, onPageChange]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    const target = e.target as HTMLElement | null;
    const ignore = Boolean(
      target?.closest('[data-horizontal-scroll]') ||
        (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))
    );
    touchStartRef.current = { x: touch.clientX, y: touch.clientY, ignore };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignore) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.2) return;

    if (dx < 0 && hasNext) {
      onPageChange(currentPage + 1);
    } else if (dx > 0 && hasPrev) {
      onPageChange(currentPage - 1);
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative z-10 h-[100dvh] w-full overflow-hidden flex items-center justify-center px-3 sm:px-14 md:px-16 pt-3 pb-14 md:py-4 max-w-6xl mx-auto"
    >
      {/* Clean Side Navigation Arrows (No bottom bar, no page numbers, no spoiler pills) */}
      {hasPrev && (
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className="fixed z-30 bottom-3 left-3 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:left-4 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/80 hover:bg-white border border-[#EBC6D1] text-[#92162B] backdrop-blur-md shadow-[0_8px_22px_-6px_rgba(146,22,43,0.22)] flex items-center justify-center cursor-pointer transition-all hover:scale-105"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      {hasNext && (
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className="fixed z-30 bottom-3 right-3 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:right-4 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/80 hover:bg-white border border-[#EBC6D1] text-[#92162B] backdrop-blur-md shadow-[0_8px_22px_-6px_rgba(146,22,43,0.22)] flex items-center justify-center cursor-pointer transition-all hover:scale-105"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      {/* Centered Story Slide Stage */}
      <div className="w-full max-h-full flex items-center justify-center overflow-y-auto no-scrollbar py-1">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={activePage.id}
            custom={direction}
            variants={storySlideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex items-center justify-center my-auto"
          >
            {activePage.render(onPageChange)}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
