let ctx, muted = false;
function tone(freq, duration = .12, type = 'sine', gain = .045, delay = 0) {
  if (muted) return;
  try { ctx ??= new AudioContext(); const osc = ctx.createOscillator(), vol = ctx.createGain(); osc.type = type; osc.frequency.value = freq; vol.gain.setValueAtTime(gain, ctx.currentTime + delay); vol.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + delay + duration); osc.connect(vol).connect(ctx.destination); osc.start(ctx.currentTime + delay); osc.stop(ctx.currentTime + delay + duration); } catch {}
}
export const audio = {
  toggle() { muted = !muted; return muted; }, get muted() { return muted; },
  deal() { [440, 554, 659].forEach((f, i) => tone(f, .08, 'triangle', .035, i * .045)); },
  hover() { tone(740, .035, 'sine', .016); }, snap() { tone(190, .09, 'triangle', .06); }, flip() { tone(360, .11, 'sine', .03); },
  combo() { [523, 659, 784].forEach((f, i) => tone(f, .18, 'sine', .04, i * .07)); },
  clash() { tone(88, .27, 'sawtooth', .065); tone(220, .18, 'triangle', .04, .035); },
  victory() { [392, 494, 587, 784].forEach((f, i) => tone(f, .45, 'triangle', .04, i * .13)); },
  defeat() { [220, 207, 196].forEach((f, i) => tone(f, .35, 'sawtooth', .035, i * .16)); },
};
