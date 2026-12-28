import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Mail, RotateCcw, Sparkles } from 'lucide-react';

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
  onOpenSecretSurprise?: () => void;
  onOpenUniverseExperience?: () => void;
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
  onOpenSecretSurprise,
  onOpenUniverseExperience,
}) => {
  const totalPages = pages.length;
  const activePage = pages[currentPage];
  const prevPage = currentPage > 0 ? pages[currentPage - 1] : null;
  const nextPage = currentPage < totalPages - 1 ? pages[currentPage + 1] : null;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight' && currentPage < totalPages - 1) {
        onPageChange(currentPage + 1);
      } else if (e.key === 'ArrowLeft' && currentPage > 0) {
        onPageChange(currentPage - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentPage, totalPages, onPageChange]);

  return (
    <div className="relative z-10 h-[100dvh] w-full overflow-hidden flex flex-col justify-between px-3 sm:px-6 py-2.5 sm:py-4 max-w-6xl mx-auto">
      {/* Main Centered Story Slide Stage (No Top Header Bar, No Page Numbers, Zero Outer Box) */}
      <div className="flex-1 min-h-0 flex items-center justify-center w-full overflow-y-auto no-scrollbar py-1">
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

      {/* Minimal Floating Bottom Story Navigation Dock */}
      <div className="shrink-0 pt-2 flex flex-col items-center gap-1.5 z-20">
        <div className="inline-flex flex-wrap sm:flex-nowrap items-center justify-center gap-2 sm:gap-3 px-2.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-[#EBC6D1]/80 shadow-[0_10px_30px_-10px_rgba(146,22,43,0.18)]">
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={!prevPage}
            className={`inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
              prevPage
                ? 'bg-[#FADADD]/90 hover:bg-[#F4C2CD] text-[#4E342E] cursor-pointer'
                : 'bg-[#FAF2E6]/80 text-[#B79B94] cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{prevPage ? 'Previous Page' : 'First Page'}</span>
          </button>

          {/* Subtle Dot Indicators (No Tab Names, No Numbers) */}
          <div className="flex items-center gap-1.5 px-1" aria-label="Slide indicators">
            {pages.map((page, idx) => {
              const isCurrent = idx === currentPage;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => onPageChange(idx)}
                  aria-label={`Go to page ${idx + 1}`}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    isCurrent
                      ? 'w-5 bg-[#B6243B]'
                      : 'w-2 bg-[#E9C3CE] hover:bg-[#D594A6]'
                  }`}
                />
              );
            })}
          </div>

          {nextPage ? (
            <button
              type="button"
              onClick={() => onPageChange(currentPage + 1)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs font-medium cursor-pointer transition-colors"
            >
              <span>Next Page</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onPageChange(0)}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#E8E0F7] hover:bg-[#D9CCF2] text-[#4E342E] text-xs font-medium cursor-pointer transition-colors"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Back to Page 1</span>
            </button>
          )}
        </div>

        {/* Subtle Secret Experience Pills */}
        {(onOpenSecretSurprise || onOpenUniverseExperience) && (
          <div className="flex flex-wrap items-center justify-center gap-2">
            {onOpenSecretSurprise && (
              <button
                type="button"
                onClick={onOpenSecretSurprise}
                className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 hover:bg-[#FADADD] border border-[#EBC6D1] text-[11px] font-medium text-[#92162B] cursor-pointer transition-all"
              >
                <Mail className="w-3 h-3 text-[#B6243B]" aria-hidden="true" />
                <span>psst... open hidden birthday surprise</span>
              </button>
            )}

            {onOpenUniverseExperience && (
              <button
                type="button"
                onClick={onOpenUniverseExperience}
                className="group inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#2C1A42]/90 hover:bg-[#3F265D] border border-[#C69BF0]/80 text-[11px] font-medium text-[#FBE2AE] cursor-pointer transition-all"
              >
                <Sparkles className="w-3 h-3 text-[#FBE2AE]" aria-hidden="true" />
                <span>the universe has a secret for you...</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
