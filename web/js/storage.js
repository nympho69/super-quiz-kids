const STORAGE_KEY = 'pavel_artur_quiz_state_v1';

export function createDefaultState() {
  return {
    lang: 'ru',
    soundEnabled: true,
    voiceEnabled: true,
    players: {
      pavel: { stars: 0, bestStreak: 0, roundsPlayed: 0, stickers: [] },
      artur: { stars: 0, bestStreak: 0, roundsPlayed: 0, stickers: [] },
    },
  };
}

function mergeState(raw) {
  const def = createDefaultState();
  if (!raw || typeof raw !== 'object') return def;
  return {
    lang: ['ru', 'uk', 'en'].includes(raw.lang) ? raw.lang : def.lang,
    soundEnabled: raw.soundEnabled !== false,
    voiceEnabled: raw.voiceEnabled !== false,
    players: {
      pavel: {
        stars: Number(raw.players?.pavel?.stars) || 0,
        bestStreak: Number(raw.players?.pavel?.bestStreak) || 0,
        roundsPlayed: Number(raw.players?.pavel?.roundsPlayed) || 0,
        stickers: Array.isArray(raw.players?.pavel?.stickers) ? raw.players.pavel.stickers : [],
      },
      artur: {
        stars: Number(raw.players?.artur?.stars) || 0,
        bestStreak: Number(raw.players?.artur?.bestStreak) || 0,
        roundsPlayed: Number(raw.players?.artur?.roundsPlayed) || 0,
        stickers: Array.isArray(raw.players?.artur?.stickers) ? raw.players.artur.stickers : [],
      },
    },
  };
}

export async function loadAppState() {
  try {
    if (window.pywebview?.api?.load_state) {
      const jsonStr = await window.pywebview.api.load_state();
      if (jsonStr) {
        return mergeState(JSON.parse(jsonStr));
      }
    }
  } catch {
    // fallback to localStorage
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return mergeState(JSON.parse(saved));
    }
  } catch {
    // ignore
  }
  return createDefaultState();
}

export async function saveAppState(state) {
  const payload = JSON.stringify(state);
  try {
    localStorage.setItem(STORAGE_KEY, payload);
  } catch {
    // ignore
  }

  try {
    if (window.pywebview?.api?.save_state) {
      await window.pywebview.api.save_state(payload);
    }
  } catch {
    // ignore
  }
}
