import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Gift, Mic, MicOff, RotateCcw, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ConfettiCanvas } from './ConfettiCanvas';

interface BirthdayCakeFinaleProps {
  onCandlesBlownOut?: () => void;
  onBack?: () => void;
  onOpenGift?: () => void;
}

export function BirthdayCakeFinale({
  onCandlesBlownOut,
  onBack,
  onOpenGift,
}: BirthdayCakeFinaleProps) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [heartBurst, setHeartBurst] = useState(0);
  const [micActive, setMicActive] = useState(false);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [blowProgress, setBlowProgress] = useState(0);

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);
  const sustainedRef = useRef(0);

  const stopMic = useCallback(() => {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioCtxRef.current) {
      void audioCtxRef.current.close();
      audioCtxRef.current = null;
    }
    sustainedRef.current = 0;
    setMicActive(false);
    setBlowProgress(0);
  }, []);

  useEffect(() => {
    return () => {
      stopMic();
    };
  }, [stopMic]);

  const extinguishCandles = useCallback(() => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setHeartBurst((c) => c + 1);
    stopMic();
    onCandlesBlownOut?.();
  }, [candlesLit, onCandlesBlownOut, stopMic]);

  const relightCandles = () => {
    setCandlesLit(true);
    setMicNotice(null);
    setBlowProgress(0);
  };

  const toggleMicListening = async () => {
    if (micActive) {
      stopMic();
      return;
    }

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      setMicNotice('Microphone is not supported here — tap the candles to blow them out!');
      return;
    }

    try {
      setMicNotice(null);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        setMicNotice('Tap the candles directly to blow them out!');
        stopMic();
        return;
      }

      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.65;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      setMicActive(true);

      const detectBlow = () => {
        if (!streamRef.current) return;
        analyser.getByteFrequencyData(dataArray);

        let sum = 0;
        const binCount = Math.min(28, dataArray.length);
        for (let i = 0; i < binCount; i += 1) {
          sum += dataArray[i];
        }
        const avg = sum / binCount;

        if (avg > 48) {
          sustainedRef.current = Math.min(100, sustainedRef.current + 8);
        } else {
          sustainedRef.current = Math.max(0, sustainedRef.current - 3);
        }

        setBlowProgress(sustainedRef.current);

        if (sustainedRef.current >= 100) {
          extinguishCandles();
          return;
        }

        rafRef.current = window.requestAnimationFrame(detectBlow);
      };

      rafRef.current = window.requestAnimationFrame(detectBlow);
    } catch {
      setMicNotice('Microphone access was declined — tap the candles to blow them out!');
      stopMic();
    }
  };

  return (
    <section
      aria-labelledby="cake-heading"
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-14 sm:px-8"
      style={{
        background:
          'radial-gradient(circle at 50% 35%, rgba(212, 175, 55, 0.14) 0%, transparent 55%), #0A090B',
      }}
    >
      <ConfettiCanvas trigger={heartBurst} variant="hearts" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex w-full max-w-xl flex-col items-center text-center"
      >
        <p className="font-sans text-xs font-medium tracking-widest text-[#E8C96D] uppercase">
          The Finale
        </p>
        <h2
          id="cake-heading"
          className="mt-1 font-serif text-3xl font-semibold text-[#F7EFE2] sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          Your 18th Birthday Cake
        </h2>

        <p className="mt-3 max-w-md font-sans text-sm leading-relaxed text-[#C2B3A3] sm:text-base">
          {candlesLit
            ? 'Make a wish and tap the candles (or blow into your mic) to blow them out!'
            : 'Your wish is on its way.'}
        </p>

        {/* Interactive Black & Gold Tiered Cake & Glowing "18" Candles */}
        <div className="relative mt-5 flex flex-col items-center">
          {/* Warm candle halo glow */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 left-1/2 h-44 w-56 -translate-x-1/2 rounded-full bg-[#E8C96D]/28 blur-2xl transition-opacity duration-700 ${
              candlesLit ? 'opacity-100' : 'opacity-0'
            }`}
          />

          <button
            type="button"
            onClick={candlesLit ? extinguishCandles : relightCandles}
            aria-label={
              candlesLit
                ? 'Tap to blow out the 18 candles'
                : 'Tap to relight the 18 candles'
            }
            className="group relative cursor-pointer rounded-3xl p-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            <svg
              viewBox="0 0 320 330"
              className="h-auto w-[260px] drop-shadow-[0_20px_40px_rgba(0,0,0,0.85)] sm:w-[300px]"
            >
              {/* --- CANDLE FLAMES OR RISING SMOKE WISPS --- */}
              {candlesLit ? (
                <g>
                  {/* Flame above "1" */}
                  <g transform="translate(136, 48)">
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="13"
                      ry="19"
                      fill="#F3D98B"
                      fillOpacity="0.38"
                    />
                    <path
                      d="M0 -15 C7 -6, 8 5, 0 11 C-8 5, -7 -6, 0 -15 Z"
                      fill="#FFAF40"
                      className="animate-flame"
                    />
                    <path
                      d="M0 -9 C4 -3, 4 4, 0 8 C-4 4, -4 -3, 0 -9 Z"
                      fill="#FFF8DF"
                      className="animate-flame"
                    />
                  </g>

                  {/* Flame above "8" */}
                  <g transform="translate(184, 48)">
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="13"
                      ry="19"
                      fill="#F3D98B"
                      fillOpacity="0.38"
                    />
                    <path
                      d="M0 -15 C7 -6, 8 5, 0 11 C-8 5, -7 -6, 0 -15 Z"
                      fill="#FFAF40"
                      className="animate-flame"
                    />
                    <path
                      d="M0 -9 C4 -3, 4 4, 0 8 C-4 4, -4 -3, 0 -9 Z"
                      fill="#FFF8DF"
                      className="animate-flame"
                    />
                  </g>
                </g>
              ) : (
                <g>
                  <g transform="translate(136, 56)" className="animate-smoke">
                    <path
                      d="M0 0 C-6 -12, 8 -24, -3 -38 C-10 -46, 4 -54, 0 -62"
                      fill="none"
                      stroke="#D8CBB8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="-2" cy="-22" r="4" fill="#E8C96D" fillOpacity="0.35" />
                  </g>
                  <g
                    transform="translate(184, 56)"
                    style={{ animationDelay: '0.18s' }}
                    className="animate-smoke"
                  >
                    <path
                      d="M0 0 C7 -14, -7 -26, 4 -40 C10 -48, -4 -56, 2 -64"
                      fill="none"
                      stroke="#D8CBB8"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <circle cx="3" cy="-25" r="4.5" fill="#E8C96D" fillOpacity="0.35" />
                  </g>
                </g>
              )}

              {/* Candle Wicks */}
              <line x1="136" y1="59" x2="136" y2="68" stroke="#E8C96D" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="184" y1="59" x2="184" y2="68" stroke="#E8C96D" strokeWidth="2.2" strokeLinecap="round" />

              {/* Glowing "18" Candles */}
              <g>
                <rect
                  x="126"
                  y="68"
                  width="18"
                  height="54"
                  rx="7"
                  fill="#1C1821"
                  stroke="#E8C96D"
                  strokeWidth="1.6"
                />
                <path
                  d="M126 84 L144 76 M126 100 L144 92 M126 116 L144 108"
                  stroke="#D4AF37"
                  strokeOpacity="0.6"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <text
                  x="135"
                  y="102"
                  textAnchor="middle"
                  fill="#F6E6BC"
                  fontSize="16"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontWeight="700"
                >
                  1
                </text>
              </g>

              <g>
                <rect
                  x="175"
                  y="68"
                  width="18"
                  height="54"
                  rx="7"
                  fill="#1C1821"
                  stroke="#E8C96D"
                  strokeWidth="1.6"
                />
                <path
                  d="M175 84 L193 76 M175 100 L193 92 M175 116 L193 108"
                  stroke="#D4AF37"
                  strokeOpacity="0.6"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <text
                  x="184"
                  y="102"
                  textAnchor="middle"
                  fill="#F6E6BC"
                  fontSize="16"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontWeight="700"
                >
                  8
                </text>
              </g>

              {/* Top Tier (Obsidian Velvet & Gold Drip) */}
              <rect
                x="88"
                y="120"
                width="144"
                height="62"
                rx="16"
                fill="#1D1821"
                stroke="#D4AF37"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <path
                d="M88 134 C88 124, 96 120, 104 120 L216 120 C224 120, 232 124, 232 134 L232 142 C226 149, 217 148, 212 140 C206 151, 194 152, 188 141 C182 153, 168 153, 160 141 C152 153, 138 152, 132 140 C126 151, 114 150, 108 140 C102 148, 93 148, 88 141 Z"
                fill="#E8C96D"
              />
              {/* Gold pearls between tiers */}
              {[98, 114, 130, 146, 162, 178, 194, 210, 222].map((cx) => (
                <circle
                  key={cx}
                  cx={cx}
                  cy="181"
                  r="4"
                  fill="#F6E6BC"
                  stroke="#B88A36"
                  strokeWidth="0.8"
                />
              ))}

              {/* Bottom Tier (Matte Black & Champagne Gold Ganache) */}
              <rect
                x="56"
                y="182"
                width="208"
                height="80"
                rx="18"
                fill="#151218"
                stroke="#D4AF37"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <path
                d="M56 198 C56 188, 64 182, 74 182 L246 182 C256 182, 264 188, 264 198 L264 208 C257 216, 246 215, 240 205 C232 220, 217 220, 209 206 C201 221, 185 221, 177 206 C169 222, 151 222, 143 206 C135 221, 119 221, 111 206 C103 220, 88 220, 80 205 C74 215, 63 216, 56 208 Z"
                fill="#D4AF37"
              />
              {/* Gold Heart Detail on Bottom Tier */}
              <path
                d="M160 245 C160 245, 147 236, 147 227 C147 222.5, 150.5 219, 154.5 219 C157 219, 159 220.5, 160 222.5 C161 220.5, 163 219, 165.5 219 C169.5 219, 173 222.5, 173 227 C173 236, 160 245, 160 245 Z"
                fill="#E8C96D"
              />
              {/* Gold & Ivory Sprinkles */}
              <circle cx="90" cy="236" r="2.8" fill="#E8C96D" />
              <circle cx="116" cy="244" r="2.6" fill="#F6E6BC" />
              <circle cx="204" cy="244" r="2.6" fill="#F6E6BC" />
              <circle cx="230" cy="236" r="2.8" fill="#E8C96D" />

              {/* Brushed Gold Cake Stand */}
              <rect
                x="34"
                y="262"
                width="252"
                height="13"
                rx="6.5"
                fill="#221D26"
                stroke="#D4AF37"
                strokeWidth="1.5"
              />
              <path
                d="M138 275 L182 275 L192 308 L128 308 Z"
                fill="#19151C"
                stroke="#D4AF37"
                strokeWidth="1.4"
              />
              <rect
                x="110"
                y="306"
                width="100"
                height="10"
                rx="5"
                fill="#221D26"
                stroke="#D4AF37"
                strokeWidth="1.4"
              />
            </svg>
          </button>
        </div>

        {/* Controls & Finale Message */}
        <AnimatePresence mode="wait">
          {candlesLit ? (
            <motion.div
              key="lit-controls"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mt-5 flex flex-col items-center gap-4"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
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
                  onClick={extinguishCandles}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#E8C96D] via-[#D4AF37] to-[#C2972B] px-7 py-3 font-sans text-sm font-semibold text-[#0A090B] shadow-[0_12px_28px_-10px_rgba(212,175,55,0.5)] transition-all duration-200 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C96D] active:scale-[0.98]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Tap to Blow Candles</span>
                </button>

                <button
                  type="button"
                  onClick={toggleMicListening}
                  aria-pressed={micActive}
                  className={`inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border px-6 py-3 font-sans text-sm font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37] active:scale-[0.98] ${
                    micActive
                      ? 'border-[#E8C96D] bg-[#241E14] text-[#F6E6BC]'
                      : 'border-[#D4AF37]/45 bg-[#161318] text-[#F7EFE2] hover:border-[#E8C96D] hover:bg-[#1E1922]'
                  }`}
                >
                  {micActive ? (
                    <MicOff className="h-4 w-4 text-[#E8C96D]" aria-hidden="true" />
                  ) : (
                    <Mic className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                  )}
                  <span>{micActive ? 'Listening... Blow Now' : 'Use Microphone'}</span>
                </button>
              </div>

              {micActive && (
                <div className="w-56">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#241E28]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F6E6BC] transition-all duration-75"
                      style={{ width: `${blowProgress}%` }}
                    />
                  </div>
                  <p className="mt-1.5 font-sans text-xs text-[#C2B3A3]">
                    Blow gently into your microphone
                  </p>
                </div>
              )}

              {micNotice && (
                <p role="status" className="max-w-xs font-sans text-xs text-[#E8C96D]">
                  {micNotice}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="blown-finale"
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 flex flex-col items-center"
            >
              <div className="rounded-2xl border border-[#D4AF37]/50 bg-[#161318]/95 px-8 py-6 shadow-[0_20px_50px_-14px_rgba(212,175,55,0.35)]">
                <p
                  className="font-serif text-3xl font-semibold tracking-tight text-[#F6E6BC] sm:text-5xl"
                  style={{
                    textShadow: '0 0 28px rgba(212, 175, 55, 0.45)',
                    textWrap: 'balance',
                  }}
                >
                  Happy 18th, My Love ✨
                </p>
                <p className="mt-2 font-serif text-lg italic text-[#C2B3A3] sm:text-xl">
                  May every wish you just made come true.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={relightCandles}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-[#D4AF37]/40 bg-[#161318] px-5 py-3 font-sans text-xs font-medium text-[#F7EFE2] transition-colors hover:border-[#E8C96D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Relight Candles</span>
                </button>

                {onOpenGift && (
                  <button
                    type="button"
                    onClick={onOpenGift}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full bg-gradient-to-r from-[#E8C96D] via-[#D4AF37] to-[#C2972B] px-7 py-3 font-sans text-sm font-semibold text-[#0A090B] shadow-[0_12px_28px_-10px_rgba(212,175,55,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C96D] active:scale-[0.98]"
                  >
                    <Gift className="h-4 w-4" aria-hidden="true" />
                    <span>Open Your Gift</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
