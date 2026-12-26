/* Glasba v meniju: izvirna melodija, ki jo sproti zaigra brskalnik. 16 taktov v D-duru, tri različice zapored. */
(function (root) {
  const BPM = 106, E8 = 30 / BPM, BAR = E8 * 8, f = m => 440 * Math.pow(2, (m - 69) / 12);
  // akord na takt: bas in trije toni
  const CH = [[38, 62, 66, 69], [37, 61, 64, 69], [35, 62, 66, 71], [43, 59, 62, 67], [38, 62, 66, 69], [33, 61, 64, 69], [40, 59, 64, 67], [43, 59, 62, 67], [35, 62, 66, 71], [43, 59, 62, 67], [38, 62, 66, 69], [33, 61, 64, 69], [40, 59, 64, 67], [43, 59, 62, 67], [33, 62, 64, 69], [33, 61, 64, 69]];
  const ME = ['0378 3176 4274 6269', '0376 3174 4473', '0374 3176 4278 6274', '0671 6169 7171', '0378 3179 4281 6278', '0376 3178 4473', '0279 2278 4276 6274', '0674 6271', '0174 1178 2483 6281', '0379 3178 4474', '0169 1174 2478 6276', '0376 3174 4473', '0279 2278 4476', '0278 2276 4474', '0374 3176 4474', '0673 6269'].map(s => s.split(' ').map(n => [+n[0], +n[1], +n.slice(2)]));
  const ARP = [0, 1, 2, 3, 2, 1, 2, 1]; let nb = null;
  const env = (c, d, t, a, v, r) => { const g = c.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0008, t + r); g.connect(d); return g; };
  const tone = (c, d, type, hz, t, a, v, r, det = 0) => { const o = c.createOscillator(); o.type = type; o.frequency.value = hz; o.detune.value = det; o.connect(env(c, d, t, a, v, r)); o.start(t); o.stop(t + r + .03); };
  function hiss(c, d, t, v, r, hz) { if (!nb || nb.sampleRate !== c.sampleRate) { nb = c.createBuffer(1, c.sampleRate / 2, c.sampleRate); const a = nb.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; } const s = c.createBufferSource(), q = c.createBiquadFilter(); s.buffer = nb; q.type = 'highpass'; q.frequency.value = hz; s.connect(q).connect(env(c, d, t, .002, v, r)); s.start(t); s.stop(t + r + .03); }
  function bar(c, d, n, t) { // en takt
    const i = n % 16, k = Math.floor(n / 16) % 3, [b, ...tr] = CH[i], pad = c.createBiquadFilter(); pad.type = 'lowpass'; pad.frequency.value = 900 + (k === 1 ? 500 : 0); pad.connect(d);
    for (const m of tr) for (const q of [-6, 6]) { const o = c.createOscillator(), g = c.createGain(); o.type = 'sawtooth'; o.frequency.value = f(m); o.detune.value = q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.017, t + .35); g.gain.setValueAtTime(.017, t + BAR - .15); g.gain.linearRampToValueAtTime(0, t + BAR + .3); o.connect(g).connect(pad); o.start(t); o.stop(t + BAR + .35); }
    for (const [s, v] of k === 0 && n < 4 ? [[0, .8]] : [[0, 1], [3, .7], [4, .85], [7, .55]]) tone(c, d, 'triangle', f(b + (s === 7 ? 12 : 0)), t + s * E8, .008, .2 * v, E8 * 2.4);
    ARP.forEach((a, s) => { const m = a === 3 ? tr[0] + 12 : tr[a]; tone(c, d, 'triangle', f(m + 12), t + s * E8, .004, k === 2 ? .05 : .032, .32); });
    if (k !== 2 && !(k === 0 && n < 4 && n < 2)) for (const [s, l, m] of ME[i]) { const r = Math.max(.5, l * E8 * 1.25), T = t + s * E8; tone(c, d, 'sine', f(m), T, .006, .15, r); tone(c, d, 'triangle', f(m), T, .006, .06, r * .8, 5); tone(c, d, 'sine', f(m + 24), T, .002, .022, .16); if (k === 1) tone(c, d, 'sine', f(m - 12), T, .01, .05, r); }
    if (n >= 4) for (let s = 0; s < 8; s++) hiss(c, d, t + s * E8, s % 2 ? .028 : .013, .05, 7000);
    if (k) { for (const s of [0, 4]) { const o = c.createOscillator(); o.frequency.setValueAtTime(125, t + s * E8); o.frequency.exponentialRampToValueAtTime(44, t + s * E8 + .11); o.connect(env(c, d, t + s * E8, .003, .3, .22)); o.start(t + s * E8); o.stop(t + s * E8 + .3); } for (const s of [2, 6]) hiss(c, d, t + s * E8, .075, .13, 1900); }
  }
  let out = null, n = 0, next = 0, on = false;
  root.GLASBA = { bar, BAR, tick(c, dest, want, vol) { // kliče se vsako sličico; takte razporedi malo vnaprej
    if (!c || c.state !== 'running') return; const t = c.currentTime;
    if (want && !on) { on = true; if (out) out.disconnect(); out = c.createGain(); out.gain.value = 0; out.connect(dest); n = 0; next = t + .08; }
    if (!out) return; out.gain.setTargetAtTime(want ? vol : 0, t, want ? .25 : .35); if (!want) { on = false; return; }
    if (next < t - .5) next = t + .05; while (next < t + .45) { bar(c, out, n++, next); next += BAR; } } };
})(typeof window === 'undefined' ? globalThis : window);
