import { DINOSAURS } from './dinosaurs.js';

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function pickNumberOptions(correct) {
  const set = new Set([correct]);
  const candidates = shuffle([
    correct - 2,
    correct - 1,
    correct + 1,
    correct + 2,
    correct + 3,
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9,
    10,
  ].filter((n) => n >= 1 && n <= 10 && n !== correct));

  for (const n of candidates) {
    if (set.size >= 4) break;
    set.add(n);
  }
  return shuffle([...set]);
}

const NUMBER_COLORS = [
  '#EF4444', '#F97316', '#EAB308', '#22C55E', '#06B6D4',
  '#3B82F6', '#8B5CF6', '#EC4899', '#10B981', '#F59E0B',
];

function buildCountQuestion(dino) {
  const count = randInt(2, 8);
  const options = pickNumberOptions(count);

  return {
    type: 'arithmetic',
    correctId: String(count),
    mathVisual: {
      mode: 'count',
      dinoImage: dino.image,
      a: count,
    },
    getPrompt: (lang) => {
      if (lang === 'uk') return 'Порахуй, скільки динозавриків на картинці!';
      if (lang === 'en') return 'Count how many dinosaurs are in the picture!';
      return 'Посчитай, сколько динозавриков на картинке!';
    },
    getFact: (lang) => {
      if (lang === 'uk') return `Точно! На картинці рівно ${count} динозавриків!`;
      if (lang === 'en') return `Spot on! There are ${count} dinosaurs in the picture!`;
      return `Точно! На картинке ровно ${count} динозавриков!`;
    },
    getCorrectName: () => String(count),
    options: options.map((num) => ({
      id: String(num),
      kind: 'number',
      value: num,
      color: NUMBER_COLORS[(num - 1) % NUMBER_COLORS.length],
      getLabel: () => String(num),
    })),
  };
}

function buildAddQuestion(dino) {
  const a = randInt(1, 5);
  const b = randInt(1, Math.min(4, 9 - a));
  const sum = a + b;
  const options = pickNumberOptions(sum);

  return {
    type: 'arithmetic',
    correctId: String(sum),
    mathVisual: {
      mode: 'add',
      dinoImage: dino.image,
      a,
      b,
    },
    getPrompt: (lang) => {
      if (lang === 'uk') return `Скільки буде: ${a} плюс ${b}? Порахуй усіх динозавриків!`;
      if (lang === 'en') return `What is ${a} plus ${b}? Count all the dinosaurs together!`;
      return `Сколько будет: ${a} плюс ${b}? Посчитай всех динозавриков!`;
    },
    getFact: (lang) => {
      if (lang === 'uk') return `Молодець! ${a} плюс ${b} дорівнює ${sum}!`;
      if (lang === 'en') return `Awesome! ${a} plus ${b} equals ${sum}!`;
      return `Отлично! ${a} плюс ${b} равно ${sum}!`;
    },
    getCorrectName: () => String(sum),
    options: options.map((num) => ({
      id: String(num),
      kind: 'number',
      value: num,
      color: NUMBER_COLORS[(num - 1) % NUMBER_COLORS.length],
      getLabel: () => String(num),
    })),
  };
}

function buildSubQuestion(dino) {
  const a = randInt(3, 8);
  const b = randInt(1, a - 1);
  const diff = a - b;
  const options = pickNumberOptions(diff);

  return {
    type: 'arithmetic',
    correctId: String(diff),
    mathVisual: {
      mode: 'sub',
      dinoImage: dino.image,
      a,
      b,
    },
    getPrompt: (lang) => {
      if (lang === 'uk') return `Було ${a} динозавриків, ${b} пішли гуляти. Скільки залишилось?`;
      if (lang === 'en') return `There were ${a} dinosaurs, and ${b} walked away. How many are left?`;
      return `Было ${a} динозавриков, ${b} убежали гулять. Сколько осталось?`;
    },
    getFact: (lang) => {
      if (lang === 'uk') return `Вірно! ${a} мінус ${b} дорівнює ${diff}!`;
      if (lang === 'en') return `Correct! ${a} minus ${b} equals ${diff}!`;
      return `Верно! ${a} минус ${b} равно ${diff}!`;
    },
    getCorrectName: () => String(diff),
    options: options.map((num) => ({
      id: String(num),
      kind: 'number',
      value: num,
      color: NUMBER_COLORS[(num - 1) % NUMBER_COLORS.length],
      getLabel: () => String(num),
    })),
  };
}

export function generateArithmeticRound(length = 8) {
  const dinos = shuffle(DINOSAURS);
  const modes = shuffle(['count', 'count', 'add', 'add', 'add', 'sub', 'sub', 'sub']);
  const questions = [];
  for (let i = 0; i < length; i++) {
    const dino = dinos[i % dinos.length];
    const mode = modes[i % modes.length];
    if (mode === 'count') questions.push(buildCountQuestion(dino));
    else if (mode === 'add') questions.push(buildAddQuestion(dino));
    else questions.push(buildSubQuestion(dino));
  }
  return questions;
}
