import { SUITS } from './deck.js';

const SUIT_ART = {
  sun: '<path d="M12 1.8 14.1 8l5.5-4-2.4 6.4 6.2-.4-5.2 3.6 5.1 3.8-6.2-.7 2.2 6.5-5.4-4.2-2.1 6.2-2-6.2-5.4 4.2 2.2-6.5-6.2.7 5.1-3.8-5.2-3.6 6.2.4-2.4-6.4 5.5 4z"/><circle cx="12" cy="13" r="3" fill="#fdf8ee"/>',
  tide: '<path d="M12 2C9.6 6.9 4.3 10.7 4.3 15.1a7.7 7.7 0 0 0 15.4 0C19.7 10.7 14.4 6.9 12 2Z"/><path d="M6.7 15.3c2.5-2.1 4.4 1.8 6.9 0s4.2 1.8 5.7 0" fill="none" stroke="#fdf8ee" stroke-width="1.8" stroke-linecap="round"/>',
  briar: '<path d="M12 22C4.5 19.1 3.3 10.8 12 2c8.7 8.8 7.5 17.1 0 20Z"/><path d="m12 20-3.2-7 5.5-3.4-2.3 9.8M7.4 10.6l3.7 1.5-3.2 2M16.8 9.5l-2.9 2.3 3.5 1.5" fill="none" stroke="#fdf8ee" stroke-width="1.6" stroke-linejoin="round"/>',
  cinder: '<path d="M12 23C3.2 22 4.7 15 9 10c-.2 3.4 1.7 4.3 2.2 2 1-3.4 0-6.1 2.8-10.5.5 5.1 6.2 8.8 6 14.4C19.8 20.5 16.8 23 12 23Z"/><path d="M11.8 20c-3.7-2.5-2-5.6.8-8.7.1 3.3 3 4.1 3 6.7 0 1.8-1.4 2.7-3.8 2Z" fill="#fdf8ee"/>',
};
const ICONS = {
  spark: '<path d="m13 2-9 12h7l-1 8 10-13h-7l1-7Z"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  sun: '<circle cx="12" cy="12" r="3.5"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  crown: '<path d="m3 8 5 4 4-7 4 7 5-4-2 11H5L3 8Z"/><path d="M6 22h12"/>',
  broken: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m14 6-4 6 4 1-4 5"/>',
  sword: '<path d="m14 5 5-3 3 3-3 5-4-1-8 8-3-3 8-8-1-4Z"/><path d="m4 17 3 3-3 2-2-2 2-3Z"/>',
  chain: '<path d="m10 13 4-4M7 16l-2 2a3 3 0 0 1-4-4l4-4a3 3 0 0 1 4 0m8-4 2-2a3 3 0 0 1 4 4l-4 4a3 3 0 0 1-4 0"/>',
  speaker: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15 9a5 5 0 0 1 0 6m3-9a9 9 0 0 1 0 12"/>',
  mute: '<path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 5 6m0-6-5 6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9a2.5 2.5 0 1 1 4.4 1.6c-1.4 1.1-2 1.5-2 3"/><path d="M12 17h.01"/>',
  deck: '<path d="M7 4h12v16H7z"/><path d="M4 7v14h12"/><path d="M10 9h6m-6 3h6"/>',
  discard: '<path d="M4 7h16l-1 14H5L4 7Z"/><path d="M3 4h18M9 11l3 3 3-3"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  hourglass: '<path d="M6 2h12M6 22h12M7 2c0 5 5 6 5 10s-5 5-5 10m10-20c0 5-5 6-5 10s5 5 5 10"/>',
};

export function svgIcon(name, className = 'ui-icon') {
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] ?? ''}</svg>`;
}

export function suitIcon(suit, className = 'suit-icon') {
  const meta = SUITS[suit];
  return `<svg class="${className}" viewBox="0 0 24 24" aria-hidden="true" style="--suit:${meta.color}"><g fill="${meta.color}">${SUIT_ART[meta.icon]}</g></svg>`;
}

export function cardFace(card, extra = '') {
  if (!card) return '<div class="card-back" aria-hidden="true"></div>';
  return `<article class="card ${extra}" style="--suit:${SUITS[card.suit].color}" data-card="${card.id}">
    <header class="card-top"><span class="rank">${card.rank}</span><span class="cost">${card.cost ?? 1}${svgIcon('spark')}</span></header>
    <div class="card-art">${suitIcon(card.suit)}</div>
    <div class="suit-name">${card.suit.toUpperCase()}</div>
    <div class="keyword">${card.keyword ?? 'STRIKE'}</div>
  </article>`;
}

function score(name, side, data) {
  return `<section class="score ${side}">
    <div class="portrait">${suitIcon(side === 'you' ? 'Sun' : 'Cinder', 'portrait-icon')}</div>
    <div class="score-copy">
      <div class="name-row"><b>${name}</b><small>${side === 'you' ? 'DUELIST' : 'RIVAL'}</small></div>
      <div class="meter-line"><span>VITALITY</span><strong>${data.vitality}<i>/20</i></strong></div>
      <div class="meter vitality"><i style="width:${Math.max(0, data.vitality / 20 * 100)}%"></i></div>
      <div class="meter-line"><span>RENOWN</span><strong>${data.renown}<i>/21</i></strong></div>
      <div class="meter renown"><i style="width:${Math.min(100, data.renown / 21 * 100)}%"></i></div>
      <div class="score-extras"><span class="ward-badge">${svgIcon('shield')} <b>${data.ward ?? 0}</b> WARD</span>${side === 'you' ? `<span class="spark-meter">${svgIcon('spark')} <b>${data.sparks ?? 0}</b><i>/3 SPARKS</i></span>` : ''}</div>
    </div>
  </section>`;
}

function wheel() {
  return `<div class="wheel"><span class="wheel-title">TRUMP ORDER</span><b class="w-sun">SUN</b><b class="w-briar">BRIAR</b><b class="w-tide">TIDE</b><b class="w-cinder">CINDER</b><div class="wheel-center">${svgIcon('sun')}</div></div>`;
}

function combos(state) {
  const c = state.preview;
  return `<div class="combo-bar"><span class="combo-label">YOUR READ</span>${c.counter ? `<b class="combo active">${svgIcon('sword')} COUNTER +3</b>` : ''}${c.resonance.map(s => `<b class="combo active">${s.toUpperCase()} RESONANCE</b>`).join('')}${c.chain ? `<b class="combo active">${svgIcon('chain')} RANK CHAIN +2</b>` : ''}${!c.counter && !c.resonance.length && !c.chain ? '<span class="quiet">Stage cards to reveal a combination</span>' : ''}</div>`;
}

function title(state) {
  return `<div class="title-screen">
    <div class="title-top"><div class="brand-mark">${suitIcon('Sun')}</div><div class="eyebrow">A PARLOR DUEL OF TIMING &amp; TEMPER</div><h1>SUNDIAL <em>GAMBIT</em></h1><p>Every hour favors a different hand.</p></div>
    <div class="showcase">${['Sun','Tide','Briar','Cinder'].map((s, i) => cardFace({ suit:s, rank:[8,6,5,9][i], cost:[2,1,3,0][i], keyword:['WARD','SIPHON','CHAIN','SUNDER'][i] }, `showcase-card show-${i}`)).join('')}${wheel()}</div>
    <div class="title-foot">
      <div class="difficulty"><span>CHOOSE YOUR RIVAL</span>${['Apprentice','Archivist','Grandmaster'].map(d => `<button data-difficulty="${d}" class="difficulty-btn ${state.difficulty === d ? 'selected' : ''}">${d.toUpperCase()}</button>`).join('')}</div>
      <div class="rules-mini"><b>CLAIM THE HOUR</b><span>Reach 21 Renown or break 20 Vitality.</span><span>Read the lead. Counter its suit. Chain your ranks.</span></div>
      <button class="primary deal-first">DEAL FIRST HAND ${svgIcon('arrow')}</button>
    </div>
  </div>`;
}

function piles(state) {
  const deckCount = state.deck?.length ?? state.opponent.deck?.length ?? 27;
  return `<aside class="pile-status"><div class="pile-stack"><span class="pile-icon">${svgIcon('deck')}</span><span><b>${deckCount}</b><small>DECK</small></span></div><div class="pile-stack"><span class="pile-icon discard-icon">${svgIcon('discard')}</span><span><b>${state.discardCount ?? state.round - 1}</b><small>DISCARD</small></span></div><div class="phase-status">${svgIcon('hourglass')}<span><b>TURN ${state.round}</b><small>${state.result ? 'MATCH OVER' : 'CLASH PHASE'}</small></span></div></aside>`;
}

export function render(state) {
  const app = document.querySelector('#app');
  if (state.screen === 'title') { app.innerHTML = title(state); return; }
  app.innerHTML = `<div class="game-shell">
    <header class="topbar"><div class="mini-brand">${suitIcon('Sun')} SUNDIAL <em>GAMBIT</em></div><div class="round-chip">ROUND <b>${state.round}</b></div><div class="top-actions"><button class="icon-btn mute" aria-label="Toggle audio">${svgIcon(state.muted ? 'mute' : 'speaker')}</button><button class="icon-btn help" aria-label="Help">${svgIcon('help')}</button></div></header>
    <section class="opponent-zone">${score(state.difficulty.toUpperCase(), 'foe', state.opponent)}<div class="enemy-board"><div class="enemy-hand">${Array.from({length:4}, () => '<div class="card-back tiny"></div>').join('')}</div>${cardFace(state.lead,'telegraph')}<div class="intent"><span class="intent-dot"></span><b>${state.lead.badge}</b><small>THEIR TELL</small></div></div>${piles(state)}</section>
    <div class="table-center"><div class="lane-label">THE CLASH LANE <span> / ROUND ${state.round}</span></div><div class="lanes"><div class="lane foe-lane"><span class="lane-side">RIVAL</span>${cardFace(state.lead,'lane-card')}</div>${wheel()}<div class="lane player-lane"><span class="lane-side">YOUR PLAY</span><div class="staged">${state.staged.length ? state.staged.map(c => cardFace(c,'lane-card')).join('') : '<span class="empty-lane">Choose up to 3 cards from your hand</span>'}</div></div></div></div>
    <section class="player-zone">${score('YOU','you',{...state.player,sparks:state.sparks})}<div class="hand-area">${combos(state)}<div class="hand">${state.hand.map((c,i) => `<button class="hand-card ${state.staged.some(x => x.id === c.id) ? 'is-staged' : ''}" data-index="${i}" aria-label="Stage ${i+1}: ${c.suit} ${c.rank}">${cardFace(c)}</button>`).join('')}</div></div></section>
    <footer class="bottom-bar"><div class="turn-note">${state.message}</div><div class="controls"><button class="secondary pass">DRAW / PASS <kbd>D</kbd></button><button class="primary resolve" ${state.staged.length ? '' : 'disabled'}>RESOLVE CLASH ${svgIcon('arrow')} <kbd>SPACE</kbd></button></div></footer>
    ${state.help ? `<div class="help-screen"><div class="help-panel"><button class="close-help" aria-label="Close help">X</button><small>THE RULES OF THE HOUR</small><h2>Play the hand you can defend.</h2><p>Each round, your rival reveals a lead card and intent. Stage cards whose total Spark cost fits your allowance.</p><p>Trump follows the wheel: <b>Sun &gt; Briar &gt; Tide &gt; Cinder &gt; Sun.</b> A counter gains 3 Clash Power and pierces Ward.</p><p>Two of a suit resonate. Consecutive ranks form a chain. Card keywords add tactical effects.</p><p>Win at 21 Renown or by reducing the rival to 0 Vitality. Lose if your Vitality breaks or they reach 21.</p><button class="primary close-help">UNDERSTOOD</button></div></div>` : ''}
    ${state.result ? `<div class="modal-backdrop ${state.result}"><div class="result-panel"><div class="result-seal">${svgIcon(state.result === 'win' ? 'crown' : 'broken')}</div><small>THE HOUR IS DECIDED</small><h2>${state.result === 'win' ? 'VICTORY - 21 RENOWN' : 'DEFEAT - VITALITY BROKEN'}</h2><div class="final-stats"><div><b>${state.player.vitality}/20</b><span>YOUR VITALITY</span></div><div><b>${state.opponent.vitality}/20</b><span>RIVAL VITALITY</span></div><div><b>${state.player.renown}/21</b><span>YOUR RENOWN</span></div><div><b>${state.opponent.renown}/21</b><span>RIVAL RENOWN</span></div></div><div class="match-stats"><span>MATCH RECORD</span><b>${state.round} TURNS</b><b>${state.opponent.counters} COUNTERS</b><b>BEST COMBO ${state.bestCombo}</b></div><div class="winning-cards">${(state.lastPlay.length ? state.lastPlay : state.hand.slice(0,2)).slice(0,2).map(c => cardFace(c)).join('')}</div><button class="primary restart">${state.result === 'win' ? 'PLAY AGAIN' : 'REMATCH'} ${svgIcon('arrow')}</button></div></div>` : ''}
  </div>`;
}
