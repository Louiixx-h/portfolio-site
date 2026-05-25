import siteConfig from "../data/siteConfig.json";

class SoundManager {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = !siteConfig.enableSound;

  constructor() {
    // Check local storage for mute preference
    const savedMute = localStorage.getItem("alex_portfolio_muted");
    if (savedMute !== null) {
      this.isMuted = savedMute === "true";
    }
  }

  private initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    return this.ctx;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    localStorage.setItem("alex_portfolio_muted", String(this.isMuted));
    this.playConfirm();
    return this.isMuted;
  }

  public getMuteState(): boolean {
    return this.isMuted;
  }

  private playTone(
    freq: number,
    type: OscillatorType,
    duration: number,
    gainStart: number = 0.1,
    timeOffset: number = 0
  ) {
    if (this.isMuted) return;

    try {
      const audioCtx = this.initContext();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime + timeOffset);

      gainNode.gain.setValueAtTime(gainStart, audioCtx.currentTime + timeOffset);
      // Exponential decay
      gainNode.gain.exponentialRampToValueAtTime(
        0.0001,
        audioCtx.currentTime + timeOffset + duration
      );

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.start(audioCtx.currentTime + timeOffset);
      osc.stop(audioCtx.currentTime + timeOffset + duration);
    } catch (e) {
      console.warn("Failed to play sound: AudioContext was probably not initialized by user gesture.", e);
    }
  }

  // A tiny retro select tick
  public playSelect() {
    this.playTone(880, "square", 0.06, 0.05);
  }

  // A firm retro confirmation beep (two tones: low to high)
  public playConfirm() {
    this.playTone(523.25, "square", 0.08, 0.08, 0);
    this.playTone(1046.5, "square", 0.15, 0.08, 0.05);
  }

  // A short success sound (retro chord sweep)
  public playSuccess() {
    const tones = [523.25, 659.25, 783.99, 1046.5]; // C E G C
    tones.forEach((freq, idx) => {
      this.playTone(freq, "triangle", 0.18, 0.06, idx * 0.06);
    });
  }

  // A retro jingle for achievements
  public playAchievement() {
    const notes = [440, 554, 659, 880, 784, 880];
    notes.forEach((freq, idx) => {
      const type = idx === notes.length - 1 ? "sine" : "square";
      this.playTone(freq, type, 0.25, 0.05, idx * 0.08);
    });
  }

  // A laser shoot sound (downward sweep)
  public playLaser() {
    if (this.isMuted) return;

    try {
      const audioCtx = this.initContext();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(800, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.18);

      gainNode.gain.setValueAtTime(0.04, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.18);

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.18);
    } catch (e) {
      // Ignored
    }
  }

  // Retro hit/impact sound
  public playHit() {
    if (this.isMuted) return;
    try {
      const audioCtx = this.initContext();
      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(150, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.15);

      gainNode.gain.setValueAtTime(0.12, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.15);

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.15);
    } catch (e) {}
  }
}

export const sound = new SoundManager();
