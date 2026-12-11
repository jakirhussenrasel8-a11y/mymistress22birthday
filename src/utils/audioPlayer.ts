import { resolveAudioUrl } from './googleDriveMedia';

/**
 * Gentle romantic music-box / soft chime player using Web Audio API,
 * with support for Google Drive audio share links or local MP3 URLs.
 */

const MELODY_SEQUENCE: Array<{ freq: number; duration: number; bass?: number }> = [
  { freq: 392.0, duration: 0.45, bass: 196.0 },
  { freq: 392.0, duration: 0.35 },
  { freq: 440.0, duration: 0.75, bass: 261.63 },
  { freq: 392.0, duration: 0.75 },
  { freq: 523.25, duration: 0.75, bass: 261.63 },
  { freq: 493.88, duration: 1.35, bass: 196.0 },

  { freq: 392.0, duration: 0.45, bass: 196.0 },
  { freq: 392.0, duration: 0.35 },
  { freq: 440.0, duration: 0.75, bass: 293.66 },
  { freq: 392.0, duration: 0.75 },
  { freq: 587.33, duration: 0.75, bass: 293.66 },
  { freq: 523.25, duration: 1.35, bass: 261.63 },

  { freq: 392.0, duration: 0.45, bass: 261.63 },
  { freq: 392.0, duration: 0.35 },
  { freq: 783.99, duration: 0.75, bass: 329.63 },
  { freq: 659.25, duration: 0.75 },
  { freq: 523.25, duration: 0.75, bass: 261.63 },
  { freq: 493.88, duration: 0.75 },
  { freq: 440.0, duration: 1.2, bass: 220.0 },

  { freq: 698.46, duration: 0.45, bass: 174.61 },
  { freq: 698.46, duration: 0.35 },
  { freq: 659.25, duration: 0.75, bass: 261.63 },
  { freq: 523.25, duration: 0.75 },
  { freq: 587.33, duration: 0.75, bass: 196.0 },
  { freq: 523.25, duration: 1.6, bass: 261.63 },
];

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private htmlAudio: HTMLAudioElement | null = null;
  private isPlaying = false;
  private stepIndex = 0;
  private timerId: number | null = null;
  private customUrl = '';
  private useSynthFallback = false;

  configure(customUrl: string) {
    this.customUrl = resolveAudioUrl(customUrl);
    this.useSynthFallback = false;
    if (this.htmlAudio) {
      this.htmlAudio.pause();
      this.htmlAudio = null;
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private playBellNote(freq: number, duration: number, volume = 0.065) {
    const ctx = this.ctx;
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const shimmer = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(freq * 2, now);

    const shimmerGain = ctx.createGain();
    shimmerGain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      now + Math.max(duration + 0.55, 0.9),
    );

    osc.connect(gain);
    shimmer.connect(shimmerGain);
    shimmerGain.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    shimmer.start(now);
    osc.stop(now + duration + 0.65);
    shimmer.stop(now + duration + 0.65);
  }

  private scheduleNextNote = () => {
    if (!this.isPlaying) return;
    const note = MELODY_SEQUENCE[this.stepIndex % MELODY_SEQUENCE.length];
    this.playBellNote(note.freq, note.duration, 0.065);
    if (note.bass) {
      this.playBellNote(note.bass, note.duration * 1.4, 0.03);
    }
    this.stepIndex = (this.stepIndex + 1) % MELODY_SEQUENCE.length;
    this.timerId = window.setTimeout(this.scheduleNextNote, note.duration * 1000);
  };

  private startSynth() {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.isPlaying = true;
    if (this.timerId === null) {
      this.scheduleNextNote();
    }
    return true;
  }

  start(): boolean {
    if (this.isPlaying) return true;

    if (this.customUrl && !this.useSynthFallback) {
      try {
        if (!this.htmlAudio) {
          const audio = new Audio(this.customUrl);
          audio.loop = true;
          audio.volume = 0.5;
          audio.addEventListener('error', () => {
            if (this.isPlaying && !this.useSynthFallback) {
              this.useSynthFallback = true;
              this.startSynth();
            }
          });
          this.htmlAudio = audio;
        }
        this.isPlaying = true;
        const playPromise = this.htmlAudio.play();
        if (playPromise && typeof playPromise.catch === 'function') {
          playPromise.catch(() => {
            if (this.isPlaying && !this.useSynthFallback) {
              this.useSynthFallback = true;
              this.startSynth();
            }
          });
        }
        return true;
      } catch {
        this.useSynthFallback = true;
      }
    }

    return this.startSynth();
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.htmlAudio) {
      this.htmlAudio.pause();
    }
  }

  toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  playWishSparkle() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      window.setTimeout(() => {
        this.playBellNote(freq, 0.9, 0.075);
      }, idx * 95);
    });
  }
}

export const romanticAudio = new RomanticAudioEngine();
