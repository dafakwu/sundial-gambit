import { SUITS } from './deck.js';
export const TOTAL_RENOWN = 21;
export const TOTAL_VITALITY = 20;
export function hasRankChain(cards) {
  const ranks = [...new Set(cards.map(c => c.rank))].sort((a, b) => a - b);
  return ranks.some((rank, i) => i > 0 && rank === ranks[i - 1] + 1);
}
export function suitResonances(cards) {
  const counts = Object.fromEntries(Object.keys(SUITS).map(s => [s, 0]));
  cards.forEach(c => counts[c.suit]++);
  return Object.entries(counts).filter(([, n]) => n >= 2).map(([suit]) => suit);
}
export function evaluateClash(cards, lead, opponent, current = {}) {
  const counter = Boolean(cards[0] && SUITS[cards[0].suit]?.beats === lead?.suit);
  const chain = hasRankChain(cards);
  const resonance = suitResonances(cards);
  const rankPower = cards.reduce((n, c) => n + c.rank, 0);
  const keyword = { ward: 0, damage: 0, life: 0, renown: 0, spark: 0 };
  for (const card of cards) {
    if (card.keyword === 'WARD') keyword.ward += 2;
    if (card.keyword === 'SUNDER') keyword.damage += 2;
    if (card.keyword === 'SIPHON') { keyword.life++; keyword.renown++; }
    if (card.keyword === 'FORGE') keyword.spark++;
    if (card.keyword === 'CHAIN' && cards.length > 1) keyword.renown++;
  }
  let renown = keyword.renown, ward = keyword.ward, life = keyword.life, damage = keyword.damage, drawCards = 0;
  for (const suit of resonance) {
    if (suit === 'Sun') renown += 3;
    if (suit === 'Tide') { ward += 3; drawCards++; }
    if (suit === 'Briar') { life += 3; ward += 2; }
    if (suit === 'Cinder') damage += 4;
  }
  const power = rankPower + (counter ? 3 : 0) + (chain ? 2 : 0);
  const blocked = Math.max(0, Number(opponent?.power ?? lead?.rank ?? 0) - Number(current.ward ?? 0) - ward);
  const dealt = Math.max(0, power - Math.max(0, Number(lead?.rank ?? 0) - (counter ? 3 : 0))) + damage;
  return { power, counter, chain, resonance, renown, ward, life, damage: dealt, spark: keyword.spark + (chain ? 1 : 0), draw: drawCards, blocked, win: Number(current.renown ?? 0) + renown >= TOTAL_RENOWN || Number(opponent?.vitality ?? 20) - dealt <= 0 };
}
export function matchResult(player, opponent) {
  if (player.renown >= TOTAL_RENOWN || opponent.vitality <= 0) return 'win';
  if (opponent.renown >= TOTAL_RENOWN || player.vitality <= 0) return 'loss';
  return null;
}
