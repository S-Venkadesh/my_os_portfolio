const SOUND_PREFERENCE_KEY = 'nature-portfolio-sound-muted';

class SoundEngine {
  private ctx: AudioContext | null = null;
  private isMuted = false;

  constructor() {
    if (typeof window === 'undefined') return;
    try {
      this.isMuted = window.localStorage.getItem(SOUND_PREFERENCE_KEY) === 'true';
    } catch {
      this.isMuted = false;
    }
  }

  private getContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx?.state === 'suspended') void this.ctx.resume();
    return this.ctx;
  }

  private rememberPreference() {
    try {
      window.localStorage.setItem(SOUND_PREFERENCE_KEY, String(this.isMuted));
    } catch {
      // Audio preferences remain available for the current page session.
    }
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    this.rememberPreference();
    if (!this.isMuted) this.playPowerUp();
    return this.isMuted;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    this.rememberPreference();
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  // A brief, quiet glass-and-leaf chime for pointer hover.
  public playHover() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      const tone = ctx.createOscillator();
      const gain = ctx.createGain();
      tone.type = 'sine';
      tone.frequency.setValueAtTime(710, ctx.currentTime);
      tone.frequency.exponentialRampToValueAtTime(540, ctx.currentTime + 0.055);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.018, ctx.currentTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.065);
      tone.connect(gain);
      gain.connect(ctx.destination);
      tone.start();
      tone.stop(ctx.currentTime + 0.07);
    } catch {
      // Audio may be unavailable or blocked by the browser.
    }
  }

  // A warm, low wooden tap with a soft high-frequency edge.
  public playClick() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const body = ctx.createOscillator();
      const bodyGain = ctx.createGain();
      body.type = 'sine';
      body.frequency.setValueAtTime(185, ctx.currentTime);
      body.frequency.exponentialRampToValueAtTime(108, ctx.currentTime + 0.075);
      bodyGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      bodyGain.gain.exponentialRampToValueAtTime(0.052, ctx.currentTime + 0.006);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.09);
      body.connect(bodyGain);
      bodyGain.connect(ctx.destination);
      body.start();
      body.stop(ctx.currentTime + 0.095);

      const tick = ctx.createOscillator();
      const tickGain = ctx.createGain();
      tick.type = 'triangle';
      tick.frequency.setValueAtTime(620, ctx.currentTime);
      tick.frequency.exponentialRampToValueAtTime(350, ctx.currentTime + 0.025);
      tickGain.gain.setValueAtTime(0.012, ctx.currentTime);
      tickGain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.035);
      tick.connect(tickGain);
      tickGain.connect(ctx.destination);
      tick.start();
      tick.stop(ctx.currentTime + 0.04);
    } catch {
      // Audio may be unavailable or blocked by the browser.
    }
  }

  // A soft two-note confirmation when sound is enabled.
  public playPowerUp() {
    if (this.isMuted) return;
    try {
      const ctx = this.getContext();
      if (!ctx) return;
      [523.25, 659.25].forEach((frequency, index) => {
        const start = ctx.currentTime + index * 0.075;
        const tone = ctx.createOscillator();
        const gain = ctx.createGain();
        tone.type = 'sine';
        tone.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.025, start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.15);
        tone.connect(gain);
        gain.connect(ctx.destination);
        tone.start(start);
        tone.stop(start + 0.16);
      });
    } catch {
      // Audio may be unavailable or blocked by the browser.
    }
  }

  public playBeep() {
    this.playHover();
  }

  public playGlitch() {
    this.playClick();
  }
}

export const soundFx = new SoundEngine();
