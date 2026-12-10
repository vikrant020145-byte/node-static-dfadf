import { useEffect, useState } from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { ConfettiCanvas } from './ConfettiCanvas';

interface CelebrationRevealProps {
  recipientName: string;
  onMakeAWish: () => void;
  onBack?: () => void;
  onCelebrate?: () => void;
}

const BALLOONS = [
  { left: '6%', top: '14%', fill: '#1B171F', stroke: '#D4AF37', highlight: '#E8C96D', delay: '0s', scale: 0.95 },
  { left: '84%', top: '16%', fill: '#D4AF37', stroke: '#F6E6BC', highlight: '#FFF6D8', delay: '0.9s', scale: 1.0 },
  { left: '12%', top: '62%', fill: '#C2972B', stroke: '#F6E6BC', highlight: '#FFF6D8', delay: '1.5s', scale: 0.88 },
  { left: '82%', top: '64%', fill: '#1E1A22', stroke: '#E8C96D', highlight: '#D4AF37', delay: '0.5s', scale: 0.9 },
];

export function CelebrationReveal({
  recipientName,
  onMakeAWish,
  onBack,
  onCelebrate,
}: CelebrationRevealProps) {
  const [burstCount, setBurstCount] = useState(0);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setBurstCount(1);
    }, 180);
    return () => window.clearTimeout(timer);
  }, []);

  const handleCelebrateAgain = () => {
    setBurstCount((c) => c + 1);
    onCelebrate?.();
  };

  return (
    <section
      aria-labelledby="celebration-heading"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-14 sm:px-8"
      style={{
        background:
          'radial-gradient(circle at 50% 44%, rgba(212, 175, 55, 0.2) 0%, rgba(184, 138, 54, 0.08) 45%, #0A090B 82%)',
      }}
    >
      <ConfettiCanvas trigger={burstCount} variant="pastel" />

      {/* Floating Black & Gold Vector Balloons */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {BALLOONS.map((balloon, idx) => (
          <div
            key={idx}
            style={{
              left: balloon.left,
              top: balloon.top,
              animationDelay: balloon.delay,
              transform: `scale(${balloon.scale})`,
            }}
            className="animate-balloon absolute opacity-85 sm:opacity-95"
          >
            <svg width="64" height="120" viewBox="0 0 64 120" fill="none">
              <path
                d="M32 76C32 76 28 91 34 101C38 108 30 116 31 119"
                stroke="#D4AF37"
                strokeOpacity="0.6"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <ellipse
                cx="32"
                cy="36"
                rx="24"
                ry="30"
                fill={balloon.fill}
                stroke={balloon.stroke}
                strokeWidth="1.4"
              />
              <path
                d="M28 66L36 66L32 72Z"
                fill={balloon.fill}
                stroke={balloon.stroke}
                strokeWidth="1"
              />
              <path
                d="M21 20C18 24 17 30 18 35"
                stroke={balloon.highlight}
                strokeOpacity="0.6"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>
        ))}
      </div>

      {/* Glowing Milestone Centerpiece */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-w-2xl flex-col items-center text-center"
      >
        <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-full border border-[#D4AF37]/65 bg-[#161318]/90 shadow-[0_0_55px_rgba(212,175,55,0.3)] sm:h-28 sm:w-28">
          <span className="font-serif text-5xl font-semibold tracking-tight text-[#E8C96D] sm:text-6xl">
            18
          </span>
        </div>

        <p className="font-sans text-xs font-medium tracking-widest text-[#E8C96D] uppercase">
          A Bright New Chapter
        </p>

        <h2
          id="celebration-heading"
          className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#F7EFE2] sm:text-6xl"
          style={{ textWrap: 'balance' }}
        >
          Happy 18th Birthday, {recipientName}!
        </h2>

        <p className="mt-4 max-w-md font-serif text-xl italic text-[#C2B3A3] sm:text-2xl">
          Here is to eighteen golden years of your light, laughter, and everything ahead.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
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
            onClick={onMakeAWish}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-gradient-to-r from-[#E8C96D] via-[#D4AF37] to-[#C2972B] px-8 py-3 font-sans text-sm font-semibold text-[#0A090B] shadow-[0_12px_30px_-10px_rgba(212,175,55,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C96D] active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Make a Wish</span>
          </button>

          <button
            type="button"
            onClick={handleCelebrateAgain}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#161318]/90 px-6 py-3 font-sans text-sm font-medium text-[#F7EFE2] transition-all duration-200 hover:border-[#E8C96D] hover:bg-[#1E1922] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] active:scale-[0.98]"
          >
            <span>Toss Confetti</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
}
