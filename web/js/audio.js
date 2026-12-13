import { LANGUAGES } from './i18n.js';

class SoundManager {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.voiceEnabled = true;
    this.voices = [];
    this.currentAudio = null;
    this.speechSeq = 0;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const loadVoices = () => {
        this.voices = window.speechSynthesis.getVoices() || [];
      };
      loadVoices();
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }

  ensureCtx() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  tone(freq, duration, type = 'sine', startOffset = 0, gainVal = 0.16) {
    if (!this.soundEnabled) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playPop() {
    this.tone(520, 0.08, 'sine', 0, 0.14);
    this.tone(720, 0.07, 'sine', 0.03, 0.1);
  }

  playCorrect() {
    this.tone(523.25, 0.14, 'triangle', 0, 0.18);
    this.tone(659.25, 0.14, 'triangle', 0.09, 0.18);
    this.tone(783.99, 0.18, 'triangle', 0.18, 0.2);
    this.tone(1046.5, 0.28, 'sine', 0.27, 0.2);
  }

  playWrong() {
    this.tone(310, 0.14, 'sine', 0, 0.13);
    this.tone(240, 0.2, 'sine', 0.1, 0.12);
  }

  playCrack() {
    this.tone(420, 0.06, 'triangle', 0, 0.16);
    this.tone(620, 0.09, 'sine', 0.05, 0.14);
  }

  playVictory() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.3, 0.45, 0.58];
    const durs = [0.14, 0.14, 0.14, 0.2, 0.14, 0.4];
    notes.forEach((n, i) => this.tone(n, durs[i], 'triangle', times[i], 0.2));
  }

  stopSpeech() {
    this.speechSeq += 1;
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
      } catch {
        // ignore
      }
      this.currentAudio = null;
    }
    if (typeof window !== 'undefined' && window.AndroidTTS?.stop) {
      try {
        window.AndroidTTS.stop();
      } catch {
        // ignore
      }
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore
      }
    }
  }

  async speak(text, langCode = 'ru') {
    if (!this.voiceEnabled || !text) return;
    this.stopSpeech();
    const mySeq = this.speechSeq;
    const langMeta = LANGUAGES.find((l) => l.code === langCode) || LANGUAGES[0];

    // 1. Android APK native + cached online TTS bridge
    if (typeof window !== 'undefined' && window.AndroidTTS?.speak) {
      try {
        window.AndroidTTS.speak(text, langMeta.speechLang);
        return;
      } catch {
        // fallback below
      }
    }

    // 2. Windows .exe (pywebview) cached RU/UK/EN neural-quality TTS
    if (typeof window !== 'undefined' && window.pywebview?.api?.get_tts_audio) {
      try {
        const dataUri = await window.pywebview.api.get_tts_audio(text, langCode);
        if (mySeq !== this.speechSeq) return;
        if (dataUri) {
          const player = new Audio(dataUri);
          this.currentAudio = player;
          player.play().catch(() => {});
          return;
        }
      } catch {
        // fallback to speechSynthesis below
      }
    }

    // 3. Browser Web Speech API (only if matching voice exists or EN)
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    try {
      const voices = this.voices.length ? this.voices : window.speechSynthesis.getVoices();
      const prefix = langCode.toLowerCase();
      const match =
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().includes(prefix));

      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = langMeta.speechLang;
      utter.rate = 0.94;
      utter.pitch = 1.06;
      if (match) {
        utter.voice = match;
      }
      window.speechSynthesis.speak(utter);
    } catch {
      // Speech synthesis not available
    }
  }
}

export const audio = new SoundManager();
