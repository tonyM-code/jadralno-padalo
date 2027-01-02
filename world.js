/* Teren in zrak. Brez podatkov nastane izmišljena dolina, s podatki iz kraji/*.json pa pravi relief. Izmišljena dolina: z južnim grebenom, termika, pobočni vzgornik, turbulenca. */
(function (root) {
  const { clamp, sstep } = PG; let S = 50, X0 = -4500, Y0 = -3600, NX = 180, NY = 156, site = null, FAR = null, SUN = [-.75, -.5, .62];
  let LAKE2 = null, LAND = { x: 350, y: -650 }, LAKE = { x: -1750, y: -700, r: 560, z: 372 }, BASE = 2150;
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
  let GR = null; /* podrobni bloki velikega zemljevida */
  let H = new Float32Array((NX + 1) * (NY + 1));
  for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) H[j * (NX + 1) + i] = raw(X0 + i * S, Y0 + j * S);
  const at = (i, j) => H[clamp(j, 0, NY) * (NX + 1) + clamp(i, 0, NX)];
  const bil = (g, x, y) => { const u = clamp((x - g.x) / g.S, 0, g.n - .001), v = clamp((y - g.y) / g.S, 0, g.n - .001), i = u | 0, j = v | 0, a = u - i, b = v - j, r = g.h[j], q = g.h[j + 1]; return (r[i] * (1 - a) + r[i + 1] * a) * (1 - b) + (q[i] * (1 - a) + q[i + 1] * a) * b; };
  /* otok sredi jezera: gladka kopa z obzidanim bregom, ista oblika za izris, trke in drevje */
  const otokH = (e, j) => { const o = site.otok, q = Math.abs(j) / o.b; if (q >= 1) return -9; const u = Math.abs(e) / (o.a * Math.pow(1 - q * q, .8)); if (u >= 1) return -9; const S = (a, t) => { t = Math.min(1, Math.max(0, t / a)); return t * t * (3 - 2 * t); }; return 1 + o.h * S(.42, 1 - u) * S(.5, 1 - q); };
  /* Polica s previsnim robom (site.rob): mreža višin ima korak 45 m in takega štarta ne ujame, zato ima okolica štarta svojo gosto mrežo. Na njenem robu je sprememba nič. */
  let FINE = null;
  const robZ = (x, d) => { const r = site.rob, n = height(x, -d), a = Math.abs(x), wx = 1 - sstep(r.w + 6, 74, a), d0 = r.d - (r.k ?? .006) * x * x + 1.5 * Math.sin(x / 6.3 + .8) + .7 * Math.sin(x / 2.9), pol = q => r.z + site.rz0 - r.n * q + .12 * Math.sin(x / 4 + q / 7);
    const top = q => { const b = sstep(-19, -70, q); return pol(q) * (1 - b) + n * b; }; let z;
    if (d <= d0) z = top(d) - .5 * sstep(d0 - 3, d0, d); else { const q = clamp((d - d0) / r.f, 0, 1), sp = n - r.v * (1 - sstep(r.d + r.f, 132, d)), t = top(d0) - .5; z = t + (sp - t) * Math.min(1, q * 1.06 - .06 * Math.sin(q * 3.14)) + Math.sin(q * 3.14) * (2.2 * Math.sin(x / 4.1 + 1.3 * Math.sin(x / 9)) + 1.5 * Math.sin(x / 1.7 + d / 3) + 1.6 * Math.sin(q * 19 + Math.sin(x / 5) * 1.6)); }
    return (z - n) * wx * sstep(135, 118, d); };
  function fino() { FINE = null; if (!site?.rob) return; site.rz0 = height(0, 0); const rb = v => Math.ceil(v / S) * S, s = S === 32 || S === 40 ? 1.6 : 1.5, x0 = -rb(90), y0 = -rb(135), n = Math.round(-2 * x0 / s), m = Math.round((rb(90) - y0) / s), h = new Float32Array((n + 1) * (m + 1)), dz = new Float32Array((n + 1) * (m + 1)); for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const x = x0 + i * s, y = y0 + j * s, o = j * (n + 1) + i; dz[o] = robZ(x, -y); h[o] = height(x, y) + dz[o]; } FINE = { s, x0, y0, n, m, h, dz, rob: site.rob.d }; }
  const vF = (x, y) => FINE && x > FINE.x0 && y > FINE.y0 && x < FINE.x0 + FINE.n * FINE.s && y < FINE.y0 + FINE.m * FINE.s;
  const stena = (x, y) => vF(x, y) && Math.hypot(height(x + 1.5, y) - height(x - 1.5, y), height(x, y + 1.5) - height(x, y - 1.5)) > 3.1; // skala: brez dreves in trave
  let SPL = null; const naSpl = (x, y) => { if (SPL === null) return false; const u = x - SPL.x, v = y - SPL.y; return SPL.k ? Math.abs(u * SPL.k[0] + v * SPL.k[1]) < SPL.r && Math.abs(v * SPL.k[0] - u * SPL.k[1]) < SPL.b : Math.abs(u) < SPL.r && Math.abs(v) < SPL.r; }; // k: smer čolna, b: polovica širine
  function height(x, y) {
    if (SPL !== null && naSpl(x, y)) return LAKE.z + SPL.h;
    if (vF(x, y)) { const F = FINE, u = (x - F.x0) / F.s, v = (y - F.y0) / F.s, i = u | 0, j = v | 0, a = u - i, b = v - j, o = j * (F.n + 1) + i, h = F.h, q = o + F.n + 1; return a + b < 1 ? h[o] + (h[o + 1] - h[o]) * a + (h[q] - h[o]) * b : h[q + 1] + (h[q] - h[q + 1]) * (1 - a) + (h[o + 1] - h[q + 1]) * (1 - b); }
    if (site?.otok) { const o = site.otok, dx = x - o.x, dy = y - o.y; if (dx * dx + dy * dy < o.b * o.b) { const c = Math.cos(o.t), s = Math.sin(o.t), h = otokH(c * dx + s * dy, s * dx - c * dy); if (h > 0) return (o.z ?? LAKE.z) + h; } }
    if (FAR && (x < X0 || y < Y0 || x > X0 + NX * S || y > Y0 + NY * S)) return bil(FAR, x, y) - 40;
    const u = clamp((x - X0) / S, 0, NX - .001), v = clamp((y - Y0) / S, 0, NY - .001), i = u | 0, j = v | 0, a = u - i, b = v - j;
    const h00 = at(i, j), h10 = at(i + 1, j), h01 = at(i, j + 1), h11 = at(i + 1, j + 1);
    return Math.max(a + b < 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b), LAKE.z * (Math.hypot(x - LAKE.x, y - LAKE.y) < LR ? 1 : 0), LAKE2 !== null && Math.hypot(x - LAKE2.x, y - LAKE2.y) < LAKE2.r ? LAKE2.z : -999);
  }
  const jezZ = (x, y) => LAKE2 !== null && Math.hypot(x - LAKE2.x, y - LAKE2.y) < LAKE2.r ? LAKE2.z : LAKE.z; /* drugo jezero na skupnem zemljevidu (Bohinj in Bled) */
  const isLake = (x, y) => LAKE2 !== null && Math.hypot(x - LAKE2.x, y - LAKE2.y) < LAKE2.r && height(x, y) <= LAKE2.z + .01 || Math.hypot(x - LAKE.x, (y - LAKE.y)) < LR && (naSpl(x, y) || height(x, y) <= LAKE.z + .01);
  // vzletišče: na južnem pobočju pri x=0, kjer je naklon približno 25°
  let START = { x: 0, y: 1700 };
  while (START.y > 600) { START.y -= 5; if ((height(0, START.y + 25) - height(0, START.y - 50)) / 75 > .46) break; }
  /* polja in gozd s posnetkov: mnogokotniki v lokalnih osnicah, goz ima prednost pred cis */
  const vP = (x, y, P) => { const b = P.b ??= [Math.min(...P.map(q => q[0])), Math.max(...P.map(q => q[0])), Math.min(...P.map(q => q[1])), Math.max(...P.map(q => q[1]))]; if (x < b[0] || x > b[1] || y < b[2] || y > b[3]) return false; let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > y) !== (P[j][1] > y) && x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; };
  const kazP = L => { if (L.ix) return L.ix; const M = new Map(); for (const P of L) { vP(1e9, 1e9, P); const b = P.b; for (let j = Math.floor(b[2] / 300); j <= Math.floor(b[3] / 300); j++) for (let i = Math.floor(b[0] / 300); i <= Math.floor(b[1] / 300); i++) { const k = (i + 500) * 1000 + j + 500, q = M.get(k); q ? q.push(P) : M.set(k, [P]); } } Object.defineProperty(L, 'ix', { value: M }); return M; }, vL = (x, y, L) => { const q = kazP(L).get((Math.floor(x / 300) + 500) * 1000 + Math.floor(y / 300) + 500); if (q) for (const P of q) if (vP(x, y, P)) return true; return false; };
  const steep = (x, y) => Math.hypot(height(x + 45, y) - height(x - 45, y), height(x, y + 45) - height(x, y - 45)) / 90;
  /* poseka pod štartom: samo toliko, da varno odletiš čez krošnje, z nepravilnim robom; jasa ob pristanku enako */
  let POS = null, CLR = 0;
  const natr = (x, y) => !!site?.travnik && vP(x, y, site.travnik), trata = (x, y) => natr(x, y) || !!site?.urb && vL(x, y, site.urb);
  const poseka = (x, y) => { if (site.jase) { const u = x + 2.4 * Math.sin(y / 9), v = y + 2.4 * Math.sin(x / 8); const j = site.jase.some(P => vP(u, v, P)) && !site.luk?.some(P => vP(u, v, P)); if (j || !site.pos) return j; } if (y > 60 || y < -POS.L - 25 || Math.abs(x) > POS.a * 1.25) return false; const q = Math.pow(Math.abs(x + 6 * Math.sin(y / 31)) / POS.a, 2.3) + Math.pow(Math.abs(y - POS.c) / POS.b, 2.3); return q < 1 + .16 * Math.sin(x / 13 + y / 19) + .12 * Math.sin(y / 11 - x / 23) || (Math.abs(x) < 24 && y < 26 && y > -POS.L * .8); };
  const pristJ = (x, y) => { if (site.travnik) return natr(x, y); const dx = x - LAND.x, dy = y - LAND.y, d = Math.hypot(dx, dy); if (d > CLR * 1.2) return false; const a = Math.atan2(dy, dx); return d < CLR * (1 + .1 * Math.sin(3 * a + 1) + .07 * Math.sin(7 * a)); };
  function merPoseko() { CLR = site.clr > 200 ? 190 : site.clr > 150 ? 120 : site.clr; let L = 185; const z0 = height(0, -35) + 1; for (let d = 45; d < site.cor; d += 5) for (const x of [-14, 0, 14]) if (z0 - (d - 35) / 6.5 - height(x, -d) < 17) L = Math.max(L, d + 12); L = Math.min(L, site.cor); POS = { L, a: clamp(L * .31, 46, 60), b: (L + 40) / 2, c: (40 - L) / 2 }; }
  const JEL = { 'Dražgoška gora': -1900, 'Dražgoše, spodnji štart': -1700, Ratitovec: 500 }; /* Jelovica: planota severno od roba je skoraj v celoti gozd, trava je šele na Ratitovcu; število je južna meja v merah kraja */
  let UKA = null; /* Ukanc: dolina Savice je gozdnata */
  /* smučišče z znanimi progami: po progah in pod žičnicami ni gozda; celice po 9 m, da je poizvedba hitra */
  let PRG = null, prgS = null; const naProgi = (x, y) => { const q = site?.smuk; if (!q?.sir) return false; if (prgS !== q) { prgS = q; PRG = new Set(); const d = (x, y, r) => { for (let i = -r; i <= r; i += 6) for (let j = -r; j <= r; j += 6) if (i * i + j * j <= r * r) PRG.add(Math.round((x + i) / 9) * 4001 + Math.round((y + j) / 9)); }, L = (P, r) => { for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, e] = P[i], n = Math.ceil(Math.hypot(c - a, e - b) / 9); for (let k = 0; k <= n; k++) d(a + (c - a) * k / n, b + (e - b) * k / n, r); } }; for (const P of q.proge) L(P, q.sir); for (const P of [...q.sed, ...q.vlek, ...q.gon || []]) L(P, 9); for (const P of [...q.sed, ...q.gon || []]) for (const p of P) d(p[0], p[1], 30); } return PRG.has(Math.round(x / 9) * 4001 + Math.round(y / 9)); };
  function forest(x, y) {
    if (site?.smuk?.sir && naProgi(x, y)) return false;
    if (LAKE2 !== null && Math.abs(x) + Math.abs(y) > 1300 && Math.hypot(x - LAND.x, y - LAND.y) > 700) { /* meje gozda niso ravne črte */ const a = sum2(x / 210, y / 210) - .5, b = sum2(x / 210 + 31, y / 210 + 17) - .5, c = sum2(x / 52 + 5, y / 52) - .5, d = sum2(x / 52, y / 52 + 9) - .5; x += 150 * a + 46 * c; y += 150 * b + 46 * d; }
    if (isLake(x, y) || stena(x, y) || site?.vrh && Math.hypot(x - LAND.x, y - LAND.y) < site.vrh * (1 + .06 * Math.sin(5 * Math.atan2(y - LAND.y, x - LAND.x)))) return false; // vrh: jasa na cilju naloge dneva
    if (site?.jasa) { // jasa po posnetku: znotraj je trava, tik ob njej gozd
      const f = -y, ed = E => { let i = 1; while (i < E.length - 1 && E[i][0] < f) i++; const [a, p] = E[i - 1], [b, q] = E[i]; return p + (q - p) * clamp((f - a) / (b - a), 0, 1); };
      if (f > -28 && f < 410 && x < ed(site.jasa.L) && x > ed(site.jasa.R)) return false;
      if (f > -170 && ((f < 400 && x < 0 && x > -230) || (f < 190 && x > -230 && x < 260))) return true;
      if (f > 0 && f < 640 && x > -60 && x < 420) return false;
    }
    if (site?.cis) { if (Math.hypot(x - LAND.x, y - LAND.y) > 70 && !poseka(x, y)) if (vL(x, y, site.goz)) return true; if (vL(x, y, site.cis)) return false; if (site.okolG && !poseka(x, y)) for (const P of site.okolG) if (vP(x, y, P)) return true; }
    if (site) { // gozd raste na strminah in v grapah, travniki so na položnem in nad gozdno mejo
      if (poseka(x, y) || pristJ(x, y)) return false;
      const h = height(x, y), n = Math.sin(x / 170 + 2 * Math.sin(y / 330)) + Math.sin(y / 150 + 1.7 * Math.sin(x / 270)) + .6 * Math.sin(x / 61 - y / 83);
      if (LAKE2 !== null) { UKA ??= site.towns.find(t => t[0] === 'Ukanc') || [0, 1e7, 1e7]; return .3 * n + 1.25 * sstep(.14, .42, steep(x, y)) + .66 * sstep(4300, 2300, Math.hypot(x - UKA[1], y - UKA[2])) - 1.7 * sstep(1520, 1740, h + 60 * n) > .42; }
      const jl = JEL[site.name]; if (jl !== undefined && y > jl && h > 860) return h + 110 * (sum2(x / 190, y / 190) - .5) + 60 * (sum2(x / 47, y / 47) - .5) < 1500 && sum2(x / 240 + 11, y / 240 + 4) < .9 - .5 * sstep(1400, 1500, h);
      return .3 * n + 1.25 * sstep(.14, .42, steep(x, y)) - 1.7 * sstep(1380, 1560, h) > .42;
    }
    if (Math.hypot(x - START.x, (y - START.y) * .55) < 170 || Math.hypot(x - LAND.x, y - LAND.y) < 520 || isLake(x, y)) return false;
    const h = height(x, y), n = Math.sin(x / 210 + 2 * Math.sin(y / 390)) + Math.sin(y / 180 + 1.7 * Math.sin(x / 330));
    return n > (h > 1080 ? 1.2 : h > 460 ? -.35 : 1.0);
  }
  /* gola apnenčasta pobočja nad Vipavsko dolino: pasovi in krpe skale na strmih prisojnih legah; vzgon še vedno računa z gozdom (forest) */
  const kocka = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); }, sum2 = (x, y) => { const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b); return (kocka(i, j) * (1 - u) + kocka(i + 1, j) * u) * (1 - v) + (kocka(i, j + 1) * (1 - u) + kocka(i + 1, j + 1) * u) * v; };
  const KRAS = { Kovk: .655, Lijak: .69 };
  function skale(x, y) { if (LAKE2 !== null) { const h = height(x, y); if (h < 1950 && h > LAKE.z + 12) { /* stene nad jezerom: svetla rebra in grape med gozdom, robovi so raztrgani */ const s = Math.hypot(height(x + 170, y) - height(x - 170, y), height(x, y + 170) - height(x, y - 170)) / 340, n = .55 * sum2(x / 95 + y / 160 + 3, y / 110 - x / 170) + .3 * sum2(x / 31 - y / 50, y / 36 + x / 55 + 8) + .15 * sum2(x / 12, y / 12), v = site.skala && s > .3 && vL(x + 170 * (sum2(x / 120 + 7, y / 120) - .5) + 60 * (sum2(x / 28, y / 28 + 3) - .5), y + 170 * (sum2(x / 120, y / 120 + 11) - .5) + 60 * (sum2(x / 28 + 5, y / 28) - .5), site.skala); return s + (n - .5) * 1.5 > (v ? .72 : 1.08); } if (h > 1950 && h + 90 * Math.sin(x / 47 + 2 * Math.sin(y / 71)) + 70 * Math.sin(y / 39 + x / 93) > 2130) return true; } if (site?.skala && !KRAS[site.name]) return steep(x, y) > .4 && vL(x, y, site.skala); if (!KRAS[site?.name] || Math.abs(x) < 34 && y > -38 && y < 60) return false; const gx = height(x + 45, y) - height(x - 45, y), gy = height(x, y + 45) - height(x, y - 45), s = Math.hypot(gx, gy) / 90; if (site.skala && s > .22 && vL(x, y, site.skala)) return true; if (s < .36 || gy < -.25 * Math.abs(gx) || Math.hypot(x - LAND.x, y - LAND.y) < 200) return false;
    const h = height(x, y), z0 = height(0, 0), n = .36 * sum2(x / 62 + 9, h / 21 + y / 210) + .4 * sum2(x / 23 + h / 60, y / 19 + 40) + .24 * sum2(x / 170 + 3, y / 140 + 7); return n > (KRAS[site.name]) - .17 * sstep(.4, .85, s) - .07 * sstep(z0 - 330, z0 - 60, h); }
  const gozdV = (x, y) => forest(x, y) && !skale(x, y);
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let TH = [[180, 780, 3.2, 0], [-520, 1080, 2.8, 2], [760, 1000, 3.4, 4], [250, -250, 2.2, 1]].map(a => ({ x: a[0], y: a[1], s: a[2], ph: a[3] }));
  for (let i = 0; i < 16; i++) TH.push({ x: -4000 + rnd() * 8000, y: -2400 + rnd() * 4200, s: 1.6 + rnd() * 2.8, ph: rnd() * 6.3 });
  for (const t of TH) { t.g = height(t.x, t.y); t.r = 96 + rnd() * 52; t.k = .07; t.per = 95 + rnd() * 60; }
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
  /* velik zemljevid (site.k4): ob grebenu ima vse točke, drugod samo vsako četrto; vmesne ležijo na ravni ploskvi, zato izris in višina sovpadata brez rež */
  function redko(k) { const n = NX + 1, bx = NX / k, by = NY / k; GR = { k, n: bx, b: new Uint8Array(bx * by) }; for (let q = 0; q < by; q++) for (let p = 0; p < bx; p++) { const o = q * k * n + p * k; GR.b[q * bx + p] = H[(q * k + 1) * n + p * k + 1] ? 1 : 0; if (GR.b[q * bx + p]) continue; const a = H[o], b = H[o + k], c = H[o + k * n], e = H[o + k * n + k]; for (let j = 0; j <= k; j++) for (let i = 0; i <= k; i++) { const s = o + j * n + i, u = i / k, v = j / k; if (!H[s]) H[s] = u + v < 1 ? a + (b - a) * u + (c - a) * v : e + (c - e) * (1 - u) + (b - e) * (1 - v); } } }
  const grobo = (i, j) => { if (!GR) return false; const p = Math.floor(i / GR.k), q = Math.floor(j / GR.k); return p >= 0 && q >= 0 && p < GR.n && q < NY / GR.k && !GR.b[q * GR.n + p]; };
  const odG = (x, y) => { let m = 1e9; const G = site.greb; for (let i = 1; i < G.length; i++) { const [a, b] = G[i - 1], [u, v] = G[i], k = clamp(((x - a) * (u - a) + (y - b) * (v - b)) / ((u - a) ** 2 + (v - b) ** 2), 0, 1); m = Math.min(m, Math.hypot(x - a - (u - a) * k, y - b - (v - b) * k)); } return m; }; // razdalja do grebena
  const naG = (t, d) => { const G = site.greb, f = clamp(t, 0, .9999) * (G.length - 1), i = f | 0, a = f - i, [x, y] = G[i], [u, v] = G[i + 1], l = Math.hypot(u - x, v - y); return [x + (u - x) * a - (v - y) / l * d, y + (v - y) * a + (u - x) / l * d]; }; // točka ob grebenu, d metrov za robom
  const setBase = z => { BASE = z; };
  function use(d) {
    seed = 7; FINE = null; LAKE2 = d?.lake2 || null; UKA = null; if (!d) { LR = 900; site = FAR = null; ({ S, X0, Y0, NX, NY, H, LAND, LAKE, START, TH, BASE, SUN, ROADS, RIVERS } = builtin); return; }
    site = d; ({ S, X0, Y0, NX, NY } = d); H = new Float32Array((NX + 1) * (NY + 1)); d.h.forEach((q, j) => q.forEach((v, i) => H[j * (NX + 1) + i] = v / 10)); GR = null; if (d.k4) redko(d.k4);
    ROADS = d.roads; RIVERS = d.rivers; FAR = { ...d.far, h: d.fh }; LAND = { x: d.land[0], y: d.land[1] }; LR = d.lake ? d.lake.r : 900; LAKE = d.lake ? { x: d.lake.x || 0, y: d.lake.y || 0, r: 1900, z: d.lake.z } : { x: 1e7, y: 1e7, r: 1, z: -999 }; START = { x: 0, y: d.st || 0 }; fino(); merPoseko(); BASE = d.tps.length ? 2750 : clamp(d.z + 950, 1900, 2600);
    const a = d.az * Math.PI / 180, f = [Math.sin(a), Math.cos(a)], w = (e, n) => [-e * f[1] + n * f[0], -(e * f[0] + n * f[1])]; SUN = [...w(-.45, -.78), .62];
    stebri(); dolina();
  }
  /* Dolina ob pristanku: os z najnižjim terenom. Čez dan po njej navzgor piha dolinik, zjutraj in ponoči se zrak počasi steka navzdol. */
  let DOL = { u: [0, 1], k: 0, f: 0 };
  function dolina(az) {
    const f = height(LAND.x, LAND.y), sr = (a, q0, q1) => { let m = 0, n = 0; for (let q = q0; q <= q1; q += 300) { m += height(LAND.x + Math.cos(a) * q, LAND.y + Math.sin(a) * q); n++; } return m / n; }; let naj = 1e9, os = 0;
    for (let i = 0; i < 18; i++) { const a = i * Math.PI / 18, m = sr(a, 700, 2500) + sr(a + Math.PI, 700, 2500); if (m < naj) { naj = m; os = a; } }
    const p = sr(os + Math.PI / 2, 700, 2500) + sr(os - Math.PI / 2, 700, 2500), e = sr(os, 1600, 2800) - sr(os + Math.PI, 1600, 2800), a = e >= 0 ? os : os + Math.PI; DOL = { u: az === undefined ? [Math.cos(a), Math.sin(a)] : local(-Math.sin(az * Math.PI / 180), -Math.cos(az * Math.PI / 180)), k: az === undefined ? 0 :  sstep(60, 320, p - naj) * (Math.abs(e) < 10 ? .6 : 1), f };
  }
  /* Kje nastanejo stebri: na prisojnih poljih, na robu gozda in na grebenčkih. Nad velikim poljem je steber širok in miren, ob robu gozda
     je ozek in se trga v mehurje (t.bal), ki se dvigajo drug za drugim. s je smer proti soncu, zato so zjutraj drugje kot popoldne. */
  function stebri(s = SUN) {
    const d = site; if (!d) return; seed = 7; const xc = d.tps.length > 0, many = clamp(Math.round(36 * NX * NY * S * S / 89e6), 36, 95) - (d.greb ? 7 : 0) + (xc ? 45 : 0), legs = [[0, 0], ...d.tps.map(t => [t[1], t[2]]), [LAND.x, LAND.y]];
    const leg = (x, y) => { let m = 1e9; for (let i = 1; i < legs.length; i++) { const [a, b] = legs[i - 1], [u, v] = legs[i], k = clamp(((x - a) * (u - a) + (y - b) * (v - b)) / ((u - a) ** 2 + (v - b) ** 2), 0, 1); m = Math.min(m, Math.hypot(x - a - (u - a) * k, y - b - (v - b) * k)); } return m; };
    const oceni = (x, y) => {
      if (isLake(x, y)) return null; const e = height(x + 90, y), z = height(x - 90, y), n = height(x, y + 90), j = height(x, y - 90), gx = (e - z) / 180, gy = (n - j) / 180, l = Math.hypot(gx, gy, 1), F = forest(x, y);
      let o = 0; for (let k = 0; k < 8; k++) if (!forest(x + 95 * Math.cos(k * .785), y + 95 * Math.sin(k * .785))) o += .125; // delež odprtega okoli točke
      const rob = F ? 0 : clamp(1 - Math.abs(o - .6) / .35, 0, 1), greben = clamp((height(x, y) - (e + z + n + j) / 4) / 14, 0, 1);
      return { q: (-gx * s[0] - gy * s[1] + s[2]) / l + (F ? -.25 : .36 * o) + .14 * rob + .14 * greben, o, rob, x, y };
    };
    TH = []; const c = [], gb = !!d.greb; for (let i = 0; i < (gb ? 3400 : 2600); i++) { const mm = gb && i % 5 < 3 ? naG(rnd(), 500 - 2500 * rnd()) : gb ? i % 5 === 3 ? [LAND.x + (rnd() - .5) * 7000, LAND.y + (rnd() - .5) * 6000] : [d.drugi[2] + (rnd() - .5) * 7000, d.drugi[3] + (rnd() - .5) * 6000] : [X0 + 500 + rnd() * (NX * S - 1000), Y0 + 500 + rnd() * (NY * S - 1000)], p = oceni(...mm), r = rnd(); if (p && gb) p.q += .22 * clamp(1 - odG(p.x, p.y) / 1500, 0, 1); if (!p || Math.hypot(p.x - LAND.x, p.y - LAND.y) < 380) continue; p.q += .12 * r - (xc ? .5 * sstep(1200, 3600, leg(p.x, p.y)) : gb ? 0 : Math.hypot(p.x, p.y) / 60000); c.push(p); }
    if (!d.lake || d.lake.x !== undefined) for (const [x, y] of [[190, -430], [-250, -600], ...(d.v2 ? [[d.v2[0] + 180, d.v2[1] - 420], [d.v2[0] - 230, d.v2[1] - 560]] : [])]) { let b = null; for (let i = 0; i < 40; i++) { const a = rnd() * 6.283, r = 130 * Math.sqrt(rnd()), p = oceni(x + r * Math.cos(a), y + r * Math.sin(a)); if (p && (!b || p.q > b.q)) b = p; } TH.push(b || { x, y, o: 0, rob: 0 }); }
    const dom = TH.length; c.sort((p, q) => q.q - p.q); for (const p of c) if (TH.length < many && TH.every(t => Math.hypot(t.x - p.x, t.y - p.y) > 620)) TH.push(p);
    TH.forEach((t, i) => {
      const hisni = i < dom, a = rnd(), b = rnd(), m = rnd(); t.g = height(t.x, t.y); t.k = .035; t.ph = hisni ? .6 + i * Math.PI : rnd() * 6.3; t.per = hisni ? 260 : 170 + rnd() * 100; // hišna stebra pred štartom se izmenjujeta, eden je vedno živ
      if (hisni) { t.s = 2.6 + a * .8; t.r = 100 + b * 34; }
      else if (t.rob > .4 && m < .45) { t.s = 2.4 + a * 2.2; t.r = 58 + b * 24; t.k = .028; }
      else if (t.o > .6 && m > .6) { t.s = 1.7 + a * 1.5; t.r = 170 + b * 80; t.k = .045; }
      else { t.s = 1.8 + a * 2.6; t.r = 76 + b * 64; }
      if (xc) t.s *= 1.35; if (t.r < 83 && t.k === .028) { const v = 1.1 + t.s * .45; t.bal = { v, l: 240 + rnd() * 130, g: (620 + rnd() * 300) / v }; } t.k *= 2; t.r = Math.max(t.r, Math.min(t.r * 2, Math.hypot(t.x - LAND.x, t.y - LAND.y) - 240)); /* dvakrat širši stebri, da jih je lažje ujeti; pristanek ostane miren */ // hitrost dviganja, dolžina in razmik v sekundah
    });
  }
  /* smer, od koder piha (stopinje od severa), v lokalne osi terena; 'auto' piha naravnost na štart */
  const azimuth = () => site ? site.az : 180;
  const local = (e, n) => { const a = azimuth() * Math.PI / 180, f = [Math.sin(a), Math.cos(a)]; return [-e * f[1] + n * f[0], -(e * f[0] + n * f[1])]; };
  const DRIFT = .2; // koliko veter nagne steber (m na m višine pri 1 m/s)
  const windDir = from => from === 'auto' || from === undefined ? [0, 1] : local(-Math.sin(from * Math.PI / 180), -Math.cos(from * Math.PI / 180));
  const wind0 = k => AIR[k].wind * (site?.tps.length ? .65 : 1); // običajna moč vetra za ta zrak
  /* del dneva: th stebri, turb mirnost, dol dolinik (m/s, navzgor po dolini), mehko večerni vzgornik nad vso dolino, w moč vetra */
  const DEL = { jutro: { th: .5, turb: .5, dol: -1, mehko: 0, w: .6 }, dan: { th: 1, turb: 1, dol: 2.3, mehko: 0, w: 1 }, zlata: { th: .5, turb: .45, dol: .8, mehko: 1.25, w: .75 } };
  const URA = [[8, .35, .4, -1, 0], [9, .5, .5, -1, 0], [10.5, .8, .8, .3, 0], [12, .95, .95, 1.6, 0], [13, 1, 1, 2.3, 0], [14.5, 1.08, 1.1, 3.1, 0], [16, 1, 1, 3.3, .2], [17.5, .75, .7, 2.2, .8], [18.5, .5, .45, .8, 1.25], [19.5, .2, .3, -.3, .8], [20.5, .05, .25, -.8, .2]]; // ura, stebri, nemir, dolinik v m/s, mehko večerno dviganje
  class Air {
    constructor(k, from, ms, del, dolinik) { Object.assign(this, AIR[k]); this.raz = 0; this.gu = 0; this.dol = this.mehko = 0; this.nev = null; this.dolinik = !!dolinik; { const q = DEL[del]; if (q && site) { this.th *= q.th; this.turb *= q.turb; this.mehko = q.mehko * { miren: .75, termika: 1, mocan: 1.1 }[k]; if (dolinik) this.dol = q.dol * DOL.k * { miren: .7, termika: 1, mocan: 1.35 }[k]; } } this.wind = ms ?? wind0(k); this.key = k; this.d = windDir(from); this.from = from === 'auto' || from === undefined ? azimuth() : from; this.t = 0; this.set([0, 0, 1000]); }
    /* ura dneva: čez dan stebri in dolinik rastejo, proti večeru popustijo; na začetku se ujema z izbranim delom dneva */
    ura(h, k = 1) { const q = URA; let i = 0; while (i < q.length - 2 && q[i + 1][0] < h) i++; const a = q[i], b = q[i + 1], f = clamp((h - a[0]) / (b[0] - a[0]), 0, 1), v = j => a[j] + (b[j] - a[j]) * f, A = AIR[this.key]; if (!site) return; this.th = A.th * v(1) * k; this.turb = A.turb * v(2); if (this.dolinik) this.dol = v(3) * DOL.k * { miren: .7, termika: 1, mocan: 1.35 }[this.key]; this.mehko = v(4) * { miren: .75, termika: 1, mocan: 1.1 }[this.key]; }
    /* sunki: nalet vetra hitro naraste in počasneje popusti; potuje z vetrom, zato najprej zadene tisto, kar je bliže vetru */
    sunek(x, y, T = this.t) { if (!this.gu) return 0; const [a, b] = this.d, s = T - (x * a + y * b) / Math.max(5, this.wind + 2) + 4 * Math.sin((y * a - x * b) / 420), P = 19, i = Math.floor(s / P); let o = 0; for (let j = i - 1; j <= i; j++) { const f = (s - j * P - 8 * kocka(j, 7)) / (6 + 5 * kocka(j, 13)); if (f > 0 && f < 1) o = Math.max(o, (.35 + .65 * kocka(j, 21)) * (f < .35 ? sstep(0, .35, f) : 1 - sstep(.35, 1, f))); } return o * this.gu; }
    life(t, T = this.t) { if (t.vedno) return 1; if (t.bal) return .8 + .2 * Math.sin(T / t.per + t.ph); return clamp((site && site.tps.length ? .85 + .4 * Math.sin(T / t.per + t.ph) : .62 + .55 * Math.sin(T / t.per + t.ph)), 0, 1); }
    rast(t) { return Math.cos(this.t / t.per + t.ph) * (t.bal ? .3 : 1); } // nad nič: oblak raste, pod nič: razpada
    /* nevihta: pred njo se dviguje topel zrak, izpod nje teče hladen sunkovit veter, v dežju zrak pada */
    vihar(x, y, z, agl, o) { const n = this.nev, X = x - n.x, Y = y - n.y, r = Math.hypot(X, Y) || 1; if (r > 5200 || !n.m) return; const s = sstep(4500, 2900, r) * n.m, t = this.t, G = 12.5 * s * (.3 + .7 * sstep(200, 1100, r)) * (.5 + .5 * sstep(0, 60, agl)) * (1 - .55 * sstep(900, 1900, agl)) * (.74 + .3 * Math.sin(t * .47 + r / 210) * Math.sin(t * .19 + 1)); o.v[0] += X / r * G; o.v[1] += Y / r * G; o.v[2] += n.m * (4.6 * sstep(3300, 1900, r) * sstep(120, 800, agl) * sstep(900, 1500, r) * (1 - sstep(BASE + 100, BASE + 500, z)) - 6 * sstep(1150, 500, r) * sstep(10, 120, agl)); const a = s * .95 + n.m * .7 * sstep(1900, 900, r); o.parts.ozadje += a; o.a += a; } // XC je dober dan
    /* mehurji ob robu gozda: bal pove, ali je na višini h ta hip mehur (0–1), kosi vrnejo njihova dna in vrhove */
    bal(t, h) { const b = t.bal; if (!b) return 1; const f = (this.t - h / b.v) / b.g + t.ph / 6.3, u = (f - Math.floor(f)) * b.g * b.v / b.l; return u < 1 ? sstep(0, .2, u) * (1 - sstep(.78, 1, u)) : 0; }
    kosi(t) { const H = BASE - t.g, b = t.bal, o = []; if (!b) return [[0, H]]; const f = this.t / b.g + t.ph / 6.3, D = b.g * b.v; for (let v = (f - Math.floor(f)) * D; v - b.l < H; v += D) if (v > 25) o.push([Math.max(0, v - b.l), Math.min(H, v)]); return o; }
    base(x, y, z) {                                                  // počasni del vetra
      const g = height(x, y), agl = Math.max(0, z - g), GU = this.sunek(x, y), W = (this.wind + GU) * (.45 + .55 * sstep(0, 70, agl)) * (1 + clamp((z - 600) / 4000, 0, .4));
      const D0 = this.d[0], D1 = this.d[1]; let w = 0, edge = 0, jedro = 0, gor = 0, dol = 0;
      for (const t of TH) {
        const h = z - t.g; if (h < 0) continue;
        const dr = this.wind * h * DRIFT, dx = x - t.x - dr * D0, dy = y - t.y - dr * D1, R = t.r + h * (t.k || .035), e = Math.sqrt(dx * dx + dy * dy) / R; if (e > 2.5) continue; const q = e * e, u = e < 1.304 ? q : (2 * e - 1.304) ** 2; // pas padanja za robom ostane enako širok kot prej
        const A = t.s * this.th * this.life(t) * this.bal(t, h) * sstep(0, 220, h) * (1 - sstep(BASE - 90, BASE + 30, z));
        { const v = A * (1 - u / 1.7) * Math.exp(-.55 * u); if (v > gor) gor = v; else if (v < 0) dol += v; } jedro += Math.min(1, A / 1.5) * Math.exp(-q * q * .6); edge += A * Math.exp(-Math.pow((Math.sqrt(q) - 1.2) / .26, 2)); // širok topel stržen, za robom pada
      }
      w = gor + dol * (1 - .6 * Math.min(1, gor)); // kjer se stebra prekrivata, velja močnejši
      const gr = (height(x + D0 * 80, y + D1 * 80) - height(x - D0 * 80, y - D1 * 80)) / 160, slope = W * clamp(gr, -.9, .9);
      w += slope * Math.exp(-agl / 330) * .85 * sstep(0, 25, agl);
      // rotor: je proti vetru višji teren, za katerim se zrak odtrga in vrtinči?
      let sh = -1; for (const d of [120, 240, 420, 650]) sh = Math.max(sh, (height(x - D0 * d, y - D1 * d) - z) / (d + 60));
      const rot = sstep(-.12, .22, sh) * sstep(1.4, 5.5, this.wind) * sstep(0, 25, agl + 8) * (1 - .7 * (1 - sstep(250, 500, Math.hypot(x - LAND.x, y - LAND.y))));  // dolinsko dno ob pristanku je mirnejše
      const roll = rot * Math.sin(x / 95 + this.t * .21 + 2 * Math.sin(y / 120 - this.t * .3)); w += roll * W * .35 - rot * W * .25;
      const near = this.wind * .05 * (1 - sstep(10, 70, agl));       // trenje ob tleh
      const parts = { ozadje: this.turb * (.16 + .03 * this.wind) + near + .09 * GU, steber: 1.9 * Math.tanh(edge * this.edge / 1.9), rotor: rot * this.rotor * Math.max(1, this.wind / 5.5) };
      const Wh = W * (1 - .7 * rot) * (1 - .6 * Math.min(1, jedro)); // steber vztraja, veter ga le počasi odnaša
      let d0 = 0, d1 = 0; if (this.dol || this.mehko) { const f = z - DOL.f, dno = 1 - sstep(70, 280, g - DOL.f);
        if (this.dol) { const q = this.dol * dno * (1 - sstep(130, 460, f)) * (.5 + .5 * sstep(0, 45, agl)) * sstep(150, 420, Math.hypot(x - START.x, y - START.y)); d0 = DOL.u[0] * q; d1 = DOL.u[1] * q; parts.ozadje += Math.abs(this.dol) * dno * .09 * sstep(110, 240, f) * (1 - sstep(330, 480, f)); } // na meji plasti rahlo strese
        if (this.mehko) w += this.mehko * (.45 + .55 * dno) * sstep(45, 200, agl) * (1 - sstep(600, 950, f)) * (.85 + .15 * Math.sin(x / 310 + this.t / 90) * Math.sin(y / 270)); }
      const o = { v: [D0 * Wh + d0, D1 * Wh + d1, w], a: parts.ozadje + parts.steber + parts.rotor, parts }; if (this.nev) this.vihar(x, y, z, agl, o); return o;
    }
    set(p) { this.p = p; this.b = this.base(...p); this.bl = this.br = this.b; }
    /* na vsak korak zraka: hitrost pri kupoli, pri konicah in pri pilotu */
    sample(xs, pilot) {
      const L = this.base(...xs[0]), C = this.base(...xs[6]), R = this.base(...xs[11]), out = [];
      this.b = this.base(...pilot); this.raz = L.v[2] - R.v[2]; // razlika dviganja med levo in desno konico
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
  root.W = { splav: s => { SPL = s; }, naSpl, DEL, setBase, dolina, stebri, at, height, get poseka() { return POS; }, get fina() { return FINE; }, jasno: (x, y) => !!site && poseka(x, y), stena, natr: trata, otokH, isLake, jezZ, forest: gozdV, skale, grobo, naG, odG, steep, AIR, Air, rnd, use, bil, local, azimuth, windDir, wind0 };
  for (const [k, f] of Object.entries({ S: () => S, X0: () => X0, Y0: () => Y0, NX: () => NX, NY: () => NY, START: () => START, LAND: () => LAND, LAKE: () => LAKE, TH: () => TH, BASE: () => BASE, SUN: () => SUN, DRIFT: () => DRIFT, DOL: () => DOL, ROADS: () => ROADS, RIVERS: () => RIVERS, site: () => site, FAR: () => FAR })) Object.defineProperty(root.W, k, { get: f });
})(typeof window === 'undefined' ? globalThis : window);
