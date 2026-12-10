import { useState } from 'react';
import { motion } from 'motion/react';

interface OpeningEnvelopeProps {
  recipientName: string;
  onOpen: () => void;
}

const SPARKLES = [
  { top: '12%', left: '14%', size: 16, delay: '0s', color: '#E8C96D' },
  { top: '18%', left: '82%', size: 20, delay: '0.8s', color: '#D4AF37' },
  { top: '29%', left: '24%', size: 12, delay: '1.6s', color: '#F6E6BC' },
  { top: '26%', left: '72%', size: 14, delay: '0.4s', color: '#D4AF37' },
  { top: '68%', left: '16%', size: 18, delay: '1.2s', color: '#E8C96D' },
  { top: '74%', left: '84%', size: 15, delay: '2.0s', color: '#F6E6BC' },
  { top: '82%', left: '34%', size: 12, delay: '0.6s', color: '#D4AF37' },
  { top: '10%', left: '52%', size: 13, delay: '1.4s', color: '#E8C96D' },
];

export function OpeningEnvelope({ recipientName, onOpen }: OpeningEnvelopeProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 680);
  };

  return (
    <section
      aria-label="Birthday envelope greeting"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-16"
      style={{
        background:
          'radial-gradient(circle at 50% 22%, rgba(212, 175, 55, 0.14) 0%, transparent 52%), radial-gradient(circle at 20% 80%, rgba(184, 138, 54, 0.1) 0%, transparent 45%), #0A090B',
      }}
    >
      {/* Floating golden sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {SPARKLES.map((sp, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            width={sp.size}
            height={sp.size}
            style={{ top: sp.top, left: sp.left, animationDelay: sp.delay }}
            className="animate-sparkle absolute"
            fill="none"
          >
            <path
              d="M12 2L13.9 9.1L21 11L13.9 12.9L12 20L10.1 12.9L3 11L10.1 9.1L12 2Z"
              fill={sp.color}
              fillOpacity="0.65"
            />
          </svg>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex w-full max-w-md flex-col items-center text-center"
      >
        <p className="mb-3 font-serif text-lg italic tracking-wide text-[#E8C96D] sm:text-xl">
          Eighteenth Birthday Keepsake
        </p>
        <h1
          className="mb-9 font-serif text-4xl font-semibold tracking-tight text-[#F7EFE2] sm:text-5xl"
          style={{ textWrap: 'balance' }}
        >
          A Little Surprise Inside
        </h1>

        {/* Tactile Obsidian & Gold Wax-Sealed Love Envelope */}
        <button
          type="button"
          onClick={handleOpen}
          aria-label={`For ${recipientName} — Tap to Open`}
          className="group relative flex min-h-[44px] w-full max-w-[330px] cursor-pointer flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#D4AF37] sm:max-w-[360px]"
        >
          <motion.div
            animate={
              isOpening
                ? { scale: 1.03, y: -8, opacity: 0 }
                : { scale: 1, y: 0, opacity: 1 }
            }
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-[4/2.75] w-full"
          >
            {/* Soft golden ambient glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[#D4AF37]/25 via-[#B88A36]/15 to-[#F3D98B]/20 blur-xl transition-opacity duration-300 group-hover:opacity-100"
            />

            {/* Envelope Body */}
            <div className="relative h-full w-full overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-[#141117] shadow-[0_22px_50px_-16px_rgba(0,0,0,0.85)]">
              {/* Subtle champagne letter sheet peeking inside */}
              <motion.div
                animate={isOpening ? { y: -38 } : { y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-x-4 top-3 bottom-3 rounded-xl border border-[#D4AF37]/45 bg-[#1F1A14]"
              />

              {/* Envelope Lower Fold Triangles */}
              <svg
                viewBox="0 0 360 248"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
              >
                <polygon
                  points="0,0 185,134 0,248"
                  fill="#17141B"
                  stroke="#D4AF37"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <polygon
                  points="360,0 175,134 360,248"
                  fill="#131016"
                  stroke="#D4AF37"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                />
                <polygon
                  points="0,248 180,120 360,248"
                  fill="#1A161E"
                  stroke="#D4AF37"
                  strokeOpacity="0.38"
                  strokeWidth="1"
                />
                <polyline
                  points="10,244 180,126 350,244"
                  fill="none"
                  stroke="#E8C96D"
                  strokeOpacity="0.45"
                  strokeWidth="1"
                />
              </svg>

              {/* Top Flap */}
              <motion.div
                animate={isOpening ? { rotateX: 165, opacity: 0.4 } : { rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformOrigin: 'top center', perspective: 900 }}
                className="absolute inset-x-0 top-0 z-10 h-[56%]"
              >
                <svg
                  viewBox="0 0 360 140"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                  className="h-full w-full drop-shadow-[0_6px_12px_rgba(0,0,0,0.5)]"
                >
                  <polygon
                    points="0,0 360,0 180,132"
                    fill="#1C1821"
                    stroke="#D4AF37"
                    strokeOpacity="0.45"
                    strokeWidth="1"
                  />
                  <polyline
                    points="12,4 180,124 348,4"
                    fill="none"
                    stroke="#E8C96D"
                    strokeOpacity="0.55"
                    strokeWidth="1"
                  />
                </svg>
              </motion.div>

              {/* Antique Metallic Gold Wax Seal */}
              <motion.div
                animate={isOpening ? { scale: 0.65, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="absolute top-[48%] left-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              >
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#F6E6BC] bg-gradient-to-br from-[#F3D98B] via-[#D4AF37] to-[#9E7822] shadow-[0_8px_22px_rgba(212,175,55,0.42)] transition-transform duration-200 group-hover:scale-105">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#0A090B]/25">
                    <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#1A1308]" fill="currentColor">
                      <path d="M12 20.5c-.3 0-.6-.1-.8-.3C6.1 15.8 3 12.7 3 8.9 3 6.1 5.2 4 7.9 4c1.6 0 3.1.8 4.1 2.1C13 4.8 14.5 4 16.1 4 18.8 4 21 6.1 21 8.9c0 3.8-3.1 6.9-8.2 11.3-.2.2-.5.3-.8.3z" />
                    </svg>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Prompt Label */}
          <span className="mt-8 inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#D4AF37]/60 bg-[#161318] px-7 py-2.5 font-serif text-lg font-medium tracking-wide text-[#F7EFE2] shadow-[0_8px_24px_-8px_rgba(212,175,55,0.3)] transition-all duration-200 group-hover:border-[#E8C96D] group-hover:bg-[#1E1922] group-hover:text-[#F6E6BC]">
            For {recipientName} — Tap to Open
          </span>
        </button>
      </motion.div>
    </section>
  );
}
