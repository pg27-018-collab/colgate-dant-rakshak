"use client";

class StoreAudioEngine {
  private ctx: AudioContext | null = null;
  private muted = true;
  private stepTimer: ReturnType<typeof setInterval> | null = null;
  private masterGain: GainNode | null = null;
  private step = 0;

  // 112 BPM 16th-note groove (~134ms per 16th step, 16 steps = 1 bar)
  private readonly stepMs = 134;

  // Upbeat Pop Chord Progression (4-bar loop: Cmaj -> Gmaj -> Am7 -> Fmaj7)
  private readonly chords = [
    [261.63, 329.63, 392.0, 523.25], // C
    [196.0, 246.94, 293.66, 392.0],  // G
    [220.0, 261.63, 329.63, 392.0],  // Am7
    [174.61, 220.0, 261.63, 349.23], // F
  ];

  // Funky pop bass root notes per bar
  private readonly bassRoots = [130.81, 98.0, 110.0, 87.31];

  // Catchy upbeat retail pop lead melody (16-step pattern)
  private readonly leadPattern = [
    523.25, 0, 659.25, 0, 783.99, 659.25, 0, 587.33,
    523.25, 0, 587.33, 659.25, 0, 783.99, 0, 880.0,
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 0.28;

        const filter = this.ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.value = 3200;

        this.masterGain.connect(filter);
        filter.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMuted(muted: boolean) {
    this.muted = muted;
    if (muted) {
      this.stopMallMusic();
    } else {
      this.startMallMusic();
    }
  }

  isMuted() {
    return this.muted;
  }

  private playKick(ctx: AudioContext, time: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(130, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.12);
    gain.gain.setValueAtTime(0.32, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.16);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.18);
  }

  private playHiHat(ctx: AudioContext, time: number, accent = false) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(accent ? 7200 : 5800, time);
    gain.gain.setValueAtTime(accent ? 0.045 : 0.022, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.05);
  }

  private playBass(ctx: AudioContext, time: number, freq: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.16, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.24);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.26);
  }

  private playChordStab(ctx: AudioContext, time: number, chord: number[]) {
    if (!this.masterGain) return;
    chord.forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(0.045, time);
      gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.32);
      osc.connect(gain);
      gain.connect(this.masterGain!);
      osc.start(time);
      osc.stop(time + 0.34);
    });
  }

  private playLeadNote(ctx: AudioContext, time: number, freq: number) {
    if (!this.masterGain) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time);
    gain.gain.setValueAtTime(0.085, time);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 0.22);
    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(time);
    osc.stop(time + 0.24);
  }

  private tickStep() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const stepInBar = this.step % 16;
    const barIndex = Math.floor(this.step / 16) % 4;

    // 4-on-the-floor soft retail pop kick
    if (stepInBar % 4 === 0) {
      this.playKick(ctx, now);
    }

    // Crisp off-beat hi-hats
    if (stepInBar % 2 === 1) {
      this.playHiHat(ctx, now, stepInBar % 4 === 2);
    }

    // Bouncy pop bassline
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 8 || stepInBar === 14) {
      const root = this.bassRoots[barIndex];
      const note = stepInBar === 14 ? root * 1.5 : root;
      this.playBass(ctx, now, note);
    }

    // Bright chord stabs on beats 1 & 2.5
    if (stepInBar === 0 || stepInBar === 6 || stepInBar === 12) {
      this.playChordStab(ctx, now, this.chords[barIndex]);
    }

    // Catchy upbeat pop melody
    const leadFreq = this.leadPattern[stepInBar];
    if (leadFreq > 0) {
      this.playLeadNote(ctx, now, leadFreq);
    }

    this.step++;
  }

  startMallMusic() {
    if (this.muted || this.stepTimer) return;
    this.tickStep();
    this.stepTimer = setInterval(() => {
      this.tickStep();
    }, this.stepMs);
  }

  stopMallMusic() {
    if (this.stepTimer) {
      clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
  }

  playWelcomeChime() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.0001, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.06, now + i * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.08 + 0.65);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.7);
    });
  }

  playSoftClick() {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(680, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.06);
    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.08);
  }
}

export const storeAudio = new StoreAudioEngine();
