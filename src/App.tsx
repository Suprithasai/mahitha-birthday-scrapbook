import { useCallback, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { birthdayConfig } from './config/birthdayConfig';
import { TeaserScreen } from './components/TeaserScreen';
import { LockScreen } from './components/LockScreen';
import { IntroScreen } from './components/IntroScreen';
import { HeroBirthday } from './components/HeroBirthday';
import { MemoriesGallery } from './components/MemoriesGallery';
import { LoveLetterSection } from './components/LoveLetterSection';
import { RemindersCollage } from './components/RemindersCollage';
import { OpenWhenSection } from './components/OpenWhenSection';
import { BirthdayCakeSection } from './components/BirthdayCakeSection';
import { FinalGoodbye } from './components/FinalGoodbye';
import { ScrapbookBook, type BookPageDefinition } from './components/ScrapbookBook';
import { SecretBirthdaySurprise } from './components/SecretBirthdaySurprise';
import { UniverseSecretExperience } from './components/UniverseSecretExperience';
import { BirthdayWonderlandBackground } from './components/background/BirthdayWonderlandBackground';

const UNLOCK_STORAGE_KEY = 'mahitha_scrapbook_unlocked_v1';
const TEASER_STORAGE_KEY = 'mahitha_scrapbook_teaser_passed_v1';

export function App() {
  const [hasPassedTeaser, setHasPassedTeaser] = useState<boolean>(() => {
    try {
      return (
        window.sessionStorage.getItem(TEASER_STORAGE_KEY) === 'true' ||
        window.sessionStorage.getItem(UNLOCK_STORAGE_KEY) === 'true'
      );
    } catch {
      return false;
    }
  });
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    if (!birthdayConfig.lock.enabled) return true;
    try {
      return window.sessionStorage.getItem(UNLOCK_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [hasEntered, setHasEntered] = useState(false);
  const [activeExperience, setActiveExperience] = useState<'book' | 'secret' | 'universe'>('book');
  const [currentPage, setCurrentPage] = useState(0);
  const [pageDirection, setPageDirection] = useState(1);

  const handlePassTeaser = () => {
    setHasPassedTeaser(true);
    try {
      window.sessionStorage.setItem(TEASER_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors silently
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUnlock = () => {
    setIsUnlocked(true);
    try {
      window.sessionStorage.setItem(UNLOCK_STORAGE_KEY, 'true');
    } catch {
      // Ignore storage errors silently
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnterScrapbook = () => {
    setActiveExperience('book');
    setCurrentPage(0);
    setPageDirection(1);
    setHasEntered(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReplayIntro = useCallback(() => {
    setActiveExperience('book');
    setHasEntered(false);
    setCurrentPage(0);
    setPageDirection(-1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenSecretSurprise = useCallback(() => {
    setActiveExperience('secret');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenUniverseExperience = useCallback(() => {
    setActiveExperience('universe');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePageChange = useCallback((nextIndex: number) => {
    setCurrentPage((prev) => {
      if (nextIndex === prev || nextIndex < 0) return prev;
      setPageDirection(nextIndex > prev ? 1 : -1);
      return nextIndex;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const bookPages = useMemo<BookPageDefinition[]>(
    () => [
      {
        id: 'cover',
        chapterLabel: 'CHAPTER 01 · BIRTHDAY COVER',
        render: (goToPage) => <HeroBirthday inBook onNavigatePage={goToPage} />,
      },
      {
        id: 'memories',
        chapterLabel: 'CHAPTER 02 · POLAROID MEMORIES',
        render: () => <MemoriesGallery />,
      },
      {
        id: 'letter',
        chapterLabel: 'CHAPTER 03 · WAX-SEALED LETTER',
        render: () => <LoveLetterSection />,
      },
      {
        id: 'reminders',
        chapterLabel: 'CHAPTER 04 · THINGS THAT REMIND ME OF YOU',
        render: () => <RemindersCollage />,
      },
      {
        id: 'open-when',
        chapterLabel: 'CHAPTER 05 · OPEN WHEN ENVELOPES',
        render: () => <OpenWhenSection />,
      },
      {
        id: 'cake',
        chapterLabel: 'CHAPTER 06 · MAKE A WISH',
        render: () => <BirthdayCakeSection />,
      },
      {
        id: 'goodbye',
        chapterLabel: 'CHAPTER 07 · FINAL PAGE',
        render: () => (
          <FinalGoodbye
            onReplayIntro={handleReplayIntro}
            onOpenSecretSurprise={handleOpenSecretSurprise}
            onOpenUniverseExperience={handleOpenUniverseExperience}
          />
        ),
      },
    ],
    [handleOpenSecretSurprise, handleOpenUniverseExperience, handleReplayIntro]
  );

  const showRedGinghamBg = !hasPassedTeaser || !isUnlocked;
  const showGinghamHeroBg =
    !showRedGinghamBg && hasEntered && activeExperience === 'book' && currentPage === 0;
  const showBurgundyCameraBg =
    !showRedGinghamBg && hasEntered && activeExperience === 'book' && currentPage === 1;
  const showWonderlandBg =
    !showRedGinghamBg &&
    !showGinghamHeroBg &&
    !showBurgundyCameraBg &&
    !(hasEntered && activeExperience === 'universe');

  return (
    <div className="relative min-h-[100dvh] bg-transparent text-[#4E342E]">
      {showRedGinghamBg && (
        <div
          data-testid="red-gingham-background"
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            backgroundColor: '#C9202B',
            backgroundImage: 'url(/stickers/red-gingham.webp)',
            backgroundRepeat: 'repeat',
            backgroundSize: '300px 300px',
          }}
        />
      )}
      {showGinghamHeroBg && (
        <div
          data-testid="hero-gingham-background"
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            backgroundColor: '#FADCE3',
            backgroundImage: 'url(/stickers/pink-gingham.webp)',
            backgroundRepeat: 'repeat',
            backgroundSize: '260px 260px',
          }}
        />
      )}
      {showBurgundyCameraBg && (
        <div
          data-testid="memories-burgundy-background"
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none"
          style={{
            backgroundColor: '#6B1D1B',
            backgroundImage:
              'radial-gradient(circle at 50% 44%, rgba(128, 36, 33, 0.42) 0%, rgba(107, 29, 27, 0.96) 72%, rgba(86, 20, 18, 1) 100%)',
          }}
        />
      )}
      {showWonderlandBg && <BirthdayWonderlandBackground />}

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {!hasPassedTeaser ? (
            <TeaserScreen key="teaser" onComplete={handlePassTeaser} />
          ) : !isUnlocked ? (
            <LockScreen key="lock" onUnlock={handleUnlock} />
          ) : !hasEntered ? (
            <IntroScreen key="intro" onEnter={handleEnterScrapbook} />
          ) : (
            <motion.main
              key="scrapbook"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10"
            >
              {activeExperience === 'secret' ? (
                <SecretBirthdaySurprise onBackToBook={() => setActiveExperience('book')} />
              ) : activeExperience === 'universe' ? (
                <UniverseSecretExperience onBackToBook={() => setActiveExperience('book')} />
              ) : (
                <ScrapbookBook
                  pages={bookPages}
                  currentPage={currentPage}
                  direction={pageDirection}
                  onPageChange={handlePageChange}
                />
              )}
            </motion.main>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default App;
