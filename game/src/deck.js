export const SUITS = {
  Sun: { color: '#f59e0b', icon: 'sun', beats: 'Briar' },
  Tide: { color: '#38bdf8', icon: 'tide', beats: 'Cinder' },
  Briar: { color: '#22c55e', icon: 'briar', beats: 'Tide' },
  Cinder: { color: '#f43f5e', icon: 'cinder', beats: 'Sun' },
};
export const KEYWORDS = ['WARD', 'SUNDER', 'SIPHON', 'FORGE', 'CHAIN'];
export function makeDeck() {
  return Object.entries(SUITS).flatMap(([suit], si) => Array.from({ length: 9 }, (_, i) => ({
    id: `${suit}-${i + 1}`, suit, rank: i + 1, cost: (i + si) % 4,
    keyword: KEYWORDS[(i + si * 2) % KEYWORDS.length],
  })));
}
export function shuffle(cards, random = Math.random) {
  const out = [...cards];
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
export function draw(deck, count = 1) { return { cards: deck.slice(0, count), rest: deck.slice(count) }; }
export function trumpBeats(suit) { return SUITS[suit]?.beats; }
