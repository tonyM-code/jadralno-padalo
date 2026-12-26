/* Teren in zrak. Brez podatkov nastane izmišljena dolina, s podatki iz kraji/*.json pa pravi relief. Izmišljena dolina: z južnim grebenom, termika, pobočni vzgornik, turbulenca. */
(function (root) {
  const { clamp, sstep } = PG; let S = 50, X0 = -4500, Y0 = -3600, NX = 180, NY = 156, site = null, FAR = null, SUN = [-.75, -.5, .62];
  let LAND = { x: 350, y: -650 }, LAKE = { x: -1750, y: -700, r: 560, z: 372 }, BASE = 2150;
  let LR = 900; // obseg, v katerem velja gladina jezera
  function raw(x, y) {
    const hill = 26 * Math.sin(x / 310 + 1.3) * Math.sin(y / 270) + 14 * Math.sin(x / 130 + y / 170);
    const d = y - (1500 + 230 * Math.sin(x / 1300) + 90 * Math.sin(x / 480 + 2));
    const rh = 830 + 150 * Math.sin(x / 1700 + 1) + 80 * Math.sin(x / 560 + .5);
    const e = Math.pow(Math.abs(d) / (d < 0 ? 720 : 1050), 1.7), f = Math.exp(-e);
    const spur = 75 * Math.sin(x / 190 + .6 * Math.sin(y / 300)) * Math.sin(Math.PI * f) * sstep(150, 420, Math.abs(x));
    const back = 1050 * Math.exp(-Math.pow((y - 3900 - 200 * Math.sin(x / 700)) / 900, 2)), south = 330 * Math.exp(-Math.pow((y + 3300 + 250 * Math.sin(x / 800)) / 700, 2)) + 120 * Math.sin(x / 420) * sstep(-2300, -3200, y);
    let h = 385 + rh * f + spur + back + south + hill * (.35 + sstep(-900, -2000, y) + f);
    const flat = 1 - sstep(260, 620, Math.hypot((x - LAND.x) * .8, y - LAND.y)); h += (385 - h) * flat;
    const l = Math.hypot(x - LAKE.x, (y - LAKE.y) * 1.25); h += (LAKE.z - 22 - h) * (1 - sstep(LAKE.r - 60, LAKE.r + 160, l));
    return h;
  }
  let H = new Float32Array((NX + 1) * (NY + 1));
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) H[j * (NX + 1) + i] = raw(X0 + i * S, Y0 + j * S);
  const at = (i, j) => H[clamp(j, 0, NY) * (NX + 1) + clamp(i, 0, NX)];
  const bil = (g, x, y) => { const u = clamp((x - g.x) / g.S, 0, g.n - .001), v = clamp((y - g.y) / g.S, 0, g.n - .001), i = u | 0, j = v | 0, a = u - i, b = v - j, r = g.h[j], q = g.h[j + 1]; return (r[i] * (1 - a) + r[i + 1] * a) * (1 - b) + (q[i] * (1 - a) + q[i + 1] * a) * b; };
  function height(x, y) {
    if (FAR && (x < X0 || y < Y0 || x > X0 + NX * S || y > Y0 + NY * S)) return bil(FAR, x, y) - 40;
    const u = clamp((x - X0) / S, 0, NX - .001), v = clamp((y - Y0) / S, 0, NY - .001), i = u | 0, j = v | 0, a = u - i, b = v - j;
    const h00 = at(i, j), h10 = at(i + 1, j), h01 = at(i, j + 1), h11 = at(i + 1, j + 1);
    return Math.max(a + b < 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b), LAKE.z * (Math.hypot(x - LAKE.x, y - LAKE.y) < LR ? 1 : 0));
  }
  const isLake = (x, y) => Math.hypot(x - LAKE.x, (y - LAKE.y)) < LR && height(x, y) <= LAKE.z + .01;
  // vzletišče: na južnem pobočju pri x=0, kjer je naklon približno 25°
  let START = { x: 0, y: 1700 };
  while (START.y > 600) { START.y -= 5; if ((height(0, START.y + 25) - height(0, START.y - 50)) / 75 > .46) break; }
  const steep = (x, y) => Math.hypot(height(x + 45, y) - height(x - 45, y), height(x, y + 45) - height(x, y - 45)) / 90;
  function forest(x, y) {
    if (isLake(x, y)) return false;
    if (site?.jasa) { // jasa po posnetku: znotraj je trava, tik ob njej gozd
      const f = -y, ed = E => { let i = 1; while (i < E.length - 1 && E[i][0] < f) i++; const [a, p] = E[i - 1], [b, q] = E[i]; return p + (q - p) * clamp((f - a) / (b - a), 0, 1); };
      if (f > -28 && f < 410 && x < ed(site.jasa.L) && x > ed(site.jasa.R)) return false;
      if (f > -170 && ((f < 400 && x < 0 && x > -230) || (f < 190 && x > -230 && x < 260))) return true;
      if (f > 0 && f < 640 && x > -60 && x < 420) return false;
    }
    if (site) { // gozd raste na strminah in v grapah, travniki so na položnem in nad gozdno mejo
      if ((Math.abs(x) < (site.cor < 300 ? 62 : 95) && y < 90 && y > -site.cor) || Math.hypot(x - LAND.x, y - LAND.y) < site.clr) return false;
      const h = height(x, y), n = Math.sin(x / 170 + 2 * Math.sin(y / 330)) + Math.sin(y / 150 + 1.7 * Math.sin(x / 270)) + .6 * Math.sin(x / 61 - y / 83);
      return .3 * n + 1.25 * sstep(.14, .42, steep(x, y)) - 1.7 * sstep(1380, 1560, h) > .42;
    }
    if (Math.hypot(x - START.x, (y - START.y) * .55) < 170 || Math.hypot(x - LAND.x, y - LAND.y) < 520 || isLake(x, y)) return false;
    const h = height(x, y), n = Math.sin(x / 210 + 2 * Math.sin(y / 390)) + Math.sin(y / 180 + 1.7 * Math.sin(x / 330));
    return n > (h > 1080 ? 1.2 : h > 460 ? -.35 : 1.0);
  }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let TH = [[180, 780, 3.2, 0], [-520, 1080, 2.8, 2], [760, 1000, 3.4, 4], [250, -250, 2.2, 1]].map(a => ({ x: a[0], y: a[1], s: a[2], ph: a[3] }));
  for (let i = 0; i < 16; i++) TH.push({ x: -4000 + rnd() * 8000, y: -2400 + rnd() * 4200, s: 1.6 + rnd() * 2.8, ph: rnd() * 6.3 });
  for (const t of TH) { t.g = height(t.x, t.y); t.r = 48 + rnd() * 26; t.per = 95 + rnd() * 60; }
  const AIR = {
    miren: { name: 'Miren', wind: 2.2, th: .35, turb: .12, edge: .1, rotor: .8 },
    termika: { name: 'Termičen', wind: 3, th: 1, turb: .55, edge: .5, rotor: 2.8 },
    mocan: { name: 'Močan', wind: 5.5, th: 1.45, turb: 1, edge: .56, rotor: 3.1 }
  };
  // ceste in reke: gladke črte skozi podane točke (izmišljena dolina), pri pravih krajih pridejo iz podatkov
  const curve = (P, step = 20) => { const o = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)], n = Math.ceil(Math.hypot(c[0] - b[0], c[1] - b[1]) / step); for (let k = 0; k < n; k++) { const t = k / n, f = j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); o.push([f(0), f(1)]); } } o.push(P[P.length - 1]); return o; };
  let ROADS = [[1, curve([[-4300, -250], [-3500, -420], [-2900, -300], [-2850, -1150], [-2150, -1720], [-1250, -1680], [-600, -1250], [100, -1130], [700, -1010], [1150, -900], [1750, -720], [2500, -500], [3300, -640], [4300, -420]])], [0, curve([[1150, -900], [1050, -420], [820, 60], [1150, 330], [820, 520], [560, 760], [260, 700]])], [0, curve([[-600, -1250], [-420, -1750], [150, -2050], [900, -2150], [1700, -1900], [2300, -1250], [2500, -500]])]];
  const seg = (P, w0, w1) => P.slice(1).map((q, i) => [...P[i], ...q, w0 + (w1 - w0) * i / P.length]);
  let RIVERS = [...seg(curve([[-1000, -560], [-600, -820], [-180, -1010], [260, -1290], [820, -1240], [1500, -1160], [2150, -900], [2900, -860], [4400, -1050]]), 9, 17), ...seg(curve([[1500, 900], [1480, 480], [1620, 120], [1560, -300], [1500, -800], [1500, -1160]]), 3, 6), ...seg(curve([[-2450, 700], [-2380, 250], [-2300, -100], [-2180, -420]]), 3, 6)];
  const builtin = { ROADS, RIVERS, S, X0, Y0, NX, NY, H, LAND, LAKE, START, TH, BASE, SUN };
  /* zamenja teren: null je izmišljena dolina, sicer podatki kraja (x levo od smeri vzleta, -y smer vzleta) */
  const setBase = z => { BASE = z; };
  function use(d) {
    seed = 7; if (!d) { LR = 900; site = FAR = null; ({ S, X0, Y0, NX, NY, H, LAND, LAKE, START, TH, BASE, SUN, ROADS, RIVERS } = builtin); return; }
    site = d; ({ S, X0, Y0, NX, NY } = d); H = new Float32Array((NX + 1) * (NY + 1)); d.h.forEach((q, j) => q.forEach((v, i) => H[j * (NX + 1) + i] = v / 10));
    ROADS = d.roads; RIVERS = d.rivers; FAR = { ...d.far, h: d.fh }; LAND = { x: d.land[0], y: d.land[1] }; LR = d.lake ? d.lake.r : 900; LAKE = d.lake ? { x: d.lake.x || 0, y: d.lake.y || 0, r: 1900, z: d.lake.z } : { x: 1e7, y: 1e7, r: 1, z: -999 }; START = { x: 0, y: 0 }; BASE = d.tps.length ? 2750 : clamp(d.z + 950, 1900, 2600);
    const a = d.az * Math.PI / 180, f = [Math.sin(a), Math.cos(a)], w = (e, n) => [-e * f[1] + n * f[0], -(e * f[0] + n * f[1])]; SUN = [...w(-.45, -.78), .62];
    const many = clamp(Math.round(36 * NX * NY * S * S / 89e6), 36, 95) + (d.tps.length ? 45 : 0), legs = [[0, 0], ...d.tps.map(t => [t[1], t[2]]), [LAND.x, LAND.y]], leg = (x, y) => { let m = 1e9; for (let i = 1; i < legs.length; i++) { const [a, b] = legs[i - 1], [u, v] = legs[i], k = clamp(((x - a) * (u - a) + (y - b) * (v - b)) / ((u - a) ** 2 + (v - b) ** 2), 0, 1); m = Math.min(m, Math.hypot(x - a - (u - a) * k, y - b - (v - b) * k)); } return m; }; TH = []; const c = []; for (let i = 0; i < 2600; i++) { const x = X0 + 500 + rnd() * (NX * S - 1000), y = Y0 + 500 + rnd() * (NY * S - 1000), wet = isLake(x, y), gx = (height(x + 90, y) - height(x - 90, y)) / 180, gy = (height(x, y + 90) - height(x, y - 90)) / 180, l = Math.hypot(gx, gy, 1); c.push([(-gx * SUN[0] - gy * SUN[1] + SUN[2]) / l + .12 * rnd() - (d.tps.length ? .5 * sstep(1200, 3600, leg(x, y)) : Math.hypot(x, y) / 60000) - (wet ? 9 : 0), x, y]); }
    if (!d.lake || d.lake.x !== undefined) TH.push({ x: 190, y: -430 }, { x: -250, y: -600 }); c.sort((p, q) => q[0] - p[0]); for (const [, x, y] of c) if (TH.length < many && TH.every(t => Math.hypot(t.x - x, t.y - y) > 620)) TH.push({ x, y });
    TH.forEach((t, i) => { t.s = (i < 2 ? 2.6 + rnd() * .8 : 1.8 + rnd() * 2.6) * (d.tps.length ? 1.35 : 1); t.ph = i < 2 ? .6 + i * Math.PI : rnd() * 6.3; // hišna stebra pred štartom se izmenjujeta, eden je vedno živ
       t.g = height(t.x, t.y); t.r = 88 + rnd() * 34; t.per = i < 2 ? 260 : 170 + rnd() * 100; });
  }
  /* smer, od koder piha (stopinje od severa), v lokalne osi terena; 'auto' piha naravnost na štart */
  const azimuth = () => site ? site.az : 180;
  const local = (e, n) => { const a = azimuth() * Math.PI / 180, f = [Math.sin(a), Math.cos(a)]; return [-e * f[1] + n * f[0], -(e * f[0] + n * f[1])]; };
  const DRIFT = .2; // koliko veter nagne steber (m na m višine pri 1 m/s)
  const windDir = from => from === 'auto' || from === undefined ? [0, 1] : local(-Math.sin(from * Math.PI / 180), -Math.cos(from * Math.PI / 180));
  const wind0 = k => AIR[k].wind * (site?.tps.length ? .65 : 1); // običajna moč vetra za ta zrak
  class Air {
    constructor(k, from, ms) { Object.assign(this, AIR[k]); this.wind = ms ?? wind0(k); this.key = k; this.d = windDir(from); this.from = from === 'auto' || from === undefined ? azimuth() : from; this.t = 0; this.set([0, 0, 1000]); }
    life(t) { return clamp((site && site.tps.length ? .85 + .4 * Math.sin(this.t / t.per + t.ph) : .62 + .55 * Math.sin(this.t / t.per + t.ph)), 0, 1); } // XC je dober dan
    base(x, y, z) {                                                  // počasni del vetra
      const g = height(x, y), agl = Math.max(0, z - g), W = this.wind * (.45 + .55 * sstep(0, 70, agl)) * (1 + clamp((z - 600) / 4000, 0, .4));
      const D0 = this.d[0], D1 = this.d[1]; let w = 0, edge = 0, jedro = 0;
      for (const t of TH) {
        const h = z - t.g; if (h < 0) continue;
        const dr = this.wind * h * DRIFT, dx = x - t.x - dr * D0, dy = y - t.y - dr * D1, R = t.r + h * .035, q = (dx * dx + dy * dy) / (R * R); if (q > 10) continue;
        const A = t.s * this.th * this.life(t) * sstep(0, 220, h) * (1 - sstep(BASE - 90, BASE + 30, z));
        w += A * (1 - q / 1.7) * Math.exp(-.55 * q); jedro += Math.min(1, A / 1.5) * Math.exp(-q * q * .6); edge += A * Math.exp(-Math.pow((Math.sqrt(q) - 1.2) / .26, 2)); // širok topel stržen, za robom pada
      }
      const gr = (height(x + D0 * 80, y + D1 * 80) - height(x - D0 * 80, y - D1 * 80)) / 160, slope = W * clamp(gr, -.9, .9);
      w += slope * Math.exp(-agl / 330) * .85 * sstep(0, 25, agl);
      // rotor: je proti vetru višji teren, za katerim se zrak odtrga in vrtinči?
      let sh = -1; for (const d of [120, 240, 420, 650]) sh = Math.max(sh, (height(x - D0 * d, y - D1 * d) - z) / (d + 60));
      const rot = sstep(-.12, .22, sh) * sstep(1.4, 5.5, this.wind) * sstep(0, 25, agl + 8) * (1 - .7 * (1 - sstep(250, 500, Math.hypot(x - LAND.x, y - LAND.y))));  // dolinsko dno ob pristanku je mirnejše
      const roll = rot * Math.sin(x / 95 + this.t * .21 + 2 * Math.sin(y / 120 - this.t * .3)); w += roll * W * .35 - rot * W * .25;
      const near = this.wind * .05 * (1 - sstep(10, 70, agl));       // trenje ob tleh
      const parts = { ozadje: this.turb * (.16 + .03 * this.wind) + near, steber: edge * this.edge, rotor: rot * this.rotor * Math.max(1, this.wind / 5.5) };
      const Wh = W * (1 - .7 * rot) * (1 - .6 * Math.min(1, jedro)); // steber vztraja, veter ga le počasi odnaša
      return { v: [D0 * Wh, D1 * Wh, w], a: parts.ozadje + parts.steber + parts.rotor, parts };
    }
    set(p) { this.p = p; this.b = this.base(...p); this.bl = this.br = this.b; }
    /* na vsak korak zraka: hitrost pri kupoli, pri konicah in pri pilotu */
    sample(xs, pilot) {
      const L = this.base(...xs[0]), C = this.base(...xs[6]), R = this.base(...xs[11]), out = [];
      this.b = this.base(...pilot);
      for (let i = 0; i < 12; i++) {
        const k = i / 11, a = k < .5 ? L : C, b = k < .5 ? C : R, m = k < .5 ? k * 2 : k * 2 - 1, A = a.a + (b.a - a.a) * m, n = this.noise(xs[i], A);
        out.push([0, 1, 2].map(j => a.v[j] + (b.v[j] - a.v[j]) * m + n[j]));
      }
      const n = this.noise(pilot, this.b.a); this.pilot = [0, 1, 2].map(j => this.b.v[j] + n[j]); this.wing = out; this.amp = C.a; const p = [L, C, R].sort((a, b) => b.a - a.a)[0].parts; this.why = p.rotor > Math.max(p.steber, p.ozadje) ? 'rotor' : p.steber > p.ozadje ? 'steber' : 'ozadje'; return out;
    }
    noise(p, A) {
      const x = p[0] - this.d[0] * this.wind * this.t, y = p[1] - this.d[1] * this.wind * this.t, z = p[2] * 1.3, t = this.t, s = Math.sin;
      const o = (f, k) => s(x * f + k + 1.7 * s(y * f * .83 + k * 2.1 + t * .11)) * s(y * f * 1.1 - z * f * .9 + k * 1.3 + 1.3 * s(x * f * .71 - k));
      A *= this.calm ?? 1; const env = .55 + 1.1 * Math.pow(.5 + .5 * o(.021, 5.2), 2);
      const w = 1.0 * o(.05, 1.1) + .75 * o(.125, 3.3) + .45 * o(.31, 7.9), u = .8 * o(.06, 9.4) + .5 * o(.17, 2.2), v = .8 * o(.055, 4.7) + .5 * o(.19, 6.1);
      return [u * A * env, v * A * env, w * A * env * 1.5];
    }
  }
  root.W = { setBase, at, height, isLake, forest, steep, AIR, Air, rnd, use, bil, local, azimuth, windDir, wind0 };
  for (const [k, f] of Object.entries({ S: () => S, X0: () => X0, Y0: () => Y0, NX: () => NX, NY: () => NY, START: () => START, LAND: () => LAND, LAKE: () => LAKE, TH: () => TH, BASE: () => BASE, SUN: () => SUN, DRIFT: () => DRIFT, ROADS: () => ROADS, RIVERS: () => RIVERS, site: () => site, FAR: () => FAR })) Object.defineProperty(root.W, k, { get: f });
})(typeof window === 'undefined' ? globalThis : window);
