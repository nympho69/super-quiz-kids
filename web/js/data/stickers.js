import { DINOSAURS } from './dinosaurs.js';
import { ANIMALS } from './animals.js';

export const STICKERS = [
  ...DINOSAURS.map((d) => ({
    id: `dino_${d.id}`,
    group: 'dinosaurs',
    image: d.image,
    name: d.name,
    fact: d.fact,
  })),
  ...ANIMALS.map((a) => ({
    id: `animal_${a.id}`,
    group: 'animals',
    image: a.image,
    name: a.name,
    fact: a.fact,
  })),
];

export function getStickerById(id) {
  return STICKERS.find((s) => s.id === id);
}
