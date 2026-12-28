import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, ChevronLeft, ChevronRight, Mail, RotateCcw, Sparkles } from 'lucide-react';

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

const pageFlipVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? 40 : -40,
    rotateY: dir >= 0 ? -6 : 6,
    scale: 0.985,
  }),
  center: {
    opacity: 1,
    x: 0,
    rotateY: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir >= 0 ? -40 : 40,
    rotateY: dir >= 0 ? 6 : -6,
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
    <div className="relative z-10 min-h-[100dvh] flex flex-col justify-center py-4 sm:py-6 px-3 sm:px-6 max-w-4xl mx-auto">
      {/* Outer Frosted Book Cover Binding */}
      <div className="relative bg-[#F5D3DD]/78 backdrop-blur-sm border-2 border-[#E2B2C1] rounded-[30px] p-2 sm:p-3 scrapbook-shadow-lg">
        {/* Decorative Silk Bookmark Ribbon */}
        <div
          aria-hidden="true"
          className="hidden sm:block absolute -top-1 right-10 w-6 h-11 bg-[#C72B44] rounded-t-sm shadow-sm z-20"
          style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)' }}
        />

        {/* Open Frosted Paper Sheet with Layered Stacked Page Edges */}
        <div className="relative bg-[#FFFDF8]/84 backdrop-blur-md border border-[#E7D0C7] rounded-[24px] shadow-[4px_4px_0_#FAF0E4,5px_5px_0_#E3C4CD,8px_8px_0_#FFFDF8,9px_9px_0_#DABAC5] px-3 py-4 sm:px-7 sm:py-5 md:pl-11 overflow-hidden">
          {/* Left Stitched Scrapbook Spine Rings */}
          <div
            aria-hidden="true"
            className="hidden md:flex flex-col justify-between py-12 absolute left-3 top-0 bottom-0 pointer-events-none"
          >
            {Array.from({ length: 7 }).map((_, idx) => (
              <div key={idx} className="flex items-center">
                <span className="w-3 h-3 rounded-full bg-[#FCECF0] border border-[#D8A8B6] shadow-inner" />
                <span className="w-2 h-0.5 bg-[#DFB4C0] -ml-1 rounded-full" />
              </div>
            ))}
          </div>

          {/* Page Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-dashed border-[#E6CFC7]">
            <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase font-semibold text-[#925864]">
              <BookOpen className="w-3.5 h-3.5 text-[#B6243B]" aria-hidden="true" />
              <span>{activePage.chapterLabel}</span>
            </div>
            <span className="font-hand text-lg sm:text-xl text-[#B6243B]">
              page {currentPage + 1} of {totalPages} ♡
            </span>
          </div>

          {/* Page-Turn Animated Content Stage */}
          <div style={{ perspective: 1200 }}>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={activePage.id}
                custom={direction}
                variants={pageFlipVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {activePage.render(onPageChange)}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Bottom Page-Turn Bar */}
          <div className="mt-4 pt-3.5 border-t border-dashed border-[#E6CFC7] flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={!prevPage}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                prevPage
                  ? 'bg-[#FADADD] hover:bg-[#F4C2CD] text-[#4E342E] cursor-pointer'
                  : 'bg-[#FAF2E6] text-[#B79B94] cursor-not-allowed'
              }`}
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{prevPage ? 'Previous Page' : 'First Page'}</span>
            </button>

            {/* Page Number Dots */}
            <div className="flex items-center gap-1.5" aria-label="Page indicators">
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
                        ? 'w-6 bg-[#B6243B]'
                        : 'w-2 bg-[#EAC5CF] hover:bg-[#D594A6]'
                    }`}
                  />
                );
              })}
            </div>

            {nextPage ? (
              <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#B6243B] hover:bg-[#92162B] text-[#FFFDF8] text-xs sm:text-sm font-medium cursor-pointer transition-colors scrapbook-shadow"
              >
                <span>Next Page</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onPageChange(0)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-[#E8E0F7] hover:bg-[#D9CCF2] text-[#4E342E] text-xs sm:text-sm font-medium cursor-pointer transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Back to Page 1</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Subtle Tucked-Away Hidden Surprise Bookmarks Below Book */}
      {(onOpenSecretSurprise || onOpenUniverseExperience) && (
        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2.5">
          {onOpenSecretSurprise && (
            <button
              type="button"
              onClick={onOpenSecretSurprise}
              className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFDF8]/92 hover:bg-[#FADADD] border border-dashed border-[#DF9EB1] text-xs font-medium text-[#92162B] scrapbook-shadow cursor-pointer transition-all hover:-translate-y-0.5"
            >
              <Mail className="w-3.5 h-3.5 text-[#B6243B]" aria-hidden="true" />
              <span>psst... open hidden birthday surprise</span>
              <Sparkles className="w-3.5 h-3.5 text-[#D495C6] group-hover:scale-110 transition-transform" aria-hidden="true" />
            </button>
          )}

          {onOpenUniverseExperience && (
            <button
              type="button"
              onClick={onOpenUniverseExperience}
              className="group inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2C1A42]/92 hover:bg-[#3F265D] border border-[#C69BF0] text-xs font-medium text-[#FBE2AE] scrapbook-shadow cursor-pointer transition-all hover:-translate-y-0.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FBE2AE]" aria-hidden="true" />
              <span>the universe has a secret for you...</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
