import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Camera, X } from 'lucide-react';
import { motion } from 'motion/react';
import type { PolaroidMemory } from '../data/birthdayContent';
import { resolveDriveImageUrl, resolveDriveVideoUrl } from '../utils/driveMedia';

interface MemoriesGalleryProps {
  memories: PolaroidMemory[];
  onContinue: () => void;
  onBack?: () => void;
}

const TAPE_STYLES: Record<PolaroidMemory['tapeTone'], string> = {
  blush: 'bg-[#D4AF37]/45 border-[#E8C96D]/45',
  lavender: 'bg-[#B89242]/45 border-[#D4AF37]/40',
  gold: 'bg-[#E8C96D]/50 border-[#F6E6BC]/45',
  rose: 'bg-[#C99E46]/45 border-[#E8C96D]/40',
};

export function MemoriesGallery({
  memories,
  onContinue,
  onBack,
}: MemoriesGalleryProps) {
  const [selectedMemory, setSelectedMemory] = useState<PolaroidMemory | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedMemory) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedMemory(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMemory]);

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      aria-labelledby="memories-heading"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-14 sm:px-8"
      style={{
        background:
          'radial-gradient(circle at 80% 15%, rgba(212, 175, 55, 0.08) 0%, transparent 45%), #0A090B',
      }}
    >
      <div className="mx-auto w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-center"
        >
          <p className="font-sans text-xs font-medium tracking-widest text-[#E8C96D] uppercase">
            Captured Moments
          </p>
          <h2
            id="memories-heading"
            className="mt-1 font-serif text-3xl font-semibold text-[#F7EFE2] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Our Memories
          </h2>
          <p className="mx-auto mt-2 max-w-md font-sans text-sm text-[#C2B3A3]">
            Frames ready for our favorite moments together.
          </p>
        </motion.div>

        {/* Polaroid Masonry-Style Responsive Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {memories.map((memory, index) => {
            const resolvedVideoUrl = memory.videoUrl
              ? resolveDriveVideoUrl(memory.videoUrl)
              : '';
            const resolvedImageUrl = resolveDriveImageUrl(memory.imageUrl);
            const hasVideo = Boolean(resolvedVideoUrl);
            const hasImage = Boolean(resolvedImageUrl) && !failedImages[memory.id];
            const cropClass =
              memory.objectPosition === 'center' ? 'object-center' : 'object-top';

            return (
              <motion.figure
                key={memory.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ transform: `rotate(${memory.tiltDeg}deg)` }}
                className="group relative mx-auto w-full max-w-[300px] rounded-sm border border-[#D4AF37]/30 bg-[#161318] p-3.5 pb-5 shadow-[0_18px_36px_-18px_rgba(0,0,0,0.85)] transition-transform duration-200 hover:rotate-0 hover:-translate-y-1 sm:max-w-none"
              >
                {/* Gold Foil Washi Tape Accent */}
                <div
                  aria-hidden="true"
                  className={`absolute -top-3 left-1/2 h-5 w-24 -translate-x-1/2 -rotate-2 border shadow-xs backdrop-blur-[1px] ${TAPE_STYLES[memory.tapeTone]}`}
                />

                {/* Media Area: Responsive Drive Iframe for Video, Direct Img for Photo */}
                {hasVideo ? (
                  <div className="relative aspect-[4/4.5] w-full overflow-hidden border border-[#D4AF37]/20 bg-[#0E0C10]">
                    <iframe
                      src={resolvedVideoUrl}
                      title={memory.caption || `Shalini memory video ${index + 1}`}
                      allow="autoplay"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                ) : hasImage ? (
                  <button
                    type="button"
                    onClick={() => setSelectedMemory({ ...memory, imageUrl: resolvedImageUrl })}
                    aria-label={memory.caption || `View photo ${index + 1}`}
                    className="block aspect-[4/4.5] w-full cursor-pointer overflow-hidden border border-[#D4AF37]/20 bg-[#0E0C10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                  >
                    <img
                      src={resolvedImageUrl}
                      alt={memory.caption || `Shalini memory ${index + 1}`}
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(memory.id)}
                      className={`h-full w-full object-cover ${cropClass} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  </button>
                ) : (
                  <div className="flex aspect-[4/4.5] w-full flex-col items-center justify-center border border-[#D4AF37]/20 bg-gradient-to-br from-[#1B171F] via-[#131016] to-[#1D1812] p-5 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#0A090B]/60 text-[#D4AF37]">
                      <Camera className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <p className="mt-3 font-serif text-lg italic text-[#C2B3A3]">
                      Photo {index + 1}
                    </p>
                  </div>
                )}

                {memory.caption && (
                  <figcaption className="mt-3.5 px-1 text-center">
                    <p className="font-serif text-lg leading-snug italic text-[#F7EFE2]">
                      {memory.caption}
                    </p>
                  </figcaption>
                )}
              </motion.figure>
            );
          })}
        </div>

        {/* Page Navigation */}
        <div className="mt-12 flex items-center justify-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#161318] px-5 py-3 font-sans text-sm font-medium text-[#C2B3A3] transition-colors hover:border-[#D4AF37] hover:text-[#F7EFE2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back</span>
            </button>
          )}
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E8C96D] via-[#D4AF37] to-[#C2972B] px-8 py-3 font-sans text-sm font-semibold text-[#0A090B] shadow-[0_12px_28px_-10px_rgba(212,175,55,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C96D] active:scale-[0.98]"
          >
            <span>Continue</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Accessible Lightbox Modal when a populated photo is clicked */}
      {selectedMemory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Memory photo"
          onClick={() => setSelectedMemory(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A090B]/85 p-5 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-xl border border-[#D4AF37]/40 bg-[#161318] p-4 pb-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedMemory(null)}
              aria-label="Close photo preview"
              className="absolute -top-3 -right-3 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#161318] text-[#F7EFE2] shadow-md transition-colors hover:bg-[#241E28] focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="max-h-[75dvh] w-full overflow-hidden rounded-sm bg-[#0E0C10]">
              <img
                src={selectedMemory.imageUrl}
                alt={selectedMemory.caption || 'Memory with Shalini'}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[75dvh] w-full object-contain"
              />
            </div>
            {selectedMemory.caption && (
              <p className="mt-4 text-center font-serif text-xl italic text-[#F7EFE2]">
                {selectedMemory.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
