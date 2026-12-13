import { LANGUAGES, PLAYERS, UI_TEXT, t, pickRandom, getPlayerName } from './i18n.js';
import { STICKERS, getStickerById } from './data/stickers.js';
import { generateRound, generateMemoryDeck } from './game.js';
import { audio } from './audio.js';
import { loadAppState, saveAppState } from './storage.js';

const CATEGORY_CARDS = [
  { id: 'dinosaurs', emoji: '🦖', color: '#22C55E', shadow: '#15803D', bg: '#DCFCE7' },
  { id: 'animals', emoji: '🦁', color: '#F97316', shadow: '#C2410C', bg: '#FFEDD5' },
  { id: 'flags', emoji: '🚩', color: '#0EA5E9', shadow: '#0369A1', bg: '#E0F2FE' },
  { id: 'countries', emoji: '🌍', color: '#EF4444', shadow: '#B91C1C', bg: '#FEE2E2' },
  { id: 'capitals', emoji: '🏰', color: '#8B5CF6', shadow: '#6D28D9', bg: '#EDE9FE' },
  { id: 'food', emoji: '🍕', color: '#EC4899', shadow: '#BE185D', bg: '#FCE7F3' },
  { id: 'space', emoji: '🪐', color: '#6366F1', shadow: '#4338CA', bg: '#E0E7FF' },
  { id: 'vehicles', emoji: '🚒', color: '#F59E0B', shadow: '#B45309', bg: '#FEF3C7' },
  { id: 'ocean', emoji: '🦈', color: '#06B6D4', shadow: '#0E7490', bg: '#CFFAFE' },
  { id: 'arithmetic', emoji: '🧮', color: '#16A34A', shadow: '#166534', bg: '#DCFCE7' },
  { id: 'geometry', emoji: '🔷', color: '#3B82F6', shadow: '#1D4ED8', bg: '#DBEAFE' },
  { id: 'memory', emoji: '🃏', color: '#10B981', shadow: '#047857', bg: '#D1FAE5' },
  { id: 'mix', emoji: '🌈', color: '#EAB308', shadow: '#A16207', bg: '#FEF9C3' },
];

const FLAG_LEVEL_CARDS = [
  { id: 'easy', stars: '⭐', emoji: '🌱', color: '#22C55E', shadow: '#15803D', bg: '#DCFCE7' },
  { id: 'medium', stars: '⭐⭐', emoji: '🚀', color: '#F59E0B', shadow: '#B45309', bg: '#FEF3C7' },
  { id: 'hard', stars: '⭐⭐⭐', emoji: '🔥', color: '#EF4444', shadow: '#B91C1C', bg: '#FEE2E2' },
  { id: 'expert', stars: '👑', emoji: '🧠', color: '#9333EA', shadow: '#6B21A8', bg: '#F3E8FF' },
  { id: 'twins', stars: '⚡', emoji: '🕵️', color: '#EC4899', shadow: '#BE185D', bg: '#FCE7F3' },
  { id: 'all', stars: '🌟', emoji: '🌍', color: '#0EA5E9', shadow: '#0369A1', bg: '#E0F2FE' },
];

const CAPITAL_LEVEL_CARDS = [
  { id: 'easy', stars: '⭐', emoji: '🏰', color: '#22C55E', shadow: '#15803D', bg: '#DCFCE7' },
  { id: 'hard', stars: '👑', emoji: '🗺️', color: '#9333EA', shadow: '#6B21A8', bg: '#F3E8FF' },
  { id: 'all', stars: '🌟', emoji: '🌍', color: '#0EA5E9', shadow: '#0369A1', bg: '#E0F2FE' },
];

const MEMORY_DECK_CARDS = [
  { id: 'dinosaurs', emoji: '🦖', color: '#22C55E', shadow: '#15803D', bg: '#DCFCE7' },
  { id: 'animals', emoji: '🦁', color: '#F97316', shadow: '#C2410C', bg: '#FFEDD5' },
  { id: 'flags', emoji: '🚩', color: '#0EA5E9', shadow: '#0369A1', bg: '#E0F2FE' },
  { id: 'space', emoji: '🪐', color: '#6366F1', shadow: '#4338CA', bg: '#E0E7FF' },
];

class ConfettiEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.running = false;
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  burst(count = 70) {
    const colors = ['#FF6B6B', '#FFD93D', '#6BCB77', '#4D96FF', '#C77DFF', '#FF9F1C'];
    const cx = this.canvas.width / 2;
    const cy = this.canvas.height * 0.38;

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 10;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * 140,
        y: cy + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 7 + Math.random() * 8,
        color: colors[i % colors.length],
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 14,
        life: 1,
        shape: i % 3 === 0 ? 'circle' : 'rect',
      });
    }

    if (!this.running) {
      this.running = true;
      this.loop();
    }
  }

  loop() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.particles = this.particles.filter((p) => p.life > 0.02);

    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.28;
      p.vx *= 0.99;
      p.rot += p.vrot;
      p.life -= 0.013;

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(0, p.life);
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rot * Math.PI) / 180);
      this.ctx.fillStyle = p.color;
      if (p.shape === 'circle') {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        this.ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
      }
      this.ctx.restore();
    }

    if (this.particles.length > 0) {
      requestAnimationFrame(() => this.loop());
    } else {
      this.running = false;
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
  }
}

function renderEggSvg(tapsLeft) {
  const crack1 = tapsLeft <= 2
    ? `<path d="M98 92 L116 112 L106 126 L124 142" stroke="#7C2D12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`
    : '';
  const crack2 = tapsLeft <= 1
    ? `<path d="M148 84 L132 108 L146 124 L128 148" stroke="#7C2D12" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
       <path d="M74 124 L96 132 L112 122" stroke="#7C2D12" stroke-width="4" stroke-linecap="round" fill="none"/>`
    : '';

  return `<svg class="egg-svg" viewBox="0 0 240 260" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="120" cy="236" rx="64" ry="14" fill="#E6D8BC"/>
    <path d="M120 26 C174 26 202 108 198 164 C194 214 162 232 120 232 C78 232 46 214 42 164 C38 108 66 26 120 26 Z" fill="#5EEAD4" stroke="#0F766E" stroke-width="6"/>
    <ellipse cx="92" cy="96" rx="18" ry="26" transform="rotate(-18 92 96)" fill="#99F6E4" opacity="0.7"/>
    <circle cx="152" cy="104" r="16" fill="#FDE047"/>
    <circle cx="84" cy="160" r="20" fill="#FB923C"/>
    <circle cx="150" cy="176" r="14" fill="#F472B6"/>
    <circle cx="118" cy="64" r="10" fill="#FB923C"/>
    <circle cx="122" cy="202" r="11" fill="#FDE047"/>
    ${crack1}
    ${crack2}
  </svg>`;
}

class QuizApp {
  constructor() {
    this.state = null;
    this.screen = 'welcome';
    this.currentPlayerId = null;
    this.currentCategory = null;
    this.currentFlagLevel = 'easy';
    this.currentCapitalLevel = 'easy';
    this.currentMemoryDeck = 'dinosaurs';
    this.memoryCards = [];
    this.memoryFlipped = [];
    this.memoryLocked = false;
    this.memoryMoves = 0;
    this.memoryMatchedPairs = 0;
    this.questions = [];
    this.questionIndex = 0;
    this.roundStars = 0;
    this.streak = 0;
    this.questionSolved = false;
    this.hadMistake = false;
    this.wrongIds = new Set();
    this.feedbackMessage = '';
    this.feedbackType = '';
    this.eggTapsLeft = 3;
    this.hatchedSticker = null;
    this.allCollectedBonus = false;
    this.albumToast = '';

    this.root = document.getElementById('app');
    this.confetti = new ConfettiEngine(document.getElementById('confetti-canvas'));
  }

  async init() {
    this.state = await loadAppState();
    audio.soundEnabled = this.state.soundEnabled;
    audio.voiceEnabled = this.state.voiceEnabled;
    this.render();
  }

  get lang() {
    return this.state?.lang || 'ru';
  }

  get currentPlayer() {
    return PLAYERS.find((p) => p.id === this.currentPlayerId) || null;
  }

  get currentProgress() {
    if (!this.currentPlayerId) return null;
    return this.state.players[this.currentPlayerId];
  }

  async persist() {
    await saveAppState(this.state);
  }

  setLanguage(code) {
    if (this.state.lang === code) return;
    audio.playPop();
    audio.stopSpeech();
    this.state.lang = code;
    this.persist();
    this.render();
    if (this.screen === 'quiz' && !this.questionSolved) {
      this.speakCurrentQuestion();
    }
  }

  toggleSound() {
    this.state.soundEnabled = !this.state.soundEnabled;
    audio.soundEnabled = this.state.soundEnabled;
    if (this.state.soundEnabled) audio.playPop();
    this.persist();
    this.render();
  }

  toggleVoice() {
    this.state.voiceEnabled = !this.state.voiceEnabled;
    audio.voiceEnabled = this.state.voiceEnabled;
    if (!this.state.voiceEnabled) {
      audio.stopSpeech();
    } else {
      audio.playPop();
    }
    this.persist();
    this.render();
  }

  selectPlayer(playerId) {
    audio.playPop();
    this.currentPlayerId = playerId;
    this.screen = 'menu';
    this.render();
  }

  goWelcome() {
    audio.playPop();
    audio.stopSpeech();
    this.screen = 'welcome';
    this.render();
  }

  goMenu() {
    audio.playPop();
    audio.stopSpeech();
    this.screen = 'menu';
    this.render();
  }

  goAlbum() {
    audio.playPop();
    audio.stopSpeech();
    this.albumToast = '';
    this.screen = 'album';
    this.render();
  }

  openFlagLevels() {
    audio.playPop();
    audio.stopSpeech();
    this.screen = 'flag-levels';
    this.render();
  }

  openCapitalLevels() {
    audio.playPop();
    audio.stopSpeech();
    this.screen = 'capital-levels';
    this.render();
  }

  openMemoryDecks() {
    audio.playPop();
    audio.stopSpeech();
    this.screen = 'memory-decks';
    this.render();
  }

  startMemory(deckId) {
    audio.playPop();
    audio.stopSpeech();
    this.currentCategory = 'memory';
    this.currentMemoryDeck = deckId;
    this.memoryCards = generateMemoryDeck(deckId);
    this.memoryFlipped = [];
    this.memoryLocked = false;
    this.memoryMoves = 0;
    this.memoryMatchedPairs = 0;
    this.screen = 'memory';
    this.render();
  }

  flipMemoryCard(uid) {
    if (this.memoryLocked) return;
    const card = this.memoryCards.find((c) => c.uid === uid);
    if (!card || card.flipped || card.matched) return;

    audio.playPop();
    card.flipped = true;
    this.memoryFlipped.push(card);
    this.render();

    if (this.memoryFlipped.length === 2) {
      this.memoryMoves += 1;
      const [a, b] = this.memoryFlipped;
      if (a.pairId === b.pairId) {
        a.matched = true;
        b.matched = true;
        this.memoryMatchedPairs += 1;
        this.memoryFlipped = [];
        audio.playCorrect();
        this.confetti.burst(40);
        audio.speak(a.name[this.lang], this.lang);
        this.render();

        if (this.memoryMatchedPairs === 6) {
          this.roundStars = 10;
          this.currentProgress.stars += 10;
          this.persist();
          setTimeout(() => this.openVictoryScreen(), 750);
        }
      } else {
        this.memoryLocked = true;
        setTimeout(() => {
          a.flipped = false;
          b.flipped = false;
          this.memoryFlipped = [];
          this.memoryLocked = false;
          this.render();
        }, 760);
      }
    }
  }

  startCategory(categoryId, subOption = null) {
    if (categoryId === 'flags' && !subOption) {
      this.openFlagLevels();
      return;
    }
    if (categoryId === 'capitals' && !subOption) {
      this.openCapitalLevels();
      return;
    }
    if (categoryId === 'memory') {
      if (!subOption) {
        this.openMemoryDecks();
      } else {
        this.startMemory(subOption);
      }
      return;
    }
    audio.playPop();
    this.currentCategory = categoryId;
    if (categoryId === 'flags' && subOption) {
      this.currentFlagLevel = subOption;
    }
    if (categoryId === 'capitals' && subOption) {
      this.currentCapitalLevel = subOption;
    }
    this.questions = generateRound(categoryId, {
      flagLevel: this.currentFlagLevel,
      capitalLevel: this.currentCapitalLevel,
    });
    this.questionIndex = 0;
    this.roundStars = 0;
    this.streak = 0;
    this.resetQuestionState();
    this.screen = 'quiz';
    this.render();
    setTimeout(() => this.speakCurrentQuestion(), 220);
  }

  resetQuestionState() {
    this.questionSolved = false;
    this.hadMistake = false;
    this.wrongIds = new Set();
    this.feedbackMessage = '';
    this.feedbackType = '';
  }

  speakCurrentQuestion() {
    const q = this.questions[this.questionIndex];
    if (q) {
      audio.speak(q.getPrompt(this.lang), this.lang);
    }
  }

  handleAnswer(optionId, cardEl) {
    if (this.questionSolved) return;
    const q = this.questions[this.questionIndex];
    const playerName = getPlayerName(this.currentPlayerId, this.lang);

    if (optionId === q.correctId) {
      this.questionSolved = true;
      audio.playCorrect();
      this.confetti.burst(55);

      const earned = this.hadMistake ? 1 : 2;
      this.roundStars += earned;
      this.streak = this.hadMistake ? 1 : this.streak + 1;

      const prog = this.currentProgress;
      prog.stars += earned;
      if (this.streak > prog.bestStreak) {
        prog.bestStreak = this.streak;
      }
      this.persist();

      const praiseTemplate = pickRandom(UI_TEXT[this.lang].praise);
      const praise = praiseTemplate.replace('{name}', playerName);
      this.feedbackType = 'success';
      this.feedbackMessage = `${praise} ${q.getFact(this.lang)}`;
      this.render();
      audio.speak(`${praise} ${q.getCorrectName(this.lang)}! ${q.getFact(this.lang)}`, this.lang);
    } else {
      this.hadMistake = true;
      this.wrongIds.add(optionId);
      audio.playWrong();
      if (cardEl) {
        cardEl.classList.remove('shake');
        void cardEl.offsetWidth;
        cardEl.classList.add('shake');
      }
      const tryTemplate = pickRandom(UI_TEXT[this.lang].tryAgain);
      const msg = tryTemplate.replace('{name}', playerName);
      this.feedbackType = 'retry';
      this.feedbackMessage = msg;
      const banner = document.getElementById('feedback-banner');
      if (banner) {
        banner.className = 'feedback-banner retry';
        banner.innerHTML = `<span class="feedback-emoji">💡</span><span>${msg}</span>`;
      }
      if (cardEl) {
        cardEl.classList.add('tried');
      }
      audio.speak(msg, this.lang);
    }
  }

  nextQuestion() {
    audio.playPop();
    audio.stopSpeech();
    if (this.questionIndex + 1 < this.questions.length) {
      this.questionIndex += 1;
      this.resetQuestionState();
      this.render();
      setTimeout(() => this.speakCurrentQuestion(), 220);
    } else {
      this.openVictoryScreen();
    }
  }

  openVictoryScreen() {
    this.currentProgress.roundsPlayed += 1;
    this.persist();
    this.eggTapsLeft = 3;
    this.hatchedSticker = null;
    this.allCollectedBonus = false;
    this.screen = 'victory';
    this.render();
    audio.playVictory();
    this.confetti.burst(110);

    const playerName = getPlayerName(this.currentPlayerId, this.lang);
    audio.speak(t(this.lang, 'victoryTitle', { name: playerName }), this.lang);
  }

  tapEgg() {
    if (this.hatchedSticker || this.allCollectedBonus) return;
    this.eggTapsLeft -= 1;

    if (this.eggTapsLeft > 0) {
      audio.playCrack();
      this.render();
      const eggBtn = document.getElementById('egg-btn');
      if (eggBtn) {
        eggBtn.classList.add('wobble');
      }
      return;
    }

    // Hatch!
    audio.playVictory();
    this.confetti.burst(140);
    const owned = new Set(this.currentProgress.stickers);
    const locked = STICKERS.filter((s) => !owned.has(s.id));
    const playerName = getPlayerName(this.currentPlayerId, this.lang);

    if (locked.length > 0) {
      const won = pickRandom(locked);
      this.hatchedSticker = won;
      this.currentProgress.stickers.push(won.id);
      this.persist();
      this.render();
      audio.speak(`${t(this.lang, 'eggHatched', { name: playerName })} ${won.name[this.lang]}! ${won.fact[this.lang]}`, this.lang);
    } else {
      this.allCollectedBonus = true;
      this.currentProgress.stars += 5;
      this.persist();
      this.render();
      audio.speak(t(this.lang, 'eggAllCollected', { name: playerName }), this.lang);
    }
  }

  tapSticker(stickerId) {
    const sticker = getStickerById(stickerId);
    if (!sticker) return;
    audio.playPop();
    this.albumToast = `${sticker.name[this.lang]} — ${sticker.fact[this.lang]}`;
    this.render();
    audio.speak(`${sticker.name[this.lang]}! ${sticker.fact[this.lang]}`, this.lang);
  }

  renderTopBar() {
    const showBack = this.screen !== 'welcome';
    const player = this.currentPlayer;
    const prog = this.currentProgress;

    const langButtons = LANGUAGES.map(
      (l) => `<button class="lang-btn ${this.lang === l.code ? 'active' : ''}" data-lang="${l.code}" title="${l.name}">${l.label}</button>`
    ).join('');

    return `
      <header class="topbar">
        <div class="topbar-left">
          ${showBack ? `<button class="pill-btn back-btn" id="btn-back">⬅ ${this.screen === 'menu' ? t(this.lang, 'switchPlayer') : t(this.lang, 'homeBtn')}</button>` : ''}
          ${player && this.screen !== 'welcome' ? `
            <div class="player-pill" style="--accent:${player.color}; --accent-bg:${player.bg}">
              <img src="${player.avatar}" alt="${player.name[this.lang]}" />
              <span class="player-pill-name">${player.name[this.lang]}</span>
              <span class="star-badge">⭐ ${prog.stars}</span>
            </div>
          ` : ''}
        </div>
        <div class="topbar-right">
          <div class="lang-switch">${langButtons}</div>
          <button class="icon-toggle ${this.state.voiceEnabled ? 'on' : 'off'}" id="btn-voice" title="${t(this.lang, this.state.voiceEnabled ? 'voiceOn' : 'voiceOff')}">
            ${this.state.voiceEnabled ? '🗣️' : '🔇'}
          </button>
          <button class="icon-toggle ${this.state.soundEnabled ? 'on' : 'off'}" id="btn-sound" title="${t(this.lang, this.state.soundEnabled ? 'soundOn' : 'soundOff')}">
            ${this.state.soundEnabled ? '🔊' : '🔕'}
          </button>
        </div>
      </header>
    `;
  }

  renderWelcome() {
    const playerCards = PLAYERS.map((p) => {
      const prog = this.state.players[p.id];
      return `
        <button class="player-card" data-player="${p.id}" style="--card-color:${p.color}; --card-shadow:${p.shadow}; --card-bg:${p.bg}">
          <div class="player-avatar-wrap">
            <img src="${p.avatar}" alt="${p.name[this.lang]}" />
          </div>
          <div class="player-card-name">${p.name[this.lang]}</div>
          <div class="player-card-stats">
            <span>⭐ ${prog.stars}</span>
            <span>🥚 ${prog.stickers.length}/${STICKERS.length}</span>
          </div>
        </button>
      `;
    }).join('');

    return `
      <main class="screen welcome-screen">
        <div class="hero-header">
          <h1 class="game-title">🌟 ${t(this.lang, 'appTitle')} 🌟</h1>
          <p class="game-subtitle">${t(this.lang, 'appSubtitle')}</p>
        </div>
        <div class="players-grid">${playerCards}</div>
      </main>
    `;
  }

  renderMenu() {
    const prog = this.currentProgress;
    const cards = CATEGORY_CARDS.map((c) => `
      <button class="category-card" data-category="${c.id}" style="--cat-color:${c.color}; --cat-shadow:${c.shadow}; --cat-bg:${c.bg}">
        <span class="cat-emoji">${c.emoji}</span>
        <span class="cat-title">${t(this.lang, `categories.${c.id}.title`)}</span>
        <span class="cat-desc">${t(this.lang, `categories.${c.id}.desc`)}</span>
      </button>
    `).join('');

    return `
      <main class="screen menu-screen">
        <div class="menu-header">
          <h2>${t(this.lang, 'chooseCategory')}</h2>
          <button class="album-cta-btn" id="btn-album">
            <span>📖 ${t(this.lang, 'albumBtn')}</span>
            <span class="album-count">${prog.stickers.length} / ${STICKERS.length}</span>
          </button>
        </div>
        <div class="categories-grid">${cards}</div>
      </main>
    `;
  }

  renderFlagLevels() {
    const cards = FLAG_LEVEL_CARDS.map((lvl) => `
      <button class="level-card" data-flag-level="${lvl.id}" style="--cat-color:${lvl.color}; --cat-shadow:${lvl.shadow}; --cat-bg:${lvl.bg}">
        <div class="level-top">
          <span class="cat-emoji">${lvl.emoji}</span>
          <span class="level-stars">${lvl.stars}</span>
        </div>
        <span class="cat-title">${t(this.lang, `flagLevels.${lvl.id}.title`)}</span>
        <span class="cat-desc">${t(this.lang, `flagLevels.${lvl.id}.desc`)}</span>
      </button>
    `).join('');

    return `
      <main class="screen menu-screen">
        <div class="menu-header">
          <h2>🚩 ${t(this.lang, 'chooseFlagLevel')}</h2>
        </div>
        <div class="flag-levels-grid">${cards}</div>
      </main>
    `;
  }

  renderCapitalLevels() {
    const cards = CAPITAL_LEVEL_CARDS.map((lvl) => `
      <button class="level-card" data-capital-level="${lvl.id}" style="--cat-color:${lvl.color}; --cat-shadow:${lvl.shadow}; --cat-bg:${lvl.bg}">
        <div class="level-top">
          <span class="cat-emoji">${lvl.emoji}</span>
          <span class="level-stars">${lvl.stars}</span>
        </div>
        <span class="cat-title">${t(this.lang, `capitalLevels.${lvl.id}.title`)}</span>
        <span class="cat-desc">${t(this.lang, `capitalLevels.${lvl.id}.desc`)}</span>
      </button>
    `).join('');

    return `
      <main class="screen menu-screen">
        <div class="menu-header">
          <h2>🏰 ${t(this.lang, 'chooseCapitalLevel')}</h2>
        </div>
        <div class="flag-levels-grid">${cards}</div>
      </main>
    `;
  }

  renderMemoryDecks() {
    const cards = MEMORY_DECK_CARDS.map((d) => `
      <button class="level-card" data-memory-deck="${d.id}" style="--cat-color:${d.color}; --cat-shadow:${d.shadow}; --cat-bg:${d.bg}">
        <span class="cat-emoji">${d.emoji}</span>
        <span class="cat-title">${t(this.lang, `memoryDecks.${d.id}.title`)}</span>
        <span class="cat-desc">${t(this.lang, `memoryDecks.${d.id}.desc`)}</span>
      </button>
    `).join('');

    return `
      <main class="screen menu-screen">
        <div class="menu-header">
          <h2>🃏 ${t(this.lang, 'chooseMemoryDeck')}</h2>
        </div>
        <div class="flag-levels-grid">${cards}</div>
      </main>
    `;
  }

  renderMemoryCardFace(card) {
    if (card.kind === 'image') {
      return `<img class="mem-img" src="${card.image}" alt="${card.name[this.lang]}" />`;
    }
    if (card.kind === 'flag') {
      return `<div class="mem-flag">${card.svg}</div>`;
    }
    return `<div class="mem-symbol" style="background:${card.bg || '#FFFBF2'}">${card.symbol}</div>`;
  }

  renderMemory() {
    const cardsHtml = this.memoryCards.map((c) => {
      const open = c.flipped || c.matched;
      return `
        <button class="mem-card ${open ? 'open' : ''} ${c.matched ? 'matched' : ''}" data-mem-uid="${c.uid}" ${open ? 'disabled' : ''}>
          ${open ? this.renderMemoryCardFace(c) : '<span class="mem-back">⭐</span>'}
        </button>
      `;
    }).join('');

    return `
      <main class="screen memory-screen">
        <div class="memory-stats-row">
          <span class="streak-pill">🃏 ${t(this.lang, 'memoryPairs', { found: this.memoryMatchedPairs, total: 6 })}</span>
          <span class="streak-pill">👆 ${t(this.lang, 'memoryMoves', { n: this.memoryMoves })}</span>
        </div>
        <div class="memory-grid">${cardsHtml}</div>
      </main>
    `;
  }

  renderOptionInner(opt, isSolvedCorrect = false) {
    if (opt.kind === 'image') {
      return `
        <div class="opt-media">
          <img src="${opt.image}" alt="${opt.getLabel(this.lang)}" />
        </div>
        <div class="opt-label">${opt.getLabel(this.lang)}</div>
      `;
    }
    if (opt.kind === 'flag') {
      return `
        <div class="opt-flag-wrap">${opt.svg}</div>
        ${isSolvedCorrect ? `<div class="opt-label opt-flag-reveal">${opt.getLabel(this.lang)}</div>` : ''}
      `;
    }
    if (opt.kind === 'food') {
      return `
        <div class="opt-food-media" style="background:${opt.bg || '#FFFBF2'}">
          <span class="opt-symbol-lg">${opt.symbol}</span>
        </div>
        <div class="opt-label opt-label-lg">${opt.getLabel(this.lang)}</div>
      `;
    }
    if (opt.kind === 'shape') {
      return `
        <div class="opt-shape-wrap">${opt.svg}</div>
        ${isSolvedCorrect ? `<div class="opt-label opt-flag-reveal">${opt.getLabel(this.lang)}</div>` : ''}
      `;
    }
    if (opt.kind === 'number') {
      const dots = Array.from({ length: opt.value }, () => `<span class="opt-dot" style="background:${opt.color}"></span>`).join('');
      return `
        <div class="opt-number" style="color:${opt.color}">${opt.value}</div>
        <div class="opt-dots">${dots}</div>
      `;
    }
    if (opt.kind === 'country') {
      return `
        <div class="opt-flag-wrap">${opt.svg}</div>
        ${isSolvedCorrect ? `<div class="opt-label opt-flag-reveal">${opt.getLabel(this.lang)}</div>` : ''}
      `;
    }
    // capital
    return `
      <div class="opt-capital-media">
        <span class="opt-symbol-lg">${opt.symbol}</span>
      </div>
      <div class="opt-label opt-label-lg">${opt.getLabel(this.lang)}</div>
    `;
  }

  renderMathVisual(visual) {
    if (!visual) return '';
    const renderDino = (gone = false) => `
      <div class="math-dino ${gone ? 'gone' : ''}">
        <img src="${visual.dinoImage}" alt="dino" />
        ${gone ? '<span class="math-gone-x">✕</span>' : ''}
      </div>
    `;

    if (visual.mode === 'count') {
      const dinos = Array.from({ length: visual.a }, () => renderDino(false)).join('');
      return `<div class="math-stage"><div class="math-group">${dinos}</div></div>`;
    }
    if (visual.mode === 'add') {
      const left = Array.from({ length: visual.a }, () => renderDino(false)).join('');
      const right = Array.from({ length: visual.b }, () => renderDino(false)).join('');
      return `
        <div class="math-stage">
          <div class="math-group">${left}</div>
          <div class="math-op">+</div>
          <div class="math-group">${right}</div>
          <div class="math-op">= ?</div>
        </div>
      `;
    }
    // sub
    const keep = visual.a - visual.b;
    const dinos = [
      ...Array.from({ length: keep }, () => renderDino(false)),
      ...Array.from({ length: visual.b }, () => renderDino(true)),
    ].join('');
    return `
      <div class="math-stage">
        <div class="math-group">${dinos}</div>
        <div class="math-eq-pill">${visual.a} − ${visual.b} = ?</div>
      </div>
    `;
  }

  renderQuiz() {
    const q = this.questions[this.questionIndex];
    const progressPct = ((this.questionIndex + (this.questionSolved ? 1 : 0)) / this.questions.length) * 100;
    const isLast = this.questionIndex + 1 === this.questions.length;

    const optionsHtml = q.options.map((opt) => {
      let stateClass = '';
      if (this.questionSolved && opt.id === q.correctId) stateClass = 'correct';
      else if (this.questionSolved && opt.id !== q.correctId) stateClass = 'dimmed';
      else if (this.wrongIds.has(opt.id)) stateClass = 'tried';

      const isSolvedCorrect = this.questionSolved && opt.id === q.correctId;
      return `
        <button class="option-card ${stateClass}" data-option="${opt.id}" ${this.questionSolved ? 'disabled' : ''}>
          ${this.renderOptionInner(opt, isSolvedCorrect)}
        </button>
      `;
    }).join('');

    return `
      <main class="screen quiz-screen">
        <div class="quiz-progress-row">
          <span class="quiz-step-label">${t(this.lang, 'questionOf', { current: this.questionIndex + 1, total: this.questions.length })}</span>
          <div class="progress-track">
            <div class="progress-fill" style="width:${progressPct}%"></div>
          </div>
          ${this.streak >= 2 ? `<span class="streak-pill">🔥 ${t(this.lang, 'streakLabel', { n: this.streak })}</span>` : `<span class="streak-pill">⭐ +${this.roundStars}</span>`}
        </div>

        <div class="question-box">
          ${q.flagHintSvg ? `<div class="question-flag-hint">${q.flagHintSvg}</div>` : ''}
          <div class="question-text">${q.getPrompt(this.lang)}</div>
          <button class="speak-btn" id="btn-speak" title="${t(this.lang, 'repeatVoice')}">🔊</button>
        </div>

        ${this.renderMathVisual(q.mathVisual)}

        <div class="options-grid">${optionsHtml}</div>

        <div class="quiz-footer">
          <div id="feedback-banner" class="feedback-banner ${this.feedbackType || 'hidden'}">
            ${this.feedbackMessage ? `<span class="feedback-emoji">${this.feedbackType === 'success' ? '🎉' : '💡'}</span><span>${this.feedbackMessage}</span>` : ''}
          </div>
          ${this.questionSolved ? `
            <button class="next-btn" id="btn-next">
              ${isLast ? `🎁 ${t(this.lang, 'finishBtn')}` : `${t(this.lang, 'nextBtn')} ➡`}
            </button>
          ` : ''}
        </div>
      </main>
    `;
  }

  renderVictory() {
    const playerName = getPlayerName(this.currentPlayerId, this.lang);

    let prizeHtml = '';
    if (this.hatchedSticker) {
      prizeHtml = `
        <div class="hatched-card pop-in">
          <div class="hatched-badge">✨ ${t(this.lang, 'eggHatched', { name: playerName })} ✨</div>
          <img class="hatched-img" src="${this.hatchedSticker.image}" alt="${this.hatchedSticker.name[this.lang]}" />
          <div class="hatched-name">${this.hatchedSticker.name[this.lang]}</div>
          <p class="hatched-fact">${this.hatchedSticker.fact[this.lang]}</p>
          <div class="victory-actions">
            <button class="next-btn" id="btn-play-again">🔄 ${t(this.lang, 'playAgain')}</button>
            <button class="album-cta-btn" id="btn-open-album">📖 ${t(this.lang, 'albumBtn')}</button>
          </div>
        </div>
      `;
    } else if (this.allCollectedBonus) {
      prizeHtml = `
        <div class="hatched-card pop-in">
          <div class="trophy-emoji">🏆</div>
          <div class="hatched-name">${t(this.lang, 'eggBonusTitle')}</div>
          <p class="hatched-fact">${t(this.lang, 'eggAllCollected', { name: playerName })}</p>
          <div class="victory-actions">
            <button class="next-btn" id="btn-play-again">🔄 ${t(this.lang, 'playAgain')}</button>
            <button class="album-cta-btn" id="btn-open-album">📖 ${t(this.lang, 'albumBtn')}</button>
          </div>
        </div>
      `;
    } else {
      prizeHtml = `
        <div class="egg-stage">
          <button class="egg-btn" id="egg-btn" aria-label="Tap egg">
            ${renderEggSvg(this.eggTapsLeft)}
          </button>
          <div class="egg-prompt">${t(this.lang, 'eggTapPrompt', { left: this.eggTapsLeft })}</div>
        </div>
      `;
    }

    return `
      <main class="screen victory-screen">
        <h2 class="victory-title">🎉 ${t(this.lang, 'victoryTitle', { name: playerName })}</h2>
        <div class="victory-stars">⭐ ${t(this.lang, 'victoryStars', { stars: this.roundStars })}</div>
        ${prizeHtml}
      </main>
    `;
  }

  renderAlbum() {
    const owned = new Set(this.currentProgress.stickers);
    const itemsHtml = STICKERS.map((s) => {
      const unlocked = owned.has(s.id);
      if (unlocked) {
        return `
          <button class="sticker-card unlocked" data-sticker="${s.id}">
            <img src="${s.image}" alt="${s.name[this.lang]}" />
            <span>${s.name[this.lang]}</span>
          </button>
        `;
      }
      return `
        <div class="sticker-card locked">
          <div class="sticker-mystery">🥚</div>
          <span>${t(this.lang, 'lockedSticker')}</span>
        </div>
      `;
    }).join('');

    return `
      <main class="screen album-screen">
        <div class="album-header">
          <h2>📖 ${t(this.lang, 'albumTitle')} — ${getPlayerName(this.currentPlayerId, this.lang)} (${owned.size}/${STICKERS.length})</h2>
          <p class="album-sub">${owned.size === 0 ? t(this.lang, 'albumEmpty') : t(this.lang, 'albumHint')}</p>
        </div>
        ${this.albumToast ? `<div class="album-toast">🔊 ${this.albumToast}</div>` : ''}
        <div class="stickers-grid">${itemsHtml}</div>
      </main>
    `;
  }

  render() {
    let body = '';
    if (this.screen === 'welcome') body = this.renderWelcome();
    else if (this.screen === 'menu') body = this.renderMenu();
    else if (this.screen === 'flag-levels') body = this.renderFlagLevels();
    else if (this.screen === 'capital-levels') body = this.renderCapitalLevels();
    else if (this.screen === 'memory-decks') body = this.renderMemoryDecks();
    else if (this.screen === 'memory') body = this.renderMemory();
    else if (this.screen === 'quiz') body = this.renderQuiz();
    else if (this.screen === 'victory') body = this.renderVictory();
    else if (this.screen === 'album') body = this.renderAlbum();

    this.root.innerHTML = `${this.renderTopBar()}${body}`;
    this.bindEvents();
  }

  bindEvents() {
    this.root.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.setLanguage(btn.dataset.lang));
    });

    const soundBtn = document.getElementById('btn-sound');
    if (soundBtn) soundBtn.addEventListener('click', () => this.toggleSound());

    const voiceBtn = document.getElementById('btn-voice');
    if (voiceBtn) voiceBtn.addEventListener('click', () => this.toggleVoice());

    const backBtn = document.getElementById('btn-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if (this.screen === 'menu') this.goWelcome();
        else if (this.screen === 'quiz' && this.currentCategory === 'flags') this.openFlagLevels();
        else if (this.screen === 'quiz' && this.currentCategory === 'capitals') this.openCapitalLevels();
        else if (this.screen === 'memory') this.openMemoryDecks();
        else this.goMenu();
      });
    }

    this.root.querySelectorAll('.player-card').forEach((btn) => {
      btn.addEventListener('click', () => this.selectPlayer(btn.dataset.player));
    });

    this.root.querySelectorAll('.category-card').forEach((btn) => {
      btn.addEventListener('click', () => this.startCategory(btn.dataset.category));
    });

    this.root.querySelectorAll('.level-card[data-flag-level]').forEach((btn) => {
      btn.addEventListener('click', () => this.startCategory('flags', btn.dataset.flagLevel));
    });

    this.root.querySelectorAll('.level-card[data-capital-level]').forEach((btn) => {
      btn.addEventListener('click', () => this.startCategory('capitals', btn.dataset.capitalLevel));
    });

    this.root.querySelectorAll('.level-card[data-memory-deck]').forEach((btn) => {
      btn.addEventListener('click', () => this.startMemory(btn.dataset.memoryDeck));
    });

    this.root.querySelectorAll('.mem-card').forEach((btn) => {
      btn.addEventListener('click', () => this.flipMemoryCard(btn.dataset.memUid));
    });

    const albumBtn = document.getElementById('btn-album');
    if (albumBtn) albumBtn.addEventListener('click', () => this.goAlbum());

    const openAlbumBtn = document.getElementById('btn-open-album');
    if (openAlbumBtn) openAlbumBtn.addEventListener('click', () => this.goAlbum());

    const speakBtn = document.getElementById('btn-speak');
    if (speakBtn) speakBtn.addEventListener('click', () => this.speakCurrentQuestion());

    this.root.querySelectorAll('.option-card').forEach((btn) => {
      btn.addEventListener('click', () => this.handleAnswer(btn.dataset.option, btn));
    });

    const nextBtn = document.getElementById('btn-next');
    if (nextBtn) nextBtn.addEventListener('click', () => this.nextQuestion());

    const eggBtn = document.getElementById('egg-btn');
    if (eggBtn) eggBtn.addEventListener('click', () => this.tapEgg());

    const playAgainBtn = document.getElementById('btn-play-again');
    if (playAgainBtn) {
      playAgainBtn.addEventListener('click', () => {
        if (this.currentCategory === 'flags') this.startCategory('flags', this.currentFlagLevel);
        else if (this.currentCategory === 'capitals') this.startCategory('capitals', this.currentCapitalLevel);
        else if (this.currentCategory === 'memory') this.startMemory(this.currentMemoryDeck);
        else this.startCategory(this.currentCategory);
      });
    }

    this.root.querySelectorAll('.sticker-card.unlocked').forEach((btn) => {
      btn.addEventListener('click', () => this.tapSticker(btn.dataset.sticker));
    });
  }
}

const app = new QuizApp();
// Wait briefly for pywebview bridge if present
if (window.pywebview) {
  app.init();
} else {
  window.addEventListener('pywebviewready', () => app.init(), { once: true });
  setTimeout(() => {
    if (!app.state) app.init();
  }, 150);
}
