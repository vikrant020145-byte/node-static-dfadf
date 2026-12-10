import { ArrowLeft, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface LoveLetterSectionProps {
  salutation: string;
  paragraphs: string[];
  signOff: string;
  senderName: string;
  onContinue: () => void;
  onBack?: () => void;
}

export function LoveLetterSection({
  salutation,
  paragraphs,
  signOff,
  senderName,
  onContinue,
  onBack,
}: LoveLetterSectionProps) {
  const hasCustomLetter = paragraphs.length > 0;

  return (
    <section
      aria-labelledby="letter-heading"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 pt-20 pb-12 sm:px-8"
      style={{
        background:
          'radial-gradient(circle at 50% 18%, rgba(212, 175, 55, 0.08) 0%, transparent 55%), #0A090B',
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-2xl"
      >
        <div className="mb-6 text-center">
          <p className="font-sans text-xs font-medium tracking-widest text-[#E8C96D] uppercase">
            The Letter
          </p>
          <h2
            id="letter-heading"
            className="mt-1 font-serif text-3xl font-semibold text-[#F7EFE2] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            A Letter for You
          </h2>
        </div>

        {/* Luxury Dark Velvet & Gold Stationery Card */}
        <article className="paper-stationery-dark relative rounded-2xl border border-[#D4AF37]/30 p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.9)] sm:p-10">
          {/* Subtle inner gold hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-xl border border-[#D4AF37]/20"
          />

          {/* Top decorative corner emblem */}
          <div className="relative z-10 flex items-start justify-between pb-4">
            <p className="font-serif text-2xl font-medium italic text-[#E8C96D] sm:text-3xl">
              {salutation}
            </p>
            <svg
              viewBox="0 0 32 32"
              aria-hidden="true"
              className="h-7 w-7 shrink-0 text-[#D4AF37]"
              fill="none"
            >
              <path
                d="M16 26.5C16 26.5 6 20.2 6 12.8C6 9.5 8.5 7 11.5 7C13.4 7 15.1 8 16 9.5C16.9 8 18.6 7 20.5 7C23.5 7 26 9.5 26 12.8C26 20.2 16 26.5 16 26.5Z"
                stroke="currentColor"
                strokeWidth="1.4"
                fill="rgba(212, 175, 55, 0.14)"
              />
            </svg>
          </div>

          {/* Letter Body */}
          <div className="relative z-10 space-y-5 pt-2 font-sans text-[15px] leading-[36px] tracking-[0.01em] text-[#F7EFE2] sm:text-base">
            {hasCustomLetter ? (
              paragraphs.map((paragraph, index) => (
                <p key={index} className="whitespace-pre-line">
                  {paragraph}
                </p>
              ))
            ) : (
              <div className="min-h-[216px] py-2">
                <p className="font-serif text-xl italic text-[#C2B3A3]">
                  Your personal birthday letter for Shalini goes here...
                </p>
                <div aria-hidden="true" className="h-[144px]" />
              </div>
            )}
          </div>

          {/* Signature Area */}
          <div className="relative z-10 mt-8 flex flex-col items-end text-right">
            <p className="font-serif text-xl italic text-[#C2B3A3]">
              {signOff || 'With all my love,'}
            </p>
            {senderName ? (
              <p className="mt-1 font-serif text-2xl font-semibold text-[#E8C96D]">
                {senderName}
              </p>
            ) : (
              <div
                aria-label="Signature space"
                className="mt-4 h-px w-36 border-b border-dashed border-[#D4AF37]/45"
              />
            )}
          </div>
        </article>

        {/* Page Navigation */}
        <div className="mt-8 flex items-center justify-center gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/35 bg-[#161318] px-5 py-3 font-sans text-sm font-medium text-[#C2B3A3] transition-colors hover:border-[#D4AF37] hover:text-[#F7EFE2] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Envelope</span>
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
      </motion.div>
    </section>
  );
}
