class CozyAudioEngine {
  private ctx: AudioContext | null = null;
  private musicInterval: number | null = null;
  private stepIndex = 0;

  private ensureCtx(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    volume = 0.08,
    delay = 0,
    slideToFreq?: number
  ) {
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideToFreq) {
      osc.frequency.exponentialRampToValueAtTime(slideToFreq, now + duration);
    }

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playPlant(enabled: boolean) {
    if (!enabled) return;
    this.playTone(220, 0.09, 'triangle', 0.08, 0, 150);
    this.playTone(340, 0.08, 'sine', 0.05, 0.05, 420);
  }

  playWater(enabled: boolean) {
    if (!enabled) return;
    this.playTone(520, 0.12, 'sine', 0.06, 0, 720);
    this.playTone(680, 0.14, 'sine', 0.05, 0.07, 880);
  }

  playHarvest(enabled: boolean) {
    if (!enabled) return;
    this.playTone(523.25, 0.11, 'triangle', 0.08, 0);
    this.playTone(659.25, 0.11, 'triangle', 0.08, 0.07);
    this.playTone(783.99, 0.18, 'sine', 0.09, 0.14);
  }

  playCoin(enabled: boolean) {
    if (!enabled) return;
    this.playTone(987.77, 0.09, 'sine', 0.07, 0);
    this.playTone(1318.51, 0.22, 'sine', 0.08, 0.07);
  }

  playAnimal(kind: 'coop' | 'barn', enabled: boolean) {
    if (!enabled) return;
    if (kind === 'coop') {
      this.playTone(540, 0.07, 'triangle', 0.06, 0, 660);
      this.playTone(580, 0.07, 'triangle', 0.06, 0.09, 710);
    } else {
      this.playTone(165, 0.24, 'sawtooth', 0.035, 0, 145);
    }
  }

  playCraft(enabled: boolean) {
    if (!enabled) return;
    this.playTone(440, 0.1, 'triangle', 0.07, 0);
    this.playTone(554.37, 0.14, 'sine', 0.07, 0.08);
  }

  playQuest(enabled: boolean) {
    if (!enabled) return;
    this.playTone(523.25, 0.12, 'triangle', 0.08, 0);
    this.playTone(659.25, 0.12, 'triangle', 0.08, 0.09);
    this.playTone(783.99, 0.12, 'triangle', 0.08, 0.18);
    this.playTone(1046.5, 0.3, 'sine', 0.09, 0.27);
  }

  playClick(enabled: boolean) {
    if (!enabled) return;
    this.playTone(440, 0.045, 'sine', 0.04, 0, 480);
  }

  setMusic(enabled: boolean) {
    if (!enabled) {
      if (this.musicInterval !== null) {
        window.clearInterval(this.musicInterval);
        this.musicInterval = null;
      }
      return;
    }

    if (this.musicInterval !== null) return;
    this.ensureCtx();

    // Gentle acoustic kalimba pentatonic melody
    const melody = [
      392.0, 440.0, 523.25, 659.25,
      587.33, 523.25, 440.0, 392.0,
      329.63, 392.0, 440.0, 523.25,
      440.0, 392.0, 329.63, 293.66,
    ];

    const playStep = () => {
      const note = melody[this.stepIndex % melody.length];
      this.stepIndex++;
      this.playTone(note, 0.45, 'sine', 0.024, 0);
      if (this.stepIndex % 4 === 1) {
        this.playTone(note / 2, 0.7, 'triangle', 0.015, 0);
      }
    };

    playStep();
    this.musicInterval = window.setInterval(playStep, 700);
  }
}

export const soundEngine = new CozyAudioEngine();
