const canvas = document.querySelector('#fx'), ctx = canvas.getContext('2d');
let particles = [], mode = 'idle';
function resize() { canvas.width = innerWidth * devicePixelRatio; canvas.height = innerHeight * devicePixelRatio; ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
addEventListener('resize', resize); resize();
export const animator = {
  burst(kind = 'clash', x = innerWidth / 2, y = innerHeight / 2) {
    mode = kind; const count = kind === 'win' ? 110 : 38;
    for (let i = 0; i < count; i++) { const a = Math.random() * Math.PI * 2, speed = 1 + Math.random() * (kind === 'win' ? 5 : 3); particles.push({ x, y, vx: Math.cos(a) * speed, vy: Math.sin(a) * speed, life: 35 + Math.random() * 35, max: 70, size: 1 + Math.random() * 3 }); }
  },
  clear() { particles = []; mode = 'idle'; },
};
function frame() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter(p => p.life > 0);
  for (const p of particles) { p.x += p.vx; p.y += p.vy; p.vy += .025; p.life--; ctx.globalAlpha = Math.min(1, p.life / 20); ctx.fillStyle = mode === 'win' ? (Math.random() > .5 ? '#f6c96c' : '#fff0ad') : mode === 'loss' ? '#e85d52' : '#f4b942'; ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); }
  ctx.globalAlpha = 1; requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
