// Gentle Web Audio API music-box synthesizer & celebratory chimes

interface NoteStep {
  freq: number;
  beats: number;
}

// "Happy Birthday" in F major, played delicately like a celesta / music box
const HAPPY_BIRTHDAY_MELODY: NoteStep[] = [
  { freq: 261.63, beats: 0.75 }, // C4
  { freq: 261.63, beats: 0.25 }, // C4
  { freq: 293.66, beats: 1.0 },  // D4
  { freq: 261.63, beats: 1.0 },  // C4
  { freq: 349.23, beats: 1.0 },  // F4
  { freq: 329.63, beats: 2.0 },  // E4

  { freq: 261.63, beats: 0.75 }, // C4
  { freq: 261.63, beats: 0.25 }, // C4
  { freq: 293.66, beats: 1.0 },  // D4
  { freq: 261.63, beats: 1.0 },  // C4
  { freq: 392.00, beats: 1.0 },  // G4
  { freq: 349.23, beats: 2.0 },  // F4

  { freq: 261.63, beats: 0.75 }, // C4
  { freq: 261.63, beats: 0.25 }, // C4
  { freq: 523.25, beats: 1.0 },  // C5
  { freq: 440.00, beats: 1.0 },  // A4
  { freq: 349.23, beats: 1.0 },  // F4
  { freq: 329.63, beats: 1.0 },  // E4
  { freq: 293.66, beats: 2.0 },  // D4

  { freq: 466.16, beats: 0.75 }, // Bb4
  { freq: 466.16, beats: 0.25 }, // Bb4
  { freq: 440.00, beats: 1.0 },  // A4
  { freq: 349.23, beats: 1.0 },  // F4
  { freq: 392.00, beats: 1.0 },  // G4
  { freq: 349.23, beats: 2.5 },  // F4
];

class BirthdaySoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isMuted = false;
  private isPlaying = false;
  private stepIndex = 0;
  private nextTimerId: number | null = null;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.35, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    return this.ctx;
  }

  private playMusicBoxNote(freq: number, durationSec: number, volume = 0.22) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const noteGain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Subtle music-box overtone an octave higher
    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.14, now);

    noteGain.gain.setValueAtTime(0.0001, now);
    noteGain.gain.linearRampToValueAtTime(volume, now + 0.018);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(durationSec * 1.4, 0.85));

    osc.connect(noteGain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + Math.max(durationSec * 1.5, 1.0));
    harmonic.stop(now + Math.max(durationSec * 1.5, 1.0));
  }

  public startMelody() {
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNextNote();
  }

  private scheduleNextNote() {
    if (!this.isPlaying) return;

    const step = HAPPY_BIRTHDAY_MELODY[this.stepIndex];
    const beatMs = 540;
    const durationMs = step.beats * beatMs;

    this.playMusicBoxNote(step.freq, durationMs / 1000, 0.2);
    this.stepIndex = (this.stepIndex + 1) % HAPPY_BIRTHDAY_MELODY.length;

    const pauseAfterPhrase = this.stepIndex === 0 ? 1100 : 0;
    this.nextTimerId = window.setTimeout(() => {
      this.scheduleNextNote();
    }, durationMs + pauseAfterPhrase);
  }

  public stopMelody() {
    this.isPlaying = false;
    if (this.nextTimerId !== null) {
      window.clearTimeout(this.nextTimerId);
      this.nextTimerId = null;
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.linearRampToValueAtTime(muted ? 0 : 0.35, now + 0.08);
    }
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public playSealOpenChime() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playMusicBoxNote(freq, 0.9, 0.18);
      }, idx * 95);
    });
  }

  public playCelebrationChime() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playMusicBoxNote(freq, 1.1, 0.2);
      }, idx * 80);
    });
  }
}

export const soundEngine = new BirthdaySoundEngine();
