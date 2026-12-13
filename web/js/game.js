import { FLAGS, getFlagById, getFlagsByLevel } from './data/flags.js';
import { COUNTRIES, getCapitalsByLevel } from './data/countries.js';
import { ANIMALS } from './data/animals.js';
import { DINOSAURS } from './data/dinosaurs.js';
import { FOODS } from './data/food.js';
import { SPACE } from './data/space.js';
import { VEHICLES } from './data/vehicles.js';
import { OCEAN } from './data/ocean.js';
import { SHAPES } from './data/geometry.js';
import { generateArithmeticRound } from './data/arithmetic.js';
import { t } from './i18n.js';

export const ROUND_LENGTH = 8;

const TWIN_FLAG_GROUPS = [
  ['norway', 'iceland', 'sweden', 'finland'],
  ['italy', 'ireland', 'mexico', 'france'],
  ['australia', 'new_zealand', 'uk', 'usa'],
  ['russia', 'netherlands', 'france', 'croatia'],
  ['poland', 'austria', 'switzerland', 'georgia'],
  ['czechia', 'philippines', 'cuba', 'south_africa'],
  ['germany', 'belgium', 'spain', 'portugal'],
  ['argentina', 'uruguay', 'greece', 'israel'],
  ['china', 'vietnam', 'turkey', 'morocco'],
  ['japan', 'south_korea', 'ukraine', 'estonia'],
];

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickDistractors(pool, correctId, count = 3) {
  return shuffle(pool.filter((item) => item.id !== correctId)).slice(0, count);
}

function buildDinosaurQuestion(item) {
  const options = shuffle([item, ...pickDistractors(DINOSAURS, item.id, 3)]);
  return {
    type: 'dinosaurs',
    correctId: item.id,
    getPrompt: (lang) => item.question[lang],
    getFact: (lang) => item.fact[lang],
    getCorrectName: (lang) => item.name[lang],
    options: options.map((opt) => ({
      id: opt.id,
      kind: 'image',
      image: opt.image,
      getLabel: (lang) => opt.name[lang],
    })),
  };
}

function buildAnimalQuestion(item) {
  const options = shuffle([item, ...pickDistractors(ANIMALS, item.id, 3)]);
  return {
    type: 'animals',
    correctId: item.id,
    getPrompt: (lang) => item.question[lang],
    getFact: (lang) => item.fact[lang],
    getCorrectName: (lang) => item.name[lang],
    options: options.map((opt) => ({
      id: opt.id,
      kind: 'image',
      image: opt.image,
      getLabel: (lang) => opt.name[lang],
    })),
  };
}

function buildFlagQuestion(item, pool = FLAGS) {
  const options = shuffle([item, ...pickDistractors(pool, item.id, 3)]);
  return {
    type: 'flags',
    correctId: item.id,
    getPrompt: (lang) => t(lang, 'flagQuestion', { name: item.name[lang] }),
    getFact: (lang) => item.fact[lang],
    getCorrectName: (lang) => item.name[lang],
    options: options.map((opt) => ({
      id: opt.id,
      kind: 'flag',
      svg: opt.svg,
      getLabel: (lang) => opt.name[lang],
    })),
  };
}

function buildTwinFlagRound() {
  return shuffle(TWIN_FLAG_GROUPS)
    .slice(0, ROUND_LENGTH)
    .map((groupIds) => {
      const groupFlags = groupIds.map(getFlagById).filter(Boolean);
      const target = groupFlags[Math.floor(Math.random() * groupFlags.length)];
      return buildFlagQuestion(target, groupFlags);
    });
}

function buildCountryQuestion(item) {
  const options = shuffle([item, ...pickDistractors(COUNTRIES, item.id, 3)]);
  return {
    type: 'countries',
    correctId: item.id,
    getPrompt: (lang) => item.countryQuestion[lang],
    getFact: (lang) => item.countryFact[lang],
    getCorrectName: (lang) => item.country[lang],
    options: options.map((opt) => ({
      id: opt.id,
      kind: 'country',
      svg: getFlagById(opt.flagId)?.svg || '',
      symbol: opt.symbol,
      getLabel: (lang) => opt.country[lang],
    })),
  };
}

function buildCapitalQuestion(item, pool = COUNTRIES) {
  const options = shuffle([item, ...pickDistractors(pool, item.id, 3)]);
  return {
    type: 'capitals',
    correctId: item.id,
    flagHintSvg: getFlagById(item.flagId)?.svg || '',
    getPrompt: (lang) => t(lang, 'capitalOfCountry', { country: item.country[lang] }),
    getFact: (lang) => item.capitalFact[lang],
    getCorrectName: (lang) => item.capital[lang],
    options: options.map((opt) => ({
      id: opt.id,
      kind: 'capital',
      symbol: opt.symbol,
      svg: getFlagById(opt.flagId)?.svg || '',
      getLabel: (lang) => opt.capital[lang],
    })),
  };
}

function buildSymbolQuestion(type, item, pool) {
  const options = shuffle([item, ...pickDistractors(pool, item.id, 3)]);
  return {
    type,
    correctId: item.id,
    getPrompt: (lang) => item.question[lang],
    getFact: (lang) => item.fact[lang],
    getCorrectName: (lang) => item.name[lang],
    options: options.map((opt) => ({
      id: opt.id,
      kind: 'food',
      symbol: opt.symbol,
      bg: opt.bg,
      getLabel: (lang) => opt.name[lang],
    })),
  };
}

function buildShapeQuestion(item) {
  const options = shuffle([item, ...pickDistractors(SHAPES, item.id, 3)]);
  return {
    type: 'geometry',
    correctId: item.id,
    getPrompt: (lang) => item.question[lang],
    getFact: (lang) => item.fact[lang],
    getCorrectName: (lang) => item.name[lang],
    options: options.map((opt) => ({
      id: opt.id,
      kind: 'shape',
      svg: opt.svg,
      getLabel: (lang) => opt.name[lang],
    })),
  };
}

export function generateRound(categoryId, { flagLevel = 'easy', capitalLevel = 'easy' } = {}) {
  if (categoryId === 'dinosaurs') {
    return shuffle(DINOSAURS).slice(0, ROUND_LENGTH).map(buildDinosaurQuestion);
  }
  if (categoryId === 'animals') {
    return shuffle(ANIMALS).slice(0, ROUND_LENGTH).map(buildAnimalQuestion);
  }
  if (categoryId === 'flags') {
    if (flagLevel === 'twins') {
      return buildTwinFlagRound();
    }
    const pool = getFlagsByLevel(flagLevel);
    return shuffle(pool)
      .slice(0, Math.min(ROUND_LENGTH, pool.length))
      .map((item) => buildFlagQuestion(item, pool));
  }
  if (categoryId === 'countries') {
    return shuffle(COUNTRIES).slice(0, ROUND_LENGTH).map(buildCountryQuestion);
  }
  if (categoryId === 'capitals') {
    const pool = getCapitalsByLevel(capitalLevel);
    return shuffle(pool)
      .slice(0, Math.min(ROUND_LENGTH, pool.length))
      .map((item) => buildCapitalQuestion(item, pool));
  }
  if (categoryId === 'food') {
    return shuffle(FOODS).slice(0, ROUND_LENGTH).map((item) => buildSymbolQuestion('food', item, FOODS));
  }
  if (categoryId === 'space') {
    return shuffle(SPACE).slice(0, ROUND_LENGTH).map((item) => buildSymbolQuestion('space', item, SPACE));
  }
  if (categoryId === 'vehicles') {
    return shuffle(VEHICLES).slice(0, ROUND_LENGTH).map((item) => buildSymbolQuestion('vehicles', item, VEHICLES));
  }
  if (categoryId === 'ocean') {
    return shuffle(OCEAN).slice(0, ROUND_LENGTH).map((item) => buildSymbolQuestion('ocean', item, OCEAN));
  }
  if (categoryId === 'arithmetic') {
    return generateArithmeticRound(ROUND_LENGTH);
  }
  if (categoryId === 'geometry') {
    return shuffle(SHAPES).slice(0, ROUND_LENGTH).map(buildShapeQuestion);
  }

  // Super Mix across all themes
  const easyFlags = getFlagsByLevel('easy');
  const mix = [
    ...shuffle(DINOSAURS).slice(0, 1).map(buildDinosaurQuestion),
    ...shuffle(ANIMALS).slice(0, 1).map(buildAnimalQuestion),
    ...shuffle(easyFlags).slice(0, 1).map((item) => buildFlagQuestion(item, easyFlags)),
    ...shuffle(COUNTRIES).slice(0, 1).map(buildCountryQuestion),
    ...shuffle(COUNTRIES).slice(1, 2).map((item) => buildCapitalQuestion(item, COUNTRIES)),
    ...shuffle(FOODS).slice(0, 1).map((item) => buildSymbolQuestion('food', item, FOODS)),
    ...shuffle(SPACE).slice(0, 1).map((item) => buildSymbolQuestion('space', item, SPACE)),
    ...shuffle(OCEAN).slice(0, 1).map((item) => buildSymbolQuestion('ocean', item, OCEAN)),
  ];
  return shuffle(mix);
}

export function generateMemoryDeck(deckId) {
  let items = [];
  if (deckId === 'dinosaurs') {
    items = shuffle(DINOSAURS).slice(0, 6).map((d) => ({
      pairId: d.id,
      kind: 'image',
      image: d.image,
      name: d.name,
    }));
  } else if (deckId === 'animals') {
    items = shuffle(ANIMALS).slice(0, 6).map((a) => ({
      pairId: a.id,
      kind: 'image',
      image: a.image,
      name: a.name,
    }));
  } else if (deckId === 'flags') {
    items = shuffle(FLAGS).slice(0, 6).map((f) => ({
      pairId: f.id,
      kind: 'flag',
      svg: f.svg,
      name: f.name,
    }));
  } else {
    items = shuffle(SPACE).slice(0, 6).map((s) => ({
      pairId: s.id,
      kind: 'symbol',
      symbol: s.symbol,
      bg: s.bg,
      name: s.name,
    }));
  }

  const doubled = [...items, ...items].map((card, idx) => ({
    ...card,
    uid: `${card.pairId}_${idx}`,
    flipped: false,
    matched: false,
  }));
  return shuffle(doubled);
}
