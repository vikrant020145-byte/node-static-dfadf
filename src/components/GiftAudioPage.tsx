import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Gift, Pause, Play, RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { GiftAudioConfig } from '../data/birthdayContent';
import { resolveAudioAssetUrl } from '../utils/driveMedia';

interface GiftAudioPageProps {
  recipientName: string;
  giftAudio: GiftAudioConfig;
  onBack?: () => void;
  onReplay?: () => void;
  onAudioPlayingChange?: (playing: boolean) => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function GiftAudioPage({
  recipientName,
  giftAudio,
  onBack,
  onReplay,
  onAudioPlayingChange,
}: GiftAudioPageProps) {
  const [isUnwrapped, setIsUnwrapped] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeAudioSrc = resolveAudioAssetUrl(giftAudio.audioUrl);

  useEffect(() => {
    return () => {
      onAudioPlayingChange?.(false);
    };
  }, [onAudioPlayingChange]);

  const handleTogglePlay = async () => {
    if (!activeAudioSrc) {
      setAudioNotice('Audio track is currently unavailable.');
      return;
    }

    const el = audioRef.current;
    if (!el) return;

    setAudioNotice(null);
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
      onAudioPlayingChange?.(false);
    } else {
      try {
        const playPromise = el.play();
        if (playPromise !== undefined) {
          await playPromise;
        }
        setIsPlaying(true);
        onAudioPlayingChange?.(true);
      } catch {
        setAudioNotice('Unable to play audio right now. Please tap Play Roll again.');
        setIsPlaying(false);
        onAudioPlayingChange?.(false);
      }
    }
  };

  const handleRestartTrack = () => {
    const el = audioRef.current;
    if (!el) return;
    el.currentTime = 0;
    setCurrentTime(0);
  };

  const handleSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = Number(event.target.value);
    const el = audioRef.current;
    if (!el || !Number.isFinite(nextTime)) return;
    el.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <section
      aria-labelledby="gift-heading"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-14 sm:px-8"
      style={{
        background:
          'radial-gradient(circle at 50% 28%, rgba(212, 175, 55, 0.16) 0%, transparent 56%), #0A090B',
      }}
    >
      {activeAudioSrc && (
        <audio
          ref={audioRef}
          src={activeAudioSrc}
          preload="auto"
          playsInline
          onLoadedMetadata={(e) => {
            if (Number.isFinite(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onDurationChange={(e) => {
            if (Number.isFinite(e.currentTarget.duration)) {
              setDuration(e.currentTarget.duration);
            }
          }}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onEnded={() => {
            setIsPlaying(false);
            onAudioPlayingChange?.(false);
          }}
          onError={() => {
            setIsPlaying(false);
            onAudioPlayingChange?.(false);
            setAudioNotice('Could not load the song file. Please check the file path.');
          }}
        />
      )}

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex w-full max-w-xl flex-col items-center text-center"
      >
        <p className="font-sans text-xs font-medium tracking-widest text-[#E8C96D] uppercase">
          One Last Gift
        </p>
        <h2
          id="gift-heading"
          className="mt-1 font-serif text-3xl font-semibold text-[#F7EFE2] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          A Special Gift for {recipientName}
        </h2>

        <AnimatePresence mode="wait">
          {!isUnwrapped ? (
            <motion.div
              key="gift-box"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92, y: -12 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex w-full flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setIsUnwrapped(true)}
                aria-label={`Unwrap your gift, ${recipientName}`}
                className="group relative flex cursor-pointer flex-col items-center rounded-3xl p-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
              >
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-[#D4AF37]/15 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                />
                <svg
                  viewBox="0 0 240 230"
                  className="relative h-auto w-[210px] drop-shadow-[0_22px_40px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:-translate-y-1.5 sm:w-[236px]"
                >
                  {/* Gold Ribbon Bow */}
                  <path
                    d="M120 56 C100 22, 62 28, 72 56 C80 68, 108 62, 120 56 Z"
                    fill="#E8C96D"
                    stroke="#F6E6BC"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M120 56 C140 22, 178 28, 168 56 C160 68, 132 62, 120 56 Z"
                    fill="#D4AF37"
                    stroke="#F6E6BC"
                    strokeWidth="1.2"
                  />
                  <circle cx="120" cy="56" r="10" fill="#F6E6BC" stroke="#B88A36" strokeWidth="1.2" />

                  {/* Gift Box Lid */}
                  <rect
                    x="32"
                    y="58"
                    width="176"
                    height="36"
                    rx="8"
                    fill="#1D1821"
                    stroke="#D4AF37"
                    strokeWidth="1.6"
                  />
                  <rect x="108" y="58" width="24" height="36" fill="#D4AF37" />

                  {/* Gift Box Base */}
                  <rect
                    x="42"
                    y="94"
                    width="156"
                    height="112"
                    rx="10"
                    fill="#151218"
                    stroke="#D4AF37"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                  />
                  {/* Vertical & Horizontal Gold Ribbons */}
                  <rect x="108" y="94" width="24" height="112" fill="#D4AF37" fillOpacity="0.92" />
                  <rect x="42" y="140" width="156" height="16" fill="#E8C96D" fillOpacity="0.22" />
                </svg>

                <span className="mt-4 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-gradient-to-r from-[#E8C96D] via-[#D4AF37] to-[#C2972B] px-8 py-3 font-sans text-sm font-semibold text-[#0A090B] shadow-[0_12px_28px_-10px_rgba(212,175,55,0.55)] transition-transform duration-200 group-hover:brightness-105">
                  <Gift className="h-4 w-4" aria-hidden="true" />
                  <span>Tap to Unwrap Gift</span>
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="audio-roll"
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-7 w-full max-w-md"
            >
              {/* Luxury Obsidian & Gold Reel-to-Reel Audio Roll Card */}
              <div className="relative rounded-2xl border border-[#D4AF37]/45 bg-[#161318] p-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.9)] sm:p-8">
                {/* Inner gold hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#D4AF37]/20"
                />

                <div className="relative z-10">
                  <p className="font-serif text-2xl font-semibold text-[#F6E6BC]">
                    {giftAudio.title}
                  </p>
                  <p className="mt-1 font-sans text-xs text-[#C2B3A3]">
                    {giftAudio.subtitle}
                  </p>

                  {/* Dual Spinning Gold Tape Spools */}
                  <div className="my-6 rounded-xl border border-[#D4AF37]/30 bg-[#0E0C10] px-4 py-5">
                    <div className="flex items-center justify-center gap-5 sm:gap-7">
                      {/* Left Reel */}
                      <div className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                        <motion.svg
                          viewBox="0 0 100 100"
                          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                          transition={
                            isPlaying
                              ? { repeat: Infinity, duration: 3.2, ease: 'linear' }
                              : { duration: 0.3 }
                          }
                          className="h-full w-full"
                        >
                          <circle cx="50" cy="50" r="46" fill="#1B171F" stroke="#D4AF37" strokeWidth="2.5" />
                          <circle cx="50" cy="50" r="36" fill="none" stroke="#E8C96D" strokeOpacity="0.35" strokeWidth="6" />
                          {[0, 120, 240].map((deg) => (
                            <g key={deg} transform={`rotate(${deg} 50 50)`}>
                              <path
                                d="M44 16 L56 16 L53 36 L47 36 Z"
                                fill="#D4AF37"
                                fillOpacity="0.85"
                              />
                            </g>
                          ))}
                          <circle cx="50" cy="50" r="12" fill="#E8C96D" stroke="#0A090B" strokeWidth="2" />
                          <circle cx="50" cy="50" r="4" fill="#0A090B" />
                        </motion.svg>
                      </div>

                      {/* Tape Bridge */}
                      <div className="flex flex-1 flex-col items-center gap-2">
                        <div className="h-0.5 w-full bg-gradient-to-r from-[#D4AF37]/40 via-[#E8C96D] to-[#D4AF37]/40" />
                        <div className="flex h-6 items-end justify-center gap-1" aria-hidden="true">
                          {[0.45, 0.85, 0.6, 1, 0.55].map((heightRatio, idx) => (
                            <motion.span
                              key={idx}
                              animate={
                                isPlaying
                                  ? {
                                      scaleY: [0.35, heightRatio, 0.4],
                                    }
                                  : { scaleY: 0.3 }
                              }
                              transition={
                                isPlaying
                                  ? {
                                      repeat: Infinity,
                                      duration: 0.65 + idx * 0.1,
                                      ease: 'easeInOut',
                                    }
                                  : { duration: 0.2 }
                              }
                              style={{ transformOrigin: 'bottom center' }}
                              className="h-5 w-1 rounded-full bg-[#E8C96D]"
                            />
                          ))}
                        </div>
                        <div className="h-0.5 w-full bg-gradient-to-r from-[#D4AF37]/40 via-[#E8C96D] to-[#D4AF37]/40" />
                      </div>

                      {/* Right Reel */}
                      <div className="relative flex h-20 w-20 items-center justify-center sm:h-24 sm:w-24">
                        <motion.svg
                          viewBox="0 0 100 100"
                          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                          transition={
                            isPlaying
                              ? { repeat: Infinity, duration: 3.2, ease: 'linear' }
                              : { duration: 0.3 }
                          }
                          className="h-full w-full"
                        >
                          <circle cx="50" cy="50" r="46" fill="#1B171F" stroke="#D4AF37" strokeWidth="2.5" />
                          <circle cx="50" cy="50" r="36" fill="none" stroke="#E8C96D" strokeOpacity="0.35" strokeWidth="6" />
                          {[60, 180, 300].map((deg) => (
                            <g key={deg} transform={`rotate(${deg} 50 50)`}>
                              <path
                                d="M44 16 L56 16 L53 36 L47 36 Z"
                                fill="#D4AF37"
                                fillOpacity="0.85"
                              />
                            </g>
                          ))}
                          <circle cx="50" cy="50" r="12" fill="#E8C96D" stroke="#0A090B" strokeWidth="2" />
                          <circle cx="50" cy="50" r="4" fill="#0A090B" />
                        </motion.svg>
                      </div>
                    </div>

                    {/* Progress Scrubber & Tabular Time */}
                    <div className="mt-5">
                      <input
                        type="range"
                        min={0}
                        max={duration || 100}
                        value={duration > 0 ? currentTime : 0}
                        onChange={handleSeek}
                        disabled={!activeAudioSrc || duration <= 0}
                        aria-label="Audio playback progress"
                        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#241E28] accent-[#D4AF37] disabled:cursor-default"
                        style={{
                          background: `linear-gradient(to right, #D4AF37 ${progressPercent}%, #241E28 ${progressPercent}%)`,
                        }}
                      />
                      <div className="mt-1.5 flex items-center justify-between font-sans text-xs tabular-nums text-[#C2B3A3]">
                        <span>{formatTime(currentTime)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Playback Controls */}
                  <div className="flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleRestartTrack}
                      disabled={!activeAudioSrc}
                      aria-label="Restart audio"
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#D4AF37]/35 bg-[#0E0C10] text-[#C2B3A3] transition-colors hover:border-[#D4AF37] hover:text-[#F7EFE2] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[#D4AF37]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label={isPlaying ? 'Pause audio roll' : 'Play audio roll'}
                      className="inline-flex min-h-[48px] min-w-[140px] cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8C96D] via-[#D4AF37] to-[#C2972B] px-7 py-3 font-sans text-sm font-semibold text-[#0A090B] shadow-[0_10px_25px_-8px_rgba(212,175,55,0.5)] transition-all duration-200 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C96D] active:scale-[0.98]"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="h-4 w-4 fill-current" aria-hidden="true" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                          <span>Play Roll</span>
                        </>
                      )}
                    </button>
                  </div>

                  {audioNotice && (
                    <p role="status" className="mt-4 font-sans text-xs text-[#E8C96D]">
                      {audioNotice}
                    </p>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom Navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={() => {
                if (audioRef.current && isPlaying) {
                  audioRef.current.pause();
                  setIsPlaying(false);
                  onAudioPlayingChange?.(false);
                }
                onBack();
              }}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#161318] px-5 py-3 font-sans text-sm font-medium text-[#C2B3A3] transition-colors hover:border-[#D4AF37] hover:text-[#F7EFE2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Cake</span>
            </button>
          )}

          {onReplay && (
            <button
              type="button"
              onClick={() => {
                if (audioRef.current && isPlaying) {
                  audioRef.current.pause();
                  setIsPlaying(false);
                  onAudioPlayingChange?.(false);
                }
                onReplay();
              }}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/25 bg-transparent px-6 py-3 font-sans text-sm font-medium text-[#C2B3A3] transition-colors hover:border-[#D4AF37]/60 hover:text-[#F7EFE2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Replay from Start</span>
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
