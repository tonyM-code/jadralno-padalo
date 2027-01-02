/* Fizika jadralnega padala. Osi sveta: x vzhod, y sever, z gor. Osi telesa: x naprej, y levo, z gor.
   Kupola je togo telo iz 12 odsekov (vsak ima svoj vpadni kot, tlak in odtrganje toka),
   pilot je ločeno telo, povezuju ju vrvice, ki lahko samo vlečejo. */
(function (root) {
  const D = Math.PI / 180, N = 12, G = 9.81;
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const mul = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = a => Math.hypot(a[0], a[1], a[2]);
  const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
  const sstep = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  // kvaternion [w,x,y,z] -> matrika po vrsticah
  const mat = q => { const [w, x, y, z] = q; return [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y), 2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x), 2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)]; };
  const rot = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
  const inv = (m, v) => [m[0] * v[0] + m[3] * v[1] + m[6] * v[2], m[1] * v[0] + m[4] * v[1] + m[7] * v[2], m[2] * v[0] + m[5] * v[1] + m[8] * v[2]];
  const spin = (q, w, dt) => { // w v osi telesa
    const [a, b, c, d] = q, h = dt / 2, [x, y, z] = w;
    const r = [a + h * (-b * x - c * y - d * z), b + h * (a * x + c * z - d * y), c + h * (a * y + d * x - b * z), d + h * (a * z + b * y - c * x)];
    const l = Math.hypot(...r); return r.map(k => k / l);
  };

  // ------- nastavitve krila (približno sodobno krilo razreda B, 25 m²) -------
  const P = {
    area: 25, R: 5.65, halfArc: 1.0, lines: 7, xr: -0.36, pilotMass: 95, wingMass: 5,
    m: [12, 12, 28], I: [170, 24, 120], k: 46000, c: 520,
    slope: 4.3, a0: -3 * D, stall: 17 * D, cd0: 0.016, ear: 4.6,
    el: .86, nose: .42, dive: 75, reflex: 0, dRoll: 20, dYaw: 5, sweep: .75, bd1: .06, bd2: .16, collapse: -2.5 * D, open: 1.5 * D, barTravel: 0.16, pilotCdA: 0.36, lineCdA: 0.24
  };

  /* Razredi kril. span = razpetina (m), pitchD/dRoll/dYaw = dušenje, reopen = hitrost odpiranja, gnd = zahtevnost na tleh */
  const TYPES = {
    a: { name: 'A', span: 10.8, cd0: .020, ear: 4.1, pilotCdA: .42, lineCdA: .30, collapse: -10 * D, udar: 5, reopen: 1.6, pitchD: 190, dRoll: 40, dYaw: 15, barTravel: .10, xr: -.375, sweep: .65, gnd: .7, reflex: 0, bd2: .17, area: 26, stick: .55, auto: .30, surge: .8, wrapT: 9 },
    nb: { name: 'Nizki B', span: 11.3, cd0: .016, ear: 4.6, pilotCdA: .36, lineCdA: .24, collapse: -7.6 * D, udar: 6.5, reopen: 1, pitchD: 110, dRoll: 20, dYaw: 5, barTravel: .135, xr: -.36, sweep: .75, gnd: 1, reflex: 0, bd2: .16, area: 25, stick: .85, auto: .09, surge: 1.15, wrapT: .3 },
    b: { name: 'Visoki B', span: 11.4, cd0: .014, ear: 5.2, pilotCdA: .31, lineCdA: .20, collapse: -6.2 * D, udar: 7.5, reopen: .8, pitchD: 90, dRoll: 14, dYaw: 4, barTravel: .14, xr: -.365, sweep: .68, gnd: 1.12, reflex: .8 * D, bd2: .18, area: 24.2, stick: .9, auto: .06, surge: 1.3, wrapT: .26 },
    c: { name: 'C', span: 11.6, cd0: .012, ear: 5.9, pilotCdA: .26, lineCdA: .155, collapse: -4.6 * D, udar: 8.5, reopen: .55, pitchD: 65, dRoll: 8, dYaw: 3, barTravel: .135, xr: -.375, sweep: .55, gnd: 1.28, reflex: 1.6 * D, bd2: .2, area: 23, stick: 1, auto: .03, surge: 1.5, wrapT: .16 },
    d: { name: 'D', span: 11.8, cd0: .0105, ear: 6.7, pilotCdA: .23, lineCdA: .125, collapse: -3.2 * D, udar: 9, reopen: .42, pitchD: 48, dRoll: 4, dYaw: 2, barTravel: .135, xr: -.385, sweep: .45, gnd: 1.45, reflex: 2.4 * D, bd2: .21, area: 21.8, stick: 1, auto: .015, surge: 1.25, wrapT: .1 }
  };
  /* Modeli: podatki (razred, vitkost, celice, vrste vrvic) so pravi, obnašanje pa je izpeljano. Zmogljivost p in zahtevnost z
     tečeta po lestvici razredov (0 = A, 1 = nizki B, 2 = visoki B, 3 = C, 4 = D, nad 4 = CCC), h je dušenje v nagibu, t zahtevnost na tleh. */
  const STEP = ['a', 'nb', 'b', 'c', 'd'].map(k => TYPES[k]), along = (k, x) => { const i = clamp(Math.floor(x), 0, 3), a = STEP[i][k], b = STEP[i + 1][k]; return a + (b - a) * (x - i); };
  const WINGS = [ // ključ, ime, razred, skupina, vitkost, celice, vrste vrvic, p, z, h, t, značaj
    ['moxie', 'Ozone Moxie', 'A', 'A', 4.81, 38, 3, 0, 0, 1, 1, 'Prvo padalo, odpusti skoraj vse.'],
    ['bolero', 'Gin Bolero 7', 'A', 'A', 4.77, 36, 3, 0, 0, 1.25, 1, 'Zelo stabilno, mehke komande.'],
    ['yeti', 'Gin Yeti 6', 'A', 'A', 4.77, 36, 3, .1, .12, .8, .8, 'Lahko, hiter vzlet.'],
    ['kode', 'Niviuk Kode 2 P', 'A', 'A', 4.6, 34, 3, .2, .2, .7, .8, 'Ultralahko, za hike & fly.'],
    ['mana', 'UP Mana', 'A', 'A', 4.9, 33, 3, .15, .1, .85, .85, 'Lahko in preprosto, za hike & fly.'],
    ['alpha', 'Advance Alpha 7', 'A', 'A', 4.8, 38, 3, .15, .05, .95, 1, 'Umirjeno, natančne komande.'],
    ['prion', 'Nova Prion 6', 'A', 'A', 4.9, 35, 3, 0, 0, 1.4, .95, 'Počasno, močno dušeno.'],
    ['magic', 'BGD Magic 2', 'A', 'A', 4.9, 38, 3, .5, .12, .85, .9, 'Varno in zabavno, prijetno v termiki.'],
    ['aonic', 'Nova Aonic 2', 'visoki A', 'A', 5.2, 51, 3, .7, .2, .85, 1, 'Varnost razreda A, zmogljivost skoraj B.'],
    ['atlas', 'Gin Atlas 2', 'nizki B', 'B', 5.21, 47, 3, .85, .75, 1.25, 1, 'Umirjeno, za prve prelete.'],
    ['buzz', 'Ozone Buzz Z7', 'nizki B', 'B', 5.15, 48, 3, 1, .85, 1, 1, 'Uravnoteženo, brez presenečenj.'],
    ['epsilon', 'Advance Epsilon 10', 'nizki B', 'B', 5.14, 47, 3, .95, .8, 1.15, 1, 'Udobno, gladko v termiki.'],
    ['ion', 'Nova Ion 7', 'nizki B', 'B', 5.17, 51, 3, 1.05, .9, .75, 1, 'Vsestransko, okretno.'],
    ['knight', 'Triple Seven Knight 2', 'nizki B', 'B', 5.2, 54, 3, 1.25, 1.1, .65, 1.05, 'Živahno, dobra finesa.'],
    ['beat', 'Phi Beat', 'srednji B', 'B', 5.31, 56, 3, 1.5, 1.35, .8, 1, 'Natančno in uravnoteženo, med nizkim in visokim B.'],
    ['mentor', 'Nova Mentor 7', 'visoki B', 'B', 5.5, 66, 3, 2.1, 1.75, 1.2, 1, 'Učinkovito, stabilno na pospeševalniku.'],
    ['iota', 'Advance Iota DLS', 'visoki B', 'B', 5.6, 59, 3, 1.9, 1.7, 1.4, 1, 'Udobno za dolge prelete.'],
    ['rook', 'Triple Seven Rook 4', 'visoki B', 'B', 5.75, 61, 3, 1.95, 1.85, .55, 1, 'Igrivo, hitro v zavoj.'],
    ['rush', 'Ozone Rush 6', 'visoki B', 'B', 5.7, 62, 3, 2.2, 2, 1, 1, 'Hitro, odlična finesa.'],
    ['ikuma', 'Niviuk Ikuma 3 P', 'visoki B', 'B', 5.7, 62, 3, 2.2, 1.9, 1.05, .9, 'Lahko in zmogljivo, mirno v nagibu. Za prelete in hike & fly.'],
    ['maestro', 'Phi Maestro 3', 'visoki B', 'B', 5.65, 76, 3, 2.3, 2.1, .7, 1, 'Zmogljivo, neposreden odziv.'],
    ['explorer', 'Gin Explorer 2', 'visoki B', 'B', 6.07, 59, 3, 2.4, 2.45, .9, .95, 'Lahko, najzahtevnejši B.'],
    ['delta', 'Ozone Delta 5', 'C', 'C', 6.07, 65, 2, 2.8, 2.55, 1.3, 1, 'Najlažji vstop v C.'],
    ['alpina', 'Ozone Alpina 5', 'C', 'C', 6.07, 65, 2, 2.8, 2.6, 1, .88, 'Lahek dvolinijec, okreten in igriv. Delta za hike & fly.'],
    ['codex', 'Nova Codex', 'C', 'C', 6.1, 65, 2, 2.95, 2.7, 1.2, 1, 'Dostopen dvolinijec.'],
    ['artik7', 'Niviuk Artik 7 P', 'C', 'C', 6.2, 66, 2, 3, 2.8, .95, .9, 'Ultralahko, za hike & fly in dolge prelete.'],
    ['artik', 'Niviuk Artik R 2', 'C', 'C', 6.5, 68, 2, 3.15, 3.05, .7, 1, 'Igrivo, neposredno.'],
    ['photon', 'Ozone Photon', 'C', 'C', 6.5, 71, 2, 3.45, 3.2, 1.3, 1, 'Hitro, gladko, blizu D.'],
    ['griffin', 'Gin Griffin', 'C', 'C', 4.8, 36, 3, 1.2, 1.7, 1.5, .9, 'Lahko mini krilo, hitro in igrivo, za izkušene.', { area: 16, pilotCdA: .33, barTravel: .1, reopen: 1.7, stick: .75, surge: 1.2, pitchD: 80, collapse: -4 * D, m: [12, 12, 27], I: [160, 23, 114] }],
    ['mantra', 'Ozone Mantra M6', 'D', 'D', 6.9, 66, 3, 3.7, 3.6, 1.1, 1, 'Hiter trilinijec, za izkušene.'],
    ['xenon', 'Nova Xenon 3', 'D', 'D', 6.8, 73, 2, 3.9, 3.8, .8, .95, 'Lahko in ostro, za izkušene.'],
    ['zeno', 'Ozone Zeno 2', 'D', 'D', 6.9, 78, 2, 4.15, 4.15, 1, 1, 'Zelo hitro, silovita zapiranja.'],
    ['enzo', 'Ozone Enzo 3', 'CCC', 'CCC', 7.8, 0, 2, 4.6, 4.55, .5, 1, 'Tekmovalno, stalno aktivno pilotiranje.'],
    ['boom', 'Gin Boomerang 12', 'CCC', 'CCC', 7.55, 105, 2, 4.85, 4.8, .55, 1, 'Največja hitrost, najmanj odpuščanja.'],
    ['fgrav', 'Niviuk F-Gravity 2', 'akro', 'Akro', 5.3, 50, 3, 1.2, 1.35, .6, 1.1, 'Večje in mirnejše, za prve akro korake.', { area: 20, pilotCdA: .33, barTravel: .05, reopen: 2.1, stick: .75, surge: 1.05, pitchD: 72, collapse: -6 * D, m: [10, 10, 22], I: [120, 20, 90] }],
    ['fglima', 'Niviuk F-Gravity 2 Lima', 'akro', 'Akro', 5.3, 50, 3, 1.2, 1.35, .6, 1.1, 'Večje in mirnejše, za prve akro korake.', { area: 20, pilotCdA: .33, barTravel: .05, reopen: 2.1, stick: .75, surge: 1.05, pitchD: 72, collapse: -6 * D, m: [10, 10, 22], I: [120, 20, 90] }],
    ['blackout', 'U-Turn Blackout+', 'akro', 'Akro', 5.63, 50, 3, 1.2, 1.5, .45, 1.15, 'Mehke komande, veliko odpusti.', { area: 18.2, pilotCdA: .33, barTravel: .05, reopen: 2.6, stick: .65, surge: 1.08, pitchD: 66, collapse: -5.5 * D, m: [9, 9, 20], I: [108, 18, 82] }],
    ['emilie', 'AirG Emilie Peace 2', 'akro', 'Akro', 5.6, 0, 3, 1.2, 1.6, .38, 1.25, 'Hitro in polno energije, lepo povezuje like.', { area: 17.2, pilotCdA: .33, barTravel: .05, reopen: 2.4, stick: .7, surge: 1.18, pitchD: 60, collapse: -5 * D, m: [9, 9, 20], I: [104, 18, 79] }],
    ['ngrav', 'Niviuk N-Gravity 4', 'akro', 'Akro', 5.6, 49, 3, 1.2, 1.6, .35, 1.25, 'Majhno in divje, narejeno za looping.', { area: 18, pilotCdA: .33, barTravel: .05, reopen: 2.4, stick: .7, surge: 1.15, pitchD: 60, collapse: -5 * D, m: [9, 9, 20], I: [105, 18, 80] }],
    ['ngrav6', 'Niviuk N-Gravity 6', 'akro', 'Akro', 5.5, 49, 3, 1.2, 1.6, .35, 1.25, 'Še manjše in hitrejše, za izkušene akrobate.', { area: 17, pilotCdA: .33, barTravel: .05, reopen: 2.4, stick: .7, surge: 1.15, pitchD: 60, collapse: -5 * D, m: [9, 9, 20], I: [105, 18, 80] }],
    /* starine: el = zaobljenost tlorisa (0 pravokotnik), celR = celice za izris, leto = letnica;  */
    ['randon', 'Ailes de K Randonneuse', 'starina', 'Starine', 2.1, 14, 3, 0, .5, 1.5, 1.7, 'Eno prvih pravih jadralnih padal. Težko ga dvigneš, potem pa bolj pada, kot leti.', { leto: 1985, tez: 1, el: .03, halfArc: .8, area: 23, cd0: .11, ear: 1.8, lineCdA: .8, pilotCdA: .42, bd2: .24, stall: 28 * D, xr: .7, barTravel: 0, sweep: .02, reopen: 1.9, collapse: -5 * D, pitchD: 210, m: [12, 12, 26], I: [115, 28, 85] }]
  ].map(([key, name, cls, group, ar, cells, rows, p, z, h, t, note, extra], i) => {
    const area = along('area', clamp(p, 0, 4.4)), o = { key, name, cls, group, ar, cells, rows, note, z, nr: i + 1, area, span: Math.sqrt(Math.min(ar, 7.3) * area) };
    for (const k of ['cd0', 'ear', 'pilotCdA', 'lineCdA', 'barTravel', 'reflex', 'bd2', 'sweep', 'xr']) o[k] = along(k, p); for (const k of ['collapse', 'udar', 'reopen', 'pitchD', 'dRoll', 'dYaw', 'stick', 'auto', 'surge', 'gnd']) o[k] = along(k, z);
    o.wrapT = z < 1 ? 9 * (1 - z) + .3 * z : along('wrapT', z); o.auto = Math.max(.008, o.auto); o.wrapT = Math.max(.07, o.wrapT); o.dRoll = Math.max(2.5, o.dRoll) * h; o.dYaw = Math.max(1.5, o.dYaw) * h; o.pitchD = Math.max(42, o.pitchD); o.reopen = Math.max(.36, o.reopen); o.gnd *= t; if (extra) { Object.assign(o, extra); o.span = Math.sqrt(ar * o.area); } TYPES[key] = o; return o;
  });
  const sec = Array.from({ length: N }, () => ({}));
  function setWing(key) {
    const t = TYPES[key] || TYPES.nb; Object.assign(P, { udar: 9, tez: 0, el: .86, halfArc: 1, stall: 17 * D, m: [12, 12, 28], I: [170, 24, 120] }, t); P.type = TYPES[key] ? key : 'nb'; P.R = t.span / 2 / P.halfArc; let A = 0;
    for (let i = 0; i < N; i++) {
      const s = (i + .5) / N * 2 - 1, th = -s * P.halfArc;          // i=0 levo (+y)
      const ch = Math.sqrt(1 - P.el * s * s); A += ch;
      Object.assign(sec[i], { s, th, ch, y: P.R * Math.sin(th), z: P.R * Math.cos(th) - P.R });
    }
    const w = 2 * P.R * P.halfArc / N; P.kc = P.area / (A * w); let zm = 0, am = 0;
    for (const e of sec) { e.c = e.ch * P.kc; e.A = e.c * w; zm += e.z * e.A; am += e.A; }
    zm /= am; P.zm = zm; P.zRiser = -P.lines - zm;
    for (const e of sec) {
      e.z -= zm; e.xq = -P.sweep * e.s * e.s;                             // četrtina tetive, konice nazaj
      e.n = [0, Math.sin(e.th), Math.cos(e.th)]; e.side = e.s < 0 ? 0 : 1;
      e.cq = [e.xq, e.y, e.z];
      const car = [P.xr, e.side ? -.21 : .21, P.zRiser];
      e.att = [[e.xq + .15 * e.c, e.y, e.z], [e.xq - .45 * e.c, e.y, e.z]];
      e.rest = e.att.map(p => len(sub(p, car)));
    }
  }
  setWing('nb');
  const CDS = 1.5;
  const SHO = [-.1, 0, .42], RES = { line: 5, bridle: 1.6, cda: 42, reach: .4 };
  const CAR = [[0, .21, .35], [0, -.21, .35]];

  /* Sedeži. sk: skupina, kg: teža (sprememba glede na 4,8 kg se pozna v hitrosti), cds: upor pilota s sedežem v m², tel: učinek prenosa teže, dus: trenje v sedežu (manj = bolj živo), I: vztrajnost pilota okoli osi,
     zas: kako močno vrvice vračajo zasuk, sci: zaščita pri pristanku, vreca: 1 kokon, 2 podmornica, rep: dolžina napihljivega repa v m, prazen: dodaten upor, dokler rep ni poln */
  const SEDEZI = {}; for (const [k, ime, sk, kg, cds, tel, dus, I, zas, sci, vreca, rep, prazen, opis] of [
    ['everest3', 'Supair Everest 3', 'tangice', .32, .38, 1.4, .55, [7.5, 6.5, 3.8], 1.1, .72, 0, 0, 0, 'Najlažji, brez zaščite, zelo živ.'],
    ['easiness4', 'Advance Easiness 4', 'odprti', 2.1, .4, 1.22, .75, [8.2, 7.2, 4.3], 1.15, 1.06, 0, 0, 0, 'Za hike & fly: lahek in okreten.'],
    ['gingo5', 'Gin Gingo Airlite 5', 'odprti', 2.8, .4, 1.08, .92, [8.6, 7.6, 4.7], 1.2, 1.2, 0, 0, 0, 'Šolski in vsestranski, z zračno blazino.'],
    ['wani3', 'Woody Valley Wani Light 3', 'odprti', 3, .4, 1.2, .82, [8.5, 7.5, 4.6], 1.18, 1.14, 0, 0, 0, 'Vsestranski, težo dobro prenaša v zavoj.'],
    ['success5', 'Advance Success 5', 'odprti', 4.5, .42, 1, 1.05, [8.9, 8, 5], 1.25, 1.34, 0, 0, 0, 'Udoben, stabilen, najboljša zaščita.'],
    ['xlite', 'Gin Genie X-Lite', 'zaprti', 3.2, .27, 1.1, .85, [8.7, 9, 5.4], 1.03, .95, 1, .5, .01, 'Dober prvi zaprti sedež, tudi za hike & fly.'],
    ['lightness4', 'Advance Lightness 4', 'zaprti', 3.5, .27, 1.08, .9, [8.8, 9.3, 5.6], 1.01, 1, 1, .5, .015, 'Lahek, za prelete.'],
    ['delight4', 'Supair Delight 4', 'zaprti', 3.5, .26, 1.05, .95, [9, 9.6, 5.8], 1, 1, 1, .42, .015, 'Uravnotežen in natančen.'],
    ['strike3', 'Supair Strike 3', 'zaprti', 2.15, .255, 1.16, .84, [8.5, 9, 5.5], 1, .94, 1, .84, .02, 'Zelo lahek, za hike & fly in prelete.'],
    ['genielite3', 'Gin Genie Lite 3', 'zaprti', 4.8, .25, 1, 1, [9, 10, 6], 1, 1.06, 1, .62, .02, 'Udoben in stabilen, za dolge prelete.'],
    ['exoceat', 'Ozone Exoceat', 'tekmovalni', 9.5, .21, .84, 1.25, [10.5, 13, 9.5], .86, 1.06, 1, .9, .03, 'Težak in umirjen, za hitro letenje.'],
    ['genierace5', 'Gin Genie Race 5', 'tekmovalni', 7.7, .19, .9, 1.1, [10, 13.5, 9.5], .82, 1, 1, 1.08, .03, 'Hiter, za tekme in CCC padala.'],
    ['sublite', 'Ozone Sublite', 'tekmovalni', 1.55, .15, .92, 1, [9.3, 13.5, 9.5], .76, .85, 2, 1.25, .1, 'Skoraj kot Submarine, a precej lažji.'],
    ['submarine', 'Ozone Submarine', 'tekmovalni', 8.2, .14, .82, 1.15, [10, 15, 12], .7, .95, 2, 1.55, .12, 'Najmanjši upor, za izkušene.']
  ]) SEDEZI[k] = { k, ime, sk, kg, cds, tel, dus, I, zas, sci, vreca, rep, prazen, opis, poln: 1 };
  let H = SEDEZI.genielite3; const setSedez = k => { H = SEDEZI[k] || SEDEZI.genielite3; H.poln = 1; }, masa = () => P.pilotMass + H.kg - 4.8;

  class Glider {
    constructor(o = {}) { this.reset(o); }
    reset({ pos = [0, 0, 1000], heading = 0, speed = 10.4, sink = 1.15, wind = [0, 0, 0] } = {}) {
      const q = [Math.cos(heading / 2), 0, 0, Math.sin(heading / 2)], v = add([Math.cos(heading) * speed, Math.sin(heading) * speed, -sink], wind);
      this.p = { x: pos.slice(), v: v.slice(), q: q.slice(), w: [0, 0, 0] };
      this.c = { x: null, v: v.slice(), q: spin(q, [0, -2.4 * D, 0], 1), w: [0, 0, 0] };
      const M = mat(this.c.q), pr = add(pos, [0, 0, .35]);
      this.c.x = sub(pr, rot(M, [P.xr, 0, P.zRiser - .02]));
      this.f = Array(N).fill(1); this.sep = Array(N).fill(0); this.alpha = Array(N).fill(6 * D);
      this.load = Array(N).fill(0); this.fold = Array(N).fill(1); this.pump = [0, 0]; this.stuck = Array(N).fill(0); this.peak = [0, 0]; this.cuk = [0, 0]; this.wait = [false, false]; this.low = [0, 0]; this.latch = Array(N).fill(false); this.lb = [0, 0];
      this.ten = [0, 0]; this.g = 1; this.air = speed; this.rescue = 0; this.rv = null; this.reel = 0; this.vlek = 0; this.poteg = 0; this.st = 0; this.hook = false; this.rec = 0; this.kick = 0; this.soft = 0; this.umir = 0; this.wrapped = 0; this.press = 0; this.caught = null; this.hits = 0; this.zank = 0; this.near = 9; this.touch = 0; this.knot = 0; this.bank = 0; this.tl = 1; this.lead = 0; this.ahead = 0; this.t = 0; this.aP = [0, 0, 0];
      this.in = { bl: 0, br: 0, bar: 0, shift: 0, al: 0, ar: 0, ac: 0, ears: 0, glob: 0, bs: 0, rescue: false };
    }
    /* wind(i) -> veter pri odseku i, wind(-1) -> pri pilotu */
    step(dt, wind, rho = 1.1) {
      if (this.wrapped) return this.tumble(dt, wind, rho);
      const I = this.in, c = this.c, p = this.p, Mc = mat(c.q), Mp = mat(p.q);
      let F = [0, 0, -P.wingMass * G], T = [0, 0, 0];                 // F svet, T telo kupole
      const wc = c.w, br = [I.bl, I.br];
      for (const s of [0, 1]) { const d = Math.abs(br[s] - this.lb[s]) / dt; this.lb[s] = br[s]; this.pump[s] += (Math.min(d, 3) - this.pump[s]) * dt * 2.5; }
      /* Zataknjena konica: zaprti odseki na strani ostanejo zloženi. Odpre jih cukanje, torej hiter poteg in spust zavore;
         pri mirnejših krilih se sčasoma odprejo sami. Notranji odseki popustijo prej, konica zadnja. */
      for (const s of [0, 1]) {
        if (this.wait[s]) { this.low[s] = Math.min(this.low[s], br[s]); if (br[s] > this.low[s] + .15) { this.wait[s] = false; this.peak[s] = br[s]; } }
        else if (br[s] > this.peak[s]) this.peak[s] = br[s];
        else if (this.peak[s] > .2 && br[s] < this.peak[s] - .15) {
          const a = clamp(this.peak[s] / .5, .4, 1.3); this.cuk[s]++; this.wait[s] = true; this.low[s] = br[s];
          for (let i = 0; i < N; i++) if (sec[i].side === s) this.stuck[i] = Math.max(0, this.stuck[i] - a * .42 * (1.35 - .6 * Math.abs(sec[i].s)));
        }
      }
      // prestrel: krilo pred pilotom in ohlapne vrvice pomenijo, da vpadni kot pade in se sprednji rob podvije
      const ahead = -Math.asin(clamp(Mc[6], -1, 1)), ld = (this.ten[0] + this.ten[1]) / (masa() * G); this.tl = (this.tl ?? 1) + (ld - (this.tl ?? 1)) * dt * 12;
      this.lead = sstep(22 * D, 46 * D, ahead) * (1 - sstep(.45, .95, this.tl)) * (this.rescue ? 0 : 1);
      // razbremenjeno krilo brez zavor pospeši naprej: prestrel, ki ga mora ujeti pilot
      { const sw = sstep(.25, .8, wc[1]) * (1 - sstep(.95, 1.35, this.tl)) * (1 - sstep(.08, .38, (br[0] + br[1]) / 2)); if (sw > 0) F = add(F, rot(Mc, [(P.dive + 330 * sstep(.8, 1.7, wc[1])) * P.surge * sw, 0, 0])); }
      this.ahead = ahead;
      /* Stik pilota s krilom. Vse je odvisno od lege: spodnja ploskev kupole je lok, vrvice so spodaj. Če pilot pade nanjo, ga
         tkanina zadrži, odseki pod njim se vdrejo in če ga tok še naprej pritiska vanje, ga ovije. Ohlapne vrvice, skozi katere
         se pilot prevali, se ovijejo okoli konice in jo zadržijo (kravata). */
      { const rp = inv(Mc, sub(p.x, c.x)), half = P.R * Math.sin(P.halfArc), y = clamp(rp[1], -half, half), sy = -Math.asin(y / P.R) / P.halfArc, zs = Math.sqrt(P.R * P.R - y * y) - P.R - P.zm, xq = -P.sweep * sy * sy, ch = Math.sqrt(Math.max(.14, 1 - P.el * sy * sy)) * P.kc;
        this.near = zs - rp[2]; this.bank = Math.acos(clamp((c.x[2] - p.x[2]) / (len(sub(c.x, p.x)) || 1), -1, 1)); this.touch = 0;
        const pen = .6 - this.near, vr = inv(Mc, sub(p.v, c.v));
        if (pen > 0 && pen < 3.5 && Math.abs(rp[1]) < half + .5 && rp[0] < xq + .25 * ch + .5 && rp[0] > xq - .75 * ch - .5) {
          if (!this.caught && vr[2] > .5) { this.caught = { at: [rp[0], y, zs - .3], y, sy }; this.press = .08 + Math.min(.2, vr[2] / 50); this.hits = (this.hits || 0) + 1; } // tkanina ga ujame, kupola gre z njim
        }
        this.push = null; if (this.caught) { const o = rot(Mc, this.caught.at), d = sub(p.x, add(c.x, o)), rv = sub(p.v, add(c.v, rot(Mc, cross(wc, this.caught.at)))); let w = add(mul(d, 700), mul(rv, 380)); const l = len(w); if (l > 9000) w = mul(w, 9000 / l); this.push = w; this.touch = 1;
          F = add(F, w); T = add(T, sub(cross(this.caught.at, inv(Mc, w)), mul(wc, 260))); const on = inv(Mc, w)[2], sy = this.caught.sy; let o_ = 0, n = 0; for (let i = 0; i < N; i++) if (Math.abs(sec[i].y - this.caught.y) < 1.6) { this.f[i] = Math.max(.05, this.f[i] - dt * 4); o_ += this.f[i]; n++; }
          this.press += on > 0 ? dt * (1.3 - .7 * (n ? o_ / n : 0)) : -dt * 1.1; // tok ga tišči v tkanino ali pa krilo potegne stran
          if (this.press > .62 && !I.rescue && !(Math.abs(sy) > .74 && this.press < 1.1)) this.wrapped = 1e-6;
          else if (this.press <= 0 || this.tl > .9) { this.caught = null; this.zank += .7; if (Math.abs(sy) > .5) this.zank += .6; } // zdrsnil je s krila, vrvice pa so ovite
        }
        const slack = clamp((4.9 - this.near) / 2, 0, 1); this.zank = this.tl < .2 && slack > 0 ? this.zank + dt * slack * (len(vr) * .35 + len(sub(p.w, wc)) * .5) : this.zank;
        if (this.tl > .45 && this.zank > 0) { if (this.zank > .5 && !this.caught) { const low = rp[1] > 0 ? 1 : -1; for (let i = 0; i < N; i++) { const q = sec[i].y * low; if (q > 0 && Math.abs(sec[i].s) > .55) { this.stuck[i] = Math.max(this.stuck[i], Math.min(1.9, .8 + this.zank * .5)); this.latch[i] = true; } } this.knot = 1; } this.zank = 0; }
      }
      const front = this.f[5] < .55 && this.f[6] < .55;
      /* Polni zlom (st 0..1): tok odtrgan čez vse krilo in zavore spodaj. Kupola izgubi lok in se izprazni, zato jo upor vrže nazaj,
         pilot pa zaniha naprej. Ko zavori popustita, se najprej napolni od sredine navzven, šele nato spet leti. */
      { let m = 0; for (let i = 2; i < N - 2; i++) m += this.sep[i] / (N - 4); const lo = Math.min(br[0], br[1]);
        if (m > .75 && lo > (this.rec > .1 && this.st < .5 ? .9 : .72) && !this.rescue) { if (!this.rec) this.kick = 1; this.st = Math.min(1, this.st + dt / .45); this.hook = true; this.rec = 1; } else if (lo < .62) { this.st = Math.max(0, this.st - dt / (lo > .2 ? .95 : .6));
          if (this.hook && this.st > .3 && ahead < -28 * D && lo < .45) { this.hook = false; this.rec = 0; for (let i = 0; i < N; i++) if (Math.abs(sec[i].s) > .7) this.stuck[i] = Math.max(this.stuck[i], P.stick * .6); } } } // spuščeno, ko je krilo še zadaj: konici se zatakneta
      if (!this.st) this.rec = Math.max(0, this.rec - dt / 5); const mild = this.rec > 0 ? 1 - Math.min(1, this.rec * 2) * (1 - .5 * (1 - sstep(.22, .45, Math.min(br[0], br[1])))) : 1; // napolnjeno krilo, spuščeno nad glavo, prestreli zmerno
      this.kick = Math.max(0, this.kick - dt / 1.7); const cds = CDS * (1 + 1.5 * this.kick); // prvi hip krilo zavre sunkovito, pilot leti naprej
      { const m = Math.max(I.bs, I.glob * (this.sep[5] + this.sep[6]) / 2); this.umir = m > this.umir ? m : Math.max(m, this.umir - dt / 3); } // navpično tonenje v B-stallu ali prevlečenem letu: krilo se umiri in po izhodu prestreli zmerno
      const ST = this.st, fill = ST > 0 && Math.min(br[0], br[1]) < .62;
      let air = 0;
      for (let i = 0; i < N; i++) {
        const e = sec[i], as = Math.abs(e.s), vw = add(c.v, rot(Mc, cross(wc, e.cq)));
        const r = inv(Mc, sub(vw, wind(i)));                          // hitrost odseka skozi zrak, v osi telesa
        const u = r[0], wn = dot(r, e.n), vt2 = u * u + wn * wn, V = Math.sqrt(vt2) + 1e-6;
        if (i === 5 || i === 6) air += V / 2;
        // vlek A-vrvic (simulirano zapiranje) lokalno zniža vpadni kot
        const apull = Math.max(e.side ? I.ar : I.al, as < .62 ? I.ac : I.ac * .35);
        let al = Math.atan2(-wn, u) - (.05 * as * as) - apull * 21.5 * D; this.alpha[i] = al;
        const b = br[e.side] * (.32 + .78 * Math.pow(as, .7)), f0 = this.f[i], f = f0;
        // ---- odtrganje toka s histerezo
        /* Globoka ušesa: zložena je polovica krila, upor je velik in krilo zaostane za pilotom, zato vpadni kot zleze proti zlomu.
           Vlečene srednje A-vrvice še skrčijo nos profila. Speed vpadni kot spusti in krilo leti naprej. */
        const as0 = P.stall - 2.5 * D * I.glob * (1 - I.bar) - 5 * D * b - 6.5 * D * sstep(.72, 1, br[e.side]) - (this.sep[i] > .5 ? 4 * D * (1 - 1.7 * I.glob * I.bar) : 0);
        let st = sstep(as0, as0 + 4 * D, al); if (Math.abs(al) > 60 * D) st = 1; if (I.bs) st = Math.max(st, sstep(.35, .85, I.bs)); // B-stall: potegnjene B-vrvice prelomijo profil in tok se odtrga
        this.sep[i] += (st - this.sep[i]) * dt / (st > this.sep[i] ? .22 : .38);
        const sp = this.sep[i];
        // ---- notranji tlak: zastojna točka mora ostati pri vstopnih odprtinah
        const q = .5 * rho * vt2, nb = ((this.f[i - 1] ?? f0) + (this.f[i + 1] ?? f0)) / 2;
        const low = 1 - sstep(P.collapse - 1.5 * D, P.collapse + 1.5 * D, al + 8 * D * this.umir - this.lead * 8 * D * (1 - sstep(.1, .4, b)) + this.lead * 6 * D * sstep(.1, .4, b) + I.bar * P.reflex + b * 7 * D);
        const weak = 1 - sstep(5, 16, q);
        const uho = as > .7 ? I.ears : as > .5 ? I.glob : 0, earT = uho ? 1 - .97 * (as > .85 ? sstep(0, .65, uho) : as > .7 ? sstep(.35, 1, uho) : sstep(.1, 1, uho)) : 1; // zunanje A-vrvice vleče pilot: najprej se zloži konica, nato sosednji del
        let rate;
        const down = Math.max(low * P.udar * (1 - .72 * this.lead), weak * 1.6 * (1 - ST), sp > .8 && b > .35 && !fill ? (.75 + 1.1 * ST) * (f > .45 - .27 * ST * (1 + .3 * as) ? 1 : 0) : 0, uho && f > earT ? (f - earT) * 7 : 0);
        if (fill && low < .5) rate = 1.25 * (1.25 - .55 * as); else if (down > .05) rate = -down * (f > .04 ? 1 : 0);
        else {
          const ok = sstep(P.open - 2 * D, P.open + 4 * D, al) * (1 - .8 * sp) * clamp(q / 60, 0, 1.5);
          rate = P.reopen * ok * (.22 + 1.5 * nb * nb + 1.1 * f + .9 * Math.min(this.pump[e.side], 1.5));
        }
        if (f0 > .6) this.latch[i] = false;
        if (ST > .1) this.latch[i] = true; if (f0 < .35 && !this.latch[i] && !this.rescue) this.latch[i] = true, this.stuck[i] = Math.max(this.stuck[i], P.stick * sstep(.12, .6, as) * (front ? .2 : nb > .62 ? .2 : 1) * (1 + .9 * sstep(50 * D, 95 * D, this.bank)));
        else if (!uho) this.stuck[i] = Math.max(0, this.stuck[i] - P.auto * (1.4 - .6 * as) * dt);
        const lim = Math.min(Math.max(.03, earT), Math.max(.08, 1 - 1.3 * this.reel), 1 - .88 * sstep(0, .45, this.stuck[i]));
        this.f[i] = f + rate * dt > lim ? Math.max(lim, f - 2 * dt) : Math.max(.03, f + rate * dt); if (f <= lim) this.f[i] = Math.min(this.f[i], lim);
        // ---- koeficienti
        const sa = Math.sin(al), ca = Math.cos(al);
        const catt = clamp(P.slope * (al - P.a0) + .8 * b, -.5, 2.1);
        const cn = 1.25 * sa, open = f * f * (3 - 2 * f);
        let cl = open * ((1 - sp) * catt + sp * (cn * ca + .12 * b)) + (1 - open) * .22 * sa * ca;
        let cd = open * ((1 - sp) * (P.cd0 + P.bd1 * b + P.bd2 * b * b + catt * catt / (Math.PI * P.ear)) + sp * (Math.abs(cn * sa) + .07 + .05 * b)) + (1 - open) * (.17 + .35 * sa * sa + .14 * I.glob);
        if (ST > 0) { cl += (.08 * Math.sign(al) - cl) * ST * .9; cd += (cds - cd) * ST * .9; } // zgubana kupola: skoraj samo upor
        // smeri: upor nasproti gibanju, vzgon pravokotno v ravnini odseka
        const Q = q * e.A, dx = -u / V, dn = -wn / V, lx = dn, ln = -dx;
        const nose = P.nose * (.1 + .8 * P.surge) * sp * (.25 + .75 * open) * (1 - .8 * ST) * mild * (1 - .92 * I.glob * (1 - I.bar)) * (1 - I.bs) * (1 - .3 * this.umir) * sstep(8 * D, 30 * D, al) * (1 - sstep(.25, .6, b)); // srk zaobljenega nosu žene krilo iz zloma, ko spustiš zavore
        const fx = Q * (cl * lx + cd * dx + nose), fn = Q * (cl * ln + cd * dn);
        const vs = 1 - .86 * this.vlek, fb = [fx, fn * e.n[1] - r[1] * .10 * e.A * rho * V * .5, fn * e.n[2]].map(v => v * vs);
        const xcp = e.xq + e.c * (.0 - .10 * b * (1 - sp) - .17 * sp - .1 * (1 - open));
        F = add(F, rot(Mc, fb)); T = add(T, cross([xcp * vs, e.y * vs, e.z * vs], fb));
      }
      this.air = air; this.soft = Math.max(0, this.soft - dt / 6);   // po odlepu se nihanje umiri
      // upor vrvic: polovica na kupolo, polovica na pilota
      const wP = wind(-1), rp = sub(p.v, wP), vp = len(rp), rc = sub(c.v, wind(5)), vc = len(rc);
      const vS = 1 - .86 * this.vlek; F = add(F, mul(rc, -.25 * rho * vc * P.lineCdA * vS));
      T = add(T, [-wc[0] * (P.dRoll + 250 * this.soft), -wc[1] * (P.pitchD + 700 * this.soft + 7000 * this.umir), -wc[2] * P.dYaw]);
      let Fp = add([0, 0, -masa() * G], mul(rp, -.5 * rho * vp * (H.cds + H.prazen * (1 - H.poln) + P.lineCdA / 2))), Tp = [0, 0, 0];
      // ---- vrvice (samo nateg)
      const sh = I.shift * .13 * H.tel, car = CAR.map(a => [a[0], a[1] - sh * -1, a[2]]), cw = [], cv = [];
      for (const s of [0, 1]) { const o = rot(Mp, car[s]); cw.push(add(p.x, o)); cv.push(add(p.v, rot(Mp, cross(p.w, car[s])))); }
      this.ten = [0, 0]; const FS = [[0, 0, 0], [0, 0, 0]];
      for (let i = 0; i < N; i++) {
        const e = sec[i], stiff = .12 + .88 * this.f[i]; this.load[i] = 0;
        for (const r of [0, 1]) {
          const at_ = this.vlek ? mul(e.att[r], vS) : e.att[r], o = rot(Mc, at_), pt = add(c.x, o), d = sub(cw[e.side], pt), L = len(d), n = mul(d, 1 / L);
          const L0 = e.rest[r] * vS - (r ? 0 : I.bar * P.barTravel);
          const ex = L - L0; if (ex <= 0) continue;
          const vv = add(c.v, rot(Mc, cross(wc, at_))), rv = dot(sub(cv[e.side], vv), n);
          const w8 = stiff * e.A / P.area / 2, tn = Math.max(0, w8 * (P.k * ex + P.c * rv)); if (!tn) continue;
          const f = mul(n, tn); F = add(F, f); T = add(T, cross(at_, inv(Mc, f)));
          FS[e.side] = sub(FS[e.side], f); this.ten[e.side] += tn; this.load[i] += tn;
        }
      }
      if (this.push) Fp = sub(Fp, this.push);
      if (this.vlek > .7) { const k = sstep(.7, 1, this.vlek), f = add(mul(sub(add(p.x, rot(Mp, [1.0, 0, .3])), c.x), 260 * k), mul(sub(p.v, c.v), 70 * k)); F = add(F, f); Fp = sub(Fp, f); T = add(T, mul(wc, -30 * k)); } // zvito krilo drži v naročju

      for (const s of [0, 1]) { Fp = add(Fp, FS[s]); Tp = add(Tp, cross(car[s], inv(Mp, FS[s]))); }
      // sedež: trenje in dušenje med pilotom in vrvicami
      const taut = clamp((this.ten[0] + this.ten[1]) / 700, 0, 1.6), wcp = inv(Mp, rot(Mc, wc)), dw = sub(p.w, wcp);
      const xc = inv(Mp, rot(Mc, [1, 0, 0])), tw = Math.atan2(xc[1], xc[0]);
      const Tj = [-dw[0] * 22 * taut * H.dus, -dw[1] * 16 * taut - p.w[1] * 6, -dw[2] * 16 * taut - p.w[2] * 2 + tw * 38 * taut * H.zas];
      Tp = add(Tp, Tj); T = sub(T, mul(inv(Mc, rot(Mp, [0, 0, Tj[2]])), .5));
      if (I.rescue) { const f = this.reserve(dt, wP, rho, Mp); Fp = add(Fp, f); Tp = add(Tp, cross(SHO, inv(Mp, f))); }
      // ---- integracija
      const Fb = inv(Mc, F); c.v = add(c.v, mul(rot(Mc, [Fb[0] / P.m[0], Fb[1] / P.m[1], Fb[2] / P.m[2]]), dt));
      const Ic = P.I, Lw = [wc[0] * Ic[0] * .4, wc[1] * Ic[1] * .4, wc[2] * Ic[2] * .4], gy = cross(wc, Lw);
      c.w = [0, 1, 2].map(j => clamp(wc[j] + (T[j] - gy[j]) / Ic[j] * dt, -9, 9));
      c.x = add(c.x, mul(c.v, dt)); c.q = spin(c.q, c.w, dt);
      const ap = mul(Fp, 1 / masa()); this.aP = this.aP.map((v, i) => v + (ap[i] - v) * dt * 15); p.v = add(p.v, mul(ap, dt)); const Ip = H.I;
      p.w = p.w.map((w, j) => clamp(w + Tp[j] / Ip[j] * dt, -12, 12)); p.x = add(p.x, mul(p.v, dt)); p.q = spin(p.q, p.w, dt);
      const gl = len([ap[0], ap[1], ap[2] + G]) / G; this.g += (gl - this.g) * dt * 12; this.t += dt;
    }
    /* Pilot je padel v krilo: blago ga ovije, ostane prosti pad, reši ga samo rezerva. */
    tumble(dt, wind, rho) {
      const p = this.p, c = this.c, Mp = mat(p.q), wP = wind(-1), rel = sub(p.v, wP), V = len(rel); this.wrapped += dt; this.t += dt; this.ten = [0, 0]; this.lead = this.ahead = this.touch = 0;
      let F = add([0, 0, -(masa() + P.wingMass) * G], mul(rel, -.5 * rho * V * 3.2)), k = 0;
      if (this.in.rescue) { const f = this.reserve(dt, wP, rho, Mp); F = add(F, f); k = clamp(len(f) / 400, 0, 1); const T = cross(SHO, inv(Mp, f)); p.w = p.w.map((w, j) => w + T[j] / 10 * dt); }
      const want = [.7, 1.1, 1.4]; p.w = p.w.map((w, j) => clamp(w + ((k ? 0 : want[j] * Math.min(1, V / 12)) - w) * dt * (k ? 2.5 : 1.5), -8, 8));
      const a = mul(F, 1 / (masa() + P.wingMass)); p.v = add(p.v, mul(a, dt)); p.x = add(p.x, mul(p.v, dt)); p.q = spin(p.q, p.w, dt); this.aP = a;
      const goal = add(p.x, rot(Mp, [.2, 0, 1.1])); c.x = add(add(c.x, mul(p.v, dt)), mul(sub(goal, add(c.x, mul(p.v, dt))), Math.min(1, dt * 3.5))); c.v = p.v.slice(); c.w = [0, 0, 0];
      for (let i = 0; i < N; i++) { this.f[i] += (.04 - this.f[i]) * dt * 5; this.sep[i] = 0; this.load[i] = 0; } this.air = V;
      const gl = len([a[0], a[1], a[2] + G]) / G; this.g += (gl - this.g) * dt * 12;
    }
    /* Rezerva: .4 s za ročko, nato met vstran. Vreča leti, dokler se vrvice ne odvijejo; šele nato se kupola polni.
       Je svoje telo in s pilotom povezana z vrvjo, ki lahko samo vleče. Vrne silo na pilota. */
    reserve(dt, wind, rho, Mp) {
      const p = this.p, at = add(p.x, rot(Mp, SHO)), va = add(p.v, rot(Mp, cross(p.w, SHO)));
      if (!this.rv) this.rv = { t: 0, phase: 0, side: this.c.w[2] > .15 ? -1 : 1, x: at, v: va, open: 0, pull: 0 };
      const r = this.rv; r.t += dt;
      if (r.phase === 0) { r.x = add(p.x, rot(Mp, [.05, r.side * .6, .2])); r.v = p.v.slice(); if (r.t < RES.reach) return [0, 0, 0]; r.phase = 1; const a = sub(wind, p.v), l = len(a) || 1; r.v = add(p.v, add(rot(Mp, [-3, r.side * 11, 2]), mul(a, 3 / l))); }
      const L0 = RES.line + RES.bridle, d = sub(r.x, at), L = len(d) || 1e-6, n = mul(d, 1 / L), rel = sub(r.v, wind), V = len(rel);
      if (r.phase === 1 && (L > L0 * .97 || r.t > 2.2)) { r.phase = 2; r.t2 = r.t; }
      if (r.phase === 2) { r.open = Math.min(1, r.open + dt * clamp(V / 11, .25, 1.5) * (.35 + 1.2 * r.open)); if (r.open >= 1) r.phase = 3; }
      this.rescue = r.phase > 1 ? Math.max(.02, r.open) : 0;
      if (r.phase === 3) { this.reel = Math.min(1, this.reel + dt / 3); if (r.t - r.t2 > 2.6) { this.poteg += dt * 3.3; this.vlek = Math.min(1, this.vlek + dt / 15 * (1 + .95 * Math.sin(this.poteg * 2))); } } // pilot z izmeničnimi potegi počasi pobira krilo
      const o = r.open, m = 1.6 + 16 * o * o, cda = r.phase === 1 ? .05 : .5 + RES.cda * o * o;
      let F = add([0, 0, -1.6 * G], mul(rel, -.5 * rho * V * cda)); let T = 0;
      if (L > L0) { T = Math.max(0, 5200 * (L - L0) + 260 * dot(sub(r.v, va), n)); F = sub(F, mul(n, T)); }
      // implicitno dušenje upora, da lahka kupola ostane stabilna
      const imp = 1 + dt * rho * V * cda / m; r.v = add(r.v, mul(F, dt / m / imp)); r.x = add(r.x, mul(r.v, dt)); r.pull = T; return mul(n, T);
    }
    stuckSide(s) { let a = 0; for (let i = 0; i < N; i++) if (sec[i].side === s) a = Math.max(a, this.stuck[i]); return a; }
    openFrac(side) { let a = 0, t = 0; for (let i = 0; i < N; i++) if (side === undefined || sec[i].side === side) { a += this.f[i] * sec[i].A; t += sec[i].A; } return a / t; }
    basis(b = this.c) { const m = mat(b.q); return { x: [m[0], m[3], m[6]], y: [m[1], m[4], m[7]], z: [m[2], m[5], m[8]] }; }
  }
  root.PG = { SEDEZI, setSedez, get sedez() { return H; }, WINGS, TYPES, setWing, SHO, RES, Glider, sec, P, N, D, CAR, mat, rot, inv, add, sub, mul, dot, cross, len, clamp, sstep };
})(typeof window === 'undefined' ? globalThis : window);
