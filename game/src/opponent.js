import { makeDeck, shuffle } from './deck.js';
const plans = { Apprentice: ['strike', 'ward', 'strike'], Archivist: ['ward', 'strike', 'strike'], Grandmaster: ['strike', 'strike', 'ward'] };
export function createOpponent(difficulty = 'Archivist', random = Math.random) {
  const deck = shuffle(makeDeck(), random);
  return { difficulty, vitality: 20, renown: 0, ward: 0, deck, hand: deck.splice(0, 5), turns: 0, counters: 0 };
}
export function telegraph(opponent) {
  const lead = opponent.hand[opponent.turns % Math.max(1, opponent.hand.length)] ?? { suit: 'Cinder', rank: 7 };
  const intent = plans[opponent.difficulty][opponent.turns % 3];
  return { ...lead, intent, badge: intent === 'ward' ? `WARD +4 - ${lead.suit.toUpperCase()}` : `STRIKE ${lead.rank} - ${lead.suit.toUpperCase()}` };
}
export function chooseResponse(opponent, playerCards, lead) {
  const candidates = [...opponent.hand].sort((a, b) => b.rank - a.rank);
  if (opponent.difficulty === 'Apprentice') return candidates[0];
  return candidates.find(c => c.suit === lead.suit || playerCards.some(p => p.suit === c.suit)) ?? candidates[0];
}
export function opponentAct(opponent) {
  opponent.turns++;
  const card = opponent.hand.shift();
  if (card) opponent.hand.push(card);
  return card;
}
