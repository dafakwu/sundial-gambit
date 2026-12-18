import { makeDeck, shuffle, draw, SUITS } from './deck.js';
import { evaluateClash, matchResult } from './rules.js';
import { createOpponent, telegraph, opponentAct } from './opponent.js';
import { render } from './renderer.js';
import { audio } from './audio.js';
import { animator } from './animator.js';

const params = new URLSearchParams(location.search), shot = params.get('shot');
const shotMode = ['table','title','win','loss'].includes(shot);
const cards = (items) => items.map(([suit,rank,keyword,cost])=>({id:`${suit}-${rank}`,suit,rank,keyword,cost}));
function initial() {
  const staged = cards([['Tide',6,'WARD',1],['Tide',7,'SUNDER',2]]);
  const hand = cards([['Sun',8,'FORGE',1],['Briar',5,'CHAIN',2],['Cinder',4,'SIPHON',1],['Sun',3,'WARD',0]]);
  const opponent = createOpponent('Archivist');
  Object.assign(opponent,{vitality:11,renown:10,ward:0,turns:3,counters:2,hand:[...cards([['Cinder',7,'SUNDER',2]]),...opponent.hand.slice(1,5)]});
  const player={vitality:16,renown:13,ward:4};
  const lead={...cards([['Cinder',7,'SUNDER',2]])[0],intent:'strike',badge:'STRIKE 7 - CINDER'};
  const s={screen:'game',difficulty:'Archivist',round:4,player,opponent,lead,hand,staged,sparks:1,ward:4,message:'A Cinder strike is coming. Find the counter.',help:false,result:null,lastPlay:[],bestCombo:'TRIPLE',muted:false};
  s.preview=evaluateClash(staged,lead,opponent,s.player); return s;
}
let state;
if (shotMode && shot === 'title') state={screen:'title',difficulty:'Archivist'};
else {
  state=initial();
  if (shot === 'win') { state.player.renown=21; state.opponent.vitality=6; state.opponent.renown=12; state.result='win'; state.lastPlay=cards([['Tide',6,'WARD',1],['Tide',7,'SUNDER',2]]); }
  if (shot === 'loss') { state.player.vitality=0; state.player.renown=14; state.opponent.vitality=9; state.opponent.renown=18; state.lead={...cards([['Cinder',9,'SUNDER',3]])[0],intent:'strike',badge:'STRIKE 9 - CINDER'}; state.result='loss'; state.lastPlay=cards([['Cinder',9,'SUNDER',3]]); }
}
function updatePreview() { state.preview=evaluateClash(state.staged,state.lead,state.opponent,state.player); }
function startGame() {
  const deck=shuffle(makeDeck()); const d=draw(deck,5); state={screen:'game',difficulty:state.difficulty,round:1,player:{vitality:20,renown:0,ward:0},opponent:createOpponent(state.difficulty),lead:null,hand:d.cards,deck:d.rest,staged:[],sparks:3,message:"Read the rival's lead, then play your hand.",help:false,result:null,lastPlay:[],bestCombo:'-',muted:audio.muted};
  state.lead=telegraph(state.opponent); updatePreview(); audio.deal(); render(state);
}
function stage(index) {
  if(state.screen!=='game'||state.result)return;
  const card=state.hand[index]; if(!card)return;
  const existing=state.staged.findIndex(c=>c.id===card.id);
  if(existing>=0) state.staged.splice(existing,1);
  else if(state.staged.length<3 && state.staged.reduce((n,c)=>n+c.cost,0)+card.cost<=state.sparks) state.staged.push(card);
  else { state.message='Not enough Sparks for that card.'; audio.hover(); }
  updatePreview(); audio.snap(); render(state);
}
function resolve() {
  if(!state.staged.length||state.result)return;
  const play=[...state.staged], res=evaluateClash(play,state.lead,state.opponent,state.player);
  state.lastPlay=play; state.player.renown+=res.renown; state.player.vitality=Math.min(20,state.player.vitality+res.life); state.player.ward=Math.min(9,state.player.ward+res.ward); state.opponent.vitality=Math.max(0,state.opponent.vitality-res.damage); state.player.ward=Math.max(0,state.player.ward-(state.lead.intent==='strike'?Math.max(0,state.lead.rank-res.power):0));
  if(res.counter)state.opponent.counters++; if(play.length>state.bestCombo.length||state.bestCombo==='-')state.bestCombo=play.length===3?'TRIPLE':play.length===2?'PAIR':'SINGLE';
  state.hand=state.hand.filter(c=>!play.some(x=>x.id===c.id)); state.staged=[]; audio.clash(); animator.burst('clash'); if(res.counter||res.chain||res.resonance.length)audio.combo();
  const result=matchResult(state.player,state.opponent);
  if(result){state.result=result; result==='win'?(audio.victory(),animator.burst('win')):audio.defeat(); state.message='The final card has fallen.'; render(state);return;}
  const retaliation=state.lead.intent==='strike'?Math.max(1,state.lead.rank-(res.counter?3:0)-state.player.ward):1;
  state.player.vitality=Math.max(0,state.player.vitality-retaliation);
  state.opponent.renown+=state.lead.intent==='ward'?1:0;
  state.round++; state.sparks=Math.min(3,3+res.spark); state.player.ward=Math.max(0,state.player.ward-1);
  const old=state.lead; opponentAct(state.opponent); state.lead=telegraph(state.opponent);
  if(state.hand.length<5){const d=draw(state.deck??[],Math.max(1,res.draw));state.hand.push(...d.cards);state.deck=d.rest;}
  if(state.hand.length===0){const d=draw(shuffle(makeDeck()),5);state.hand=d.cards;}
  state.message=`${old.suit} ${old.rank} resolved. Round ${state.round}: ${state.lead.badge}.`; updatePreview(); render(state);
}
function pass() { if(state.result)return; state.staged=[]; state.player.ward=Math.max(0,state.player.ward-1); state.round++; state.sparks=3; opponentAct(state.opponent); state.lead=telegraph(state.opponent); state.message='You pass and recover your Sparks.'; updatePreview(); render(state); audio.deal(); }
function clickHandler(e) {
  const t=e.target.closest('button'); if(!t)return;
  if(t.matches('[data-difficulty]')) {state.difficulty=t.dataset.difficulty;render(state);return;}
  if(t.matches('.deal-first')) {startGame();return;}
  if(t.matches('.hand-card')) {stage(Number(t.dataset.index));return;}
  if(t.matches('.resolve')) {resolve();return;}
  if(t.matches('.pass')) {pass();return;}
  if(t.matches('.help')) {state.help=true;render(state);return;}
  if(t.matches('.close-help')) {state.help=false;render(state);return;}
  if(t.matches('.mute')) {state.muted=audio.toggle();render(state);return;}
  if(t.matches('.restart')) {state.screen='title';state.result=null;render(state);return;}
}
document.addEventListener('click',clickHandler);
document.addEventListener('pointerover',e=>{if(e.target.closest('.hand-card'))audio.hover();});
document.addEventListener('keydown',e=>{
  if(state.screen==='title'&&e.key==='Enter'){startGame();return;}
  if(e.key==='Escape'&&state.help){state.help=false;render(state);return;}
  if(e.key.toLowerCase()==='h'){state.help=!state.help;render(state);return;}
  if(e.key.toLowerCase()==='m'){state.muted=audio.toggle();render(state);return;}
  if(e.key.toLowerCase()==='r'){state.screen='title';state.result=null;render(state);return;}
  if(e.key.toLowerCase()==='d'){pass();return;}
  if(e.code==='Space'||e.key==='Enter'){e.preventDefault();resolve();return;}
  if(/^[1-5]$/.test(e.key))stage(Number(e.key)-1);
});
render(state);
if (shot === 'win') animator.burst('win');
if (shot === 'loss') animator.burst('loss');
