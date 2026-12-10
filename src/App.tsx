import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BirthdayCakeFinale } from './components/BirthdayCakeFinale';
import { CelebrationReveal } from './components/CelebrationReveal';
import { GiftAudioPage } from './components/GiftAudioPage';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MemoriesGallery } from './components/MemoriesGallery';
import { OpeningEnvelope } from './components/OpeningEnvelope';
import { birthdayContent } from './data/birthdayContent';
import { soundEngine } from './utils/soundEngine';

type PageIndex = 0 | 1 | 2 | 3 | 4 | 5;

const PAGE_LABELS: Record<PageIndex, string> = {
  0: 'Envelope',
  1: 'Letter',
  2: 'Memories',
  3: '18th Reveal',
  4: 'Birthday Cake',
  5: 'Gift',
};

export default function App() {
  const [page, setPage] = useState<PageIndex>(0);
  const [isMuted, setIsMuted] = useState(false);

  useEffect(() => {
    return () => {
      soundEngine.stopMelody();
    };
  }, []);

  const goToPage = useCallback((nextPage: PageIndex) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenEnvelope = useCallback(() => {
    soundEngine.setMuted(isMuted);
    soundEngine.playSealOpenChime();
    soundEngine.startMelody();
    goToPage(1);
  }, [goToPage, isMuted]);

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEngine.setMuted(nextMuted);
    if (!nextMuted && page > 0) {
      soundEngine.startMelody();
    }
  };

  const handleGiftAudioPlayingChange = useCallback(
    (playing: boolean) => {
      if (playing) {
        soundEngine.stopMelody();
      } else if (!isMuted && page > 0) {
        soundEngine.startMelody();
      }
    },
    [isMuted, page]
  );

  const handleReplay = () => {
    soundEngine.stopMelody();
    goToPage(0);
  };

  return (
    <div className="relative min-h-[100dvh] w-full bg-[#0A090B] text-[#F7EFE2]">
      {/* Compact Top Bar: Page Progress Dots (when opened) + Persistent Audio Toggle */}
      <header className="pointer-events-none fixed top-0 right-0 left-0 z-40 flex h-14 items-center justify-between px-4 sm:px-6">
        <div className="w-11" aria-hidden="true" />

        {page > 0 ? (
          <nav
            aria-label="Surprise chapters"
            className="pointer-events-auto flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#161318]/85 px-2.5 py-1 backdrop-blur-md"
          >
            {([1, 2, 3, 4, 5] as PageIndex[]).map((step) => {
              const isActive = page === step;
              return (
                <button
                  key={step}
                  type="button"
                  onClick={() => goToPage(step)}
                  aria-label={`Go to ${PAGE_LABELS[step]}`}
                  aria-current={isActive ? 'page' : undefined}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                >
                  <span
                    className={`block rounded-full transition-all duration-200 ${
                      isActive
                        ? 'h-2.5 w-6 bg-[#D4AF37]'
                        : 'h-2 w-2 bg-[#D4AF37]/35 hover:bg-[#D4AF37]/70'
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={handleToggleMute}
          aria-label={isMuted ? 'Unmute birthday melody' : 'Mute birthday melody'}
          aria-pressed={!isMuted}
          className="pointer-events-auto flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#161318]/90 text-[#F7EFE2] shadow-sm backdrop-blur-md transition-colors hover:border-[#E8C96D] hover:bg-[#1E1922] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
        >
          {isMuted ? (
            <VolumeX className="h-5 w-5 text-[#C2B3A3]" aria-hidden="true" />
          ) : (
            <Volume2 className="h-5 w-5 text-[#E8C96D]" aria-hidden="true" />
          )}
        </button>
      </header>

      <main className="w-full">
        <AnimatePresence mode="wait">
          {page === 0 && (
            <motion.div
              key="page-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <OpeningEnvelope
                recipientName={birthdayContent.recipientName}
                onOpen={handleOpenEnvelope}
              />
            </motion.div>
          )}

          {page === 1 && (
            <motion.div
              key="page-1"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <LoveLetterSection
                salutation={birthdayContent.letterSalutation}
                paragraphs={birthdayContent.letterParagraphs}
                signOff={birthdayContent.letterSignOff}
                senderName={birthdayContent.senderName}
                onBack={() => goToPage(0)}
                onContinue={() => goToPage(2)}
              />
            </motion.div>
          )}

          {page === 2 && (
            <motion.div
              key="page-2"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <MemoriesGallery
                memories={birthdayContent.memories}
                onBack={() => goToPage(1)}
                onContinue={() => goToPage(3)}
              />
            </motion.div>
          )}

          {page === 3 && (
            <motion.div
              key="page-3"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <CelebrationReveal
                recipientName={birthdayContent.recipientName}
                onBack={() => goToPage(2)}
                onMakeAWish={() => goToPage(4)}
                onCelebrate={() => soundEngine.playCelebrationChime()}
              />
            </motion.div>
          )}

          {page === 4 && (
            <motion.div
              key="page-4"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <BirthdayCakeFinale
                onBack={() => goToPage(3)}
                onOpenGift={() => goToPage(5)}
                onCandlesBlownOut={() => soundEngine.playCelebrationChime()}
              />
            </motion.div>
          )}

          {page === 5 && (
            <motion.div
              key="page-5"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            >
              <GiftAudioPage
                recipientName={birthdayContent.recipientName}
                giftAudio={birthdayContent.giftAudio}
                onBack={() => goToPage(4)}
                onReplay={handleReplay}
                onAudioPlayingChange={handleGiftAudioPlayingChange}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
