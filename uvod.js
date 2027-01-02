/* Uvodna navodila pred vajami in tekmami: kratko besedilo in sličice, narisane kot linorez. Igra medtem stoji. */
const UVOD = (() => {
  const P = '#f4ebd8', I = '#1d2628', G = '#6b9a1f', S = '#e8a822', R = '#e0503a', n = v => +v.toFixed(1);
  const pic = (d, tla = 1) => `<svg viewBox="0 0 200 140" aria-hidden="true"><rect width="200" height="140" fill="${I}"/>${tla ? `<path d="M0 121Q60 115 120 119T200 116V140H0Z" fill="${G}"/><path d="M12 128l22-1M52 133l26-1M98 127l20 0M134 133l24-1M172 126l18-1" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/>` : ''}${d}</svg>`;
  /* ukrivljena puščica z glavo v smeri konca */
  const pus = (x, y, cx, cy, u, v, b = S, w = 5) => { const a = Math.atan2(v - cy, u - cx), c = Math.cos(a), s = Math.sin(a), q = w * 2.3, X = u - c * q * .7, Y = v - s * q * .7; return `<path d="M${x} ${y}Q${cx} ${cy} ${n(X)} ${n(Y)}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linecap="round"/><path d="M${n(u + c * q * .5)} ${n(v + s * q * .5)}L${n(X - s * q)} ${n(Y + c * q)}L${n(X + s * q)} ${n(Y - c * q)}Z" fill="${b}"/>`; };
  const crt = (d, w = 6, b = P) => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  /* pilot s strani, gleda v desno: tek ali zaviranje */
  const tek = (x, stoj, roke) => crt(stoj ? `M${x} 98L${x - 3} 82M${x} 98L${x + 8} 108L${x + 9} 120M${x} 98L${x - 7} 109L${x - 8} 120` : `M${x} 98L${x + 5} 81M${x} 98L${x + 13} 105L${x + 9} 119M${x} 98L${x - 9} 107L${x - 21} 110`, 6.5) + crt(roke ? `M${x - 2} 84L${x - 11} 92L${x - 9} 103` : stoj ? `M${x - 2} 84L${x - 11} 78L${x - 9} 68` : `M${x + 4} 84L${x - 8} 82L${x - 14} 72`, 5) + `<circle cx="${stoj ? x - 3 : x + 8}" cy="70" r="7.5" fill="${S}" stroke="${P}" stroke-width="2"/>`;
  /* krilo s strani: kot od navpičnice, plus je naprej */
  const bok = (x, kot, b = G) => { const a = kot * Math.PI / 180, L = 58, X = x + L * Math.sin(a), Y = 92 - L * Math.cos(a), t = (u, v) => [X + u * Math.cos(a) - v * Math.sin(a), Y + u * Math.sin(a) + v * Math.cos(a)].map(n).join(' '); return `<path d="${[-20, -4, 12, 22].map(u => `M${x} 90L${t(u, 3)}`).join('')}" stroke="${P}" stroke-width="1.5"/><path d="M${t(-32, 3)}Q${t(-8, -9)} ${t(14, -11)}Q${t(33, -10)} ${t(32, -1)}Q${t(30, 6)} ${t(10, 4)}Q${t(-10, 3)} ${t(-32, 3)}Z" fill="${b}" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/>`; };
  /* krilo od zadaj, nagnjeno okoli pilota; zl in zd: potegnjena leva ali desna zavora, zap: zaprt konec */
  const zad = (x, y, k, kot, o = {}) => { const v = (s, t) => crt(`M${s * 4} -3L${s * 13} ${t ? 3 : -13}L${s * 12} ${t ? 15 : -25}`, 5) + (t ? `<circle cx="${s * 12}" cy="16" r="4.5" fill="${R}"/>` : ''); const z = o.zap, le = z === -1 || z === 2 ? -30 : -52, de = z === 1 || z === 2 ? 30 : 52, yy = q => -78 + (q / 52) ** 2 * 26, T = Array.from({ length: 13 }, (_, i) => le + (de - le) * i / 12);
    return `<g transform="translate(${x} ${y}) scale(${k}) rotate(${kot})"><path d="${[.02, .25, .5, .75, .98].map((f, i) => { const q = le + (de - le) * f; return `M${i < 2.5 ? -3 : 3} -10L${n(q)} ${n(yy(q) + 7)}`; }).join('')}" stroke="${P}" stroke-width="1.5"/>${z === -1 || z === 2 ? `<path d="M-30 -69L-40 -50L-33 -46L-27 -56Z" fill="${R}" stroke="${P}" stroke-width="2"/>` : ''}${z === 1 || z === 2 ? `<path d="M30 -69L40 -50L33 -46L27 -56Z" fill="${R}" stroke="${P}" stroke-width="2"/>` : ''}<path d="M${T.map(q => `${n(q)} ${n(yy(q) - 7 + Math.abs(q / 52) * 5)}`).join('L')}L${T.slice().reverse().map(q => `${n(q)} ${n(yy(q) + 7)}`).join('L')}Z" fill="${o.b || G}" stroke="${P}" stroke-width="2.6" stroke-linejoin="round"/><path d="${T.filter((_, i) => i % 2 && i > 1 && i < 11).map(q => `M${n(q)} ${n(yy(q) - 6)}V${n(yy(q) + 6)}`).join('')}" stroke="${I}" stroke-width="2"/><g transform="rotate(${o.pr ? -kot : 0} 0 -8)">${crt('M0 -6L0 10', 9)}${crt(o.stoj ? 'M0 10L-6 30M0 10L6 30' : 'M-3 12L-4 22M3 12L4 22', 5)}${v(-1, o.zl)}${v(1, o.zd)}<circle cy="-14" r="7" fill="${S}" stroke="${P}" stroke-width="2"/></g></g>`; };
  const sonce = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${S}"/><path d="${Array.from({ length: 10 }, (_, i) => { const a = i * .628, c = Math.cos(a), s = Math.sin(a); return `M${n(x + c * 17)} ${n(y + s * 17)}L${n(x + c * 23)} ${n(y + s * 23)}`; }).join('')}" stroke="${P}" stroke-width="2.6" stroke-linecap="round"/>`;
  const gora = (x, w, h, b = P) => `<path d="M${x - w} 121L${x - w * .3} ${121 - h * .8}L${x} ${121 - h}L${x + w * .4} ${121 - h * .62}L${x + w} 121Z" fill="${b}"/><path d="${[-.4, -.12, .16, .42].map(f => `M${n(x + w * f)} ${n(121 - h * (1 - Math.abs(f) * 1.35) + 10)}l-3 ${n(h * .28)}`).join('')}" stroke="${I}" stroke-width="2.4" stroke-linecap="round"/>`;
  const oblak = (x, y, k = 1) => `<path transform="translate(${x} ${y}) scale(${k})" d="M-30 10c-10 0-13-14-3-17 0-13 18-17 24-7 8-10 24-4 23 7 12-1 15 17 3 17Z" fill="${P}"/>`;
  const vreca = (x, y) => crt(`M${x} 121V${y}`, 4) + `<path d="M${x} ${y - 1}L${x + 34} ${y + 6}V${y + 14}L${x} ${y + 19}Z" fill="${S}" stroke="${P}" stroke-width="2"/><path d="M${x + 11} ${y + 1.500}V${y + 17}M${x + 22} ${y + 4}V${y + 16}" stroke="${R}" stroke-width="6"/>`;
  const veter = (x, y, l = 26) => [0, 12, 24].map((d, i) => pus(x + (i % 2) * 7, y + d, x + l / 2 + (i % 2) * 7, y + d, x + l + (i % 2) * 7, y + d, P, 2.6)).join('');
  const kvad = (x, y, w, h) => `<path d="M${x - w * .8} ${y - h}L${x + w * .8} ${y - h}L${x + w} ${y + h}L${x - w} ${y + h}Z" fill="${G}" stroke="${P}" stroke-width="3.5"/>` + [[-.8, -1], [.8, -1], [1, 1], [-1, 1]].map(([a, b]) => `<circle cx="${n(x + w * a)}" cy="${y + h * b}" r="4.5" fill="${S}"/>`).join('');
  const tarca = (x, y, k = 1) => [[46, 14, P], [32, 9.7, R], [17, 5.2, P], [6, 2, S]].map(([a, b, c]) => `<ellipse cx="${x}" cy="${y}" rx="${n(a * k)}" ry="${n(b * k)}" fill="${c}"/>`).join('');
  const voda = `<rect y="106" width="200" height="34" fill="#2b7f96"/><path d="M10 114h26M60 119h34M128 113h30M24 129h40M100 131h26M150 125h34" stroke="${P}" stroke-width="2.4" stroke-linecap="round"/>`, splav = `${voda}<path d="M62 112L138 112L150 124L50 124Z" fill="${S}" stroke="${P}" stroke-width="2.6"/><circle cx="100" cy="118" r="4" fill="${R}"/>`;
  const steber = (x, y0, y1) => Array.from({ length: 5 }, (_, i) => { const y = y1 + (y0 - y1) * i / 4; return `<ellipse cx="${x}" cy="${n(y)}" rx="${n(32 - i * 3)}" ry="${n(9 - i * .7)}" fill="none" stroke="${S}" stroke-width="4"/>`; }).join('');
  const S_ = {
    dvig: pic(bok(112, -72) + pus(36, 62, 50, 24, 96, 20) + tek(112) + pus(142, 98, 156, 98, 174, 98)),
    naprej: pic(bok(84, 48) + pus(150, 30, 126, 12, 92, 16) + tek(84, 1, 1)),
    nazaj: pic(bok(104, -46) + pus(50, 24, 70, 8, 102, 14) + tek(104) + pus(136, 98, 150, 98, 172, 98)),
    vstran: pic(zad(118, 90, .98, -30, { stoj: 1, zd: 1, pr: 1 }) + pus(86, 104, 70, 104, 48, 104) + pus(48, 16, 72, 4, 104, 10)),
    vzlet: pic(gora(24, 40, 46) + bok(96, 8) + tek(96) + pus(126, 104, 160, 104, 182, 62)),
    zavoj: pic(sonce(172, 28) + zad(104, 98, .92, -20, { zl: 1 }) + pus(62, 98, 34, 90, 22, 58), 0),
    steber: pic(oblak(104, 22, 1.1) + steber(104, 112, 52) + zad(136, 86, .46, 14, {}) + pus(58, 112, 52, 86, 56, 52, P)),
    pristanek: pic(kvad(140, 118, 40, 9) + zad(70, 76, .66, 0, { zl: 1, zd: 1 }) + pus(94, 88, 118, 94, 134, 110)),
    vreca: pic(sonce(172, 26) + vreca(98, 40) + veter(26, 38, 34)),
    osmice: pic(kvad(150, 34, 34, 16) + crt('M66 100C20 60 8 118 48 104S84 62 114 78 104 124 66 100', 4.5, S) + pus(110, 76, 124, 66, 138, 50) + pus(186, 122, 176, 122, 152, 122, P, 3) + pus(186, 110, 176, 110, 152, 110, P, 3), 0),
    nalet: pic(kvad(144, 116, 42, 9) + bok2(46, 42) + crt('M66 62L112 98', 3.6, S).replace('/>', ' stroke-dasharray="7 8"/>') + pus(108, 95, 112, 98, 122, 106)),
    zavri: pic(zad(100, 90, .95, 0, { zl: 1, zd: 1 }) + pus(38, 62, 38, 76, 38, 102, R) + pus(162, 62, 162, 76, 162, 102, R)),
    usesa: pic(zad(100, 92, 1, 0, { zap: 2 }) + pus(28, 50, 28, 70, 28, 104) + pus(172, 50, 172, 70, 172, 104), 0) ,
    zapiranje: pic(zad(96, 96, .98, 0, { zap: -1, zl: 1 }) + pus(128, 100, 144, 100, 168, 100), 0),
    spirala: pic(crt('M100 20C168 20 168 52 100 52S36 82 100 82', 4, S) + pus(98, 82, 150, 82, 146, 110) + zad(76, 70, .62, -62, { zl: 1 }), 0),
    zlom: pic(bok(100, -34, R) + tek2(100) + pus(54, 24, 82, 4, 120, 18) + pus(128, 28, 140, 34, 146, 52, P, 3.5), 0),
    wing: pic(crt('M28 44Q100 132 172 44', 3.6, S).replace('/>', ' stroke-dasharray="7 8"/>') + zad(48, 76, .6, 48, {}) + zad(152, 76, .6, -48, {}), 0),
    splav: pic(splav + zad(100, 78, .66, 0, { zl: 1, zd: 1 }), 0),
    tarca: pic(sonce(30, 28) + tarca(104, 116, 1.35) + zad(104, 74, .66, 0, {}) + pus(104, 92, 104, 96, 104, 108)),
    visoko: pic(tarca(156, 118, .7) + crt('M34 26C80 26 80 46 44 48S28 72 70 72', 4.5, S) + pus(70, 72, 112, 74, 144, 106) + zad(38, 34, .3, -20, {})),
    dotik: pic(tarca(128, 118, 1.1) + bok2(70, 58) + pus(84, 78, 98, 96, 122, 108) + pus(28, 44, 28, 60, 28, 84, R)),
    proga: pic(gora(46, 40, 58) + gora(104, 36, 78) + gora(160, 36, 48) + crt('M20 62L58 36L104 24L150 52L182 100', 4, S).replace('/>', ' stroke-dasharray="8 8"/>') + [[20, 62], [104, 24], [150, 52], [182, 100]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="6.5" fill="${i ? R : S}" stroke="${P}" stroke-width="2.4"/>`).join('')),
    speed: pic(oblak(38, 24, .8) + oblak(164, 24, .8) + bok2(92, 66) + pus(114, 70, 132, 74, 162, 82) + crt('M22 62H50M14 76H46M28 90H54', 3.4)),
    zemlj: pic(`<path d="M30 24L74 36L124 22L170 34V120L124 108L74 122L30 110Z" fill="${P}"/><path d="M74 36V122M124 22V108" stroke="${I}" stroke-width="2.4"/><path d="M46 92L88 62L112 78L152 50" fill="none" stroke="${R}" stroke-width="4.5" stroke-dasharray="8 6"/><path d="M46 92m-7 0a7 7 0 1 0 14 0a7 7 0 1 0-14 0" fill="${G}"/><circle cx="152" cy="50" r="7" fill="${S}" stroke="${I}" stroke-width="2"/>`, 0),
    vrh: pic(gora(70, 96, 74) + `<path d="M44 58Q66 46 96 58L102 66H38Z" fill="${G}"/>` + crt('M70 54V30', 3) + `<path d="M70 30L92 36L70 43Z" fill="${R}"/>` + zad(150, 58, .52, -8, { zl: 1, zd: 1 }) + pus(132, 74, 118, 78, 98, 62)),
    zvon: pic(`<path d="M86 121V62H118V121Z" fill="${P}"/><path d="M82 62L102 22L122 62Z" fill="${R}"/><path d="M95 78Q95 68 102 68T109 78V92H95Z" fill="${I}"/><circle cx="102" cy="84" r="5" fill="${S}"/>` + crt('M76 74Q70 82 76 92M128 74Q134 82 128 92M66 68Q56 82 66 98M138 68Q148 82 138 98', 3.5, S) + bok2(38, 44) + bok2(170, 58)),
    balon: pic(`<ellipse cx="146" cy="52" rx="23" ry="27" fill="${R}" stroke="${P}" stroke-width="2.600"/><path d="M146 79L141 86H151Z" fill="${R}"/>` + crt('M146 86Q140 100 148 116', 2.4) + `<ellipse cx="184" cy="96" rx="13" ry="15" fill="${S}"/>` + zad(66, 84, .8, 14, {}) + pus(92, 40, 102, 38, 118, 42), 0),
    obroc: pic(`<ellipse cx="118" cy="66" rx="24" ry="46" fill="none" stroke="${S}" stroke-width="8"/><ellipse cx="180" cy="86" rx="10" ry="20" fill="none" stroke="${P}" stroke-width="4"/>` + bok2(58, 70) + pus(84, 70, 104, 72, 134, 76, P, 4), 0),
    krava: pic(bok2(56, 36) + `<path d="M104 80H146L156 72L166 78L162 90L150 92V104H104Z" fill="${P}" stroke="${I}" stroke-width="2"/><path d="M114 80h14v12h-14zM136 90h9v10h-9z" fill="${I}"/>` + crt('M108 104L98 116M118 104L126 116M138 104L130 116M147 104L156 116', 5) + crt('M104 82Q94 84 92 74', 3) + crt('M82 92H66M84 104H60', 3, S)),
    paket: pic(tarca(148, 116, .9) + bok2(50, 40) + `<path d="M84 68h20v15h-20z" fill="${S}" stroke="${P}" stroke-width="2"/><path d="M94 68v15" stroke="${R}" stroke-width="4"/>` + pus(108, 82, 132, 86, 144, 106)),
    cof: pic(bok2(52, 36) + `<path d="M96 62Q88 76 96 84Q104 76 96 62Z" fill="${R}" stroke="${P}" stroke-width="2"/><ellipse cx="126" cy="80" rx="8" ry="10" fill="${S}" stroke="${P}" stroke-width="2"/>` + pus(108, 74, 134, 84, 146, 100) + crt('M140 108L128 98M150 104V92M160 108L172 98', 3.5, S) + `<circle cx="136" cy="112" r="5" fill="${P}"/><circle cx="152" cy="112" r="5" fill="${P}"/><circle cx="168" cy="112" r="5" fill="${P}"/>`),
    pletna: pic(voda + `<path d="M52 104L64 118H146L160 104Z" fill="#a8794d" stroke="${P}" stroke-width="2.400"/><path d="M96 60H114V76H123L105 95L87 76H96Z" fill="${R}" stroke="${P}" stroke-width="2.400"/>` + pus(166, 96, 176, 96, 192, 96, P, 4) + zad(60, 58, .5, 0, { zl: 1, zd: 1 }), 0),
    voda: pic(voda + bok2(92, 72) + crt('M30 104Q60 96 86 104M20 100Q34 94 50 100', 3) + pus(120, 84, 146, 90, 180, 90), 0),
    nevihta: pic(`<path d="M96 62c-16 0-22-22-5-27 0-22 30-29 40-12 14-12 40-6 38 12 20 5 25 27 5 27Z" fill="#5a666c" stroke="${P}" stroke-width="2.400"/><path d="M134 62L120 88H132L124 112L150 78H138L146 62Z" fill="${S}"/>` + bok2(44, 50) + pus(40, 88, 36, 96, 34, 110)),
    ptic: pic(crt('M92 40Q110 26 126 34L140 40L154 34Q172 26 190 42Q170 40 154 52L148 68L140 62L132 68L126 52Q112 40 92 40Z', 3) + `<path d="M92 40Q110 26 126 34L140 40L154 34Q172 26 190 42Q170 40 154 52L148 68L140 62L132 68L126 52Q112 40 92 40Z" fill="${S}"/>` + zad(56, 88, .78, 14, {}) + pus(82, 92, 116, 98, 132, 78)),
    kava: pic(`<path d="M66 62H128V96Q128 116 97 116T66 96Z" fill="${P}"/><path d="M128 70Q150 70 148 86T126 98" fill="none" stroke="${P}" stroke-width="7"/><ellipse cx="97" cy="62" rx="31" ry="7" fill="#6b4630" stroke="${P}" stroke-width="2.400"/>` + crt('M84 48Q76 38 86 28M102 48Q94 38 104 26', 4, S)),
    loop: pic(crt('M104 116A44 44 0 1 1 142 98', 4.5, S) + pus(140, 100, 136, 108, 122, 114) + zad(100, 40, .5, 180, {}), 0)
  };
  /* majhen pilot v letu s strani */
  function bok2(x, y) { return `<g transform="translate(${n(x - 60)} ${n(y - 62)}) scale(.75)" transform-origin="60 62">${bok(60, 4)}${tek2(60)}</g>`; }
  function tek2(x) { return crt(`M${x} 100L${x - 5} 84M${x} 100L${x + 17} 97L${x + 24} 105`, 6.5) + crt(`M${x - 4} 87L${x + 5} 82L${x + 4} 72`, 5) + `<circle cx="${x - 5}" cy="72" r="7.5" fill="${S}" stroke="${P}" stroke-width="2"/>`; }
  /* [sličica, tipke, napis na telefonu, naslov, besedilo] */
  const V = {
    sola: { n: 'Pozdravljeni na tečaju jadralnega padalstva', p: 'Z W, A, S in D premikaš pilota, s puščicama ← in → pa krmiliš padalo. Najprej ga postavi nad glavo in ga tam obdrži.', t: 'Z gumbom Teci tečeš, s palcema na levi in desni strani pa vlečeš zavori. Najprej postavi padalo nad glavo in ga tam obdrži.', d: 'Ko padalo mirno stoji nad glavo, teci naprej, dokler te ne odnese.', g: 'Na štart', k: [
      ['dvig', ['W'], 'Teci', 'Dvigni padalo', 'Teci naprej, da se padalo dvigne s tal nad glavo.'],
      ['naprej', ['↓'], 'Obe zavori', 'Prehiteva te', 'Če se nagne pred tebe, zabremzaj, da ga ustaviš.'],
      ['nazaj', ['W'], 'Teci', 'Uhaja ti nazaj', 'Dodaj hitrost in padalo se spet postavi pokonci.'],
      ['vstran', ['A', '+', '→'], 'Desna zavora', 'Pada na levo', 'Stopi levo pod padalo in povleci desno zavoro. Na desno je ravno obratno.']] },
    prvi: { n: 'Tvoj prvi let', p: 'Rumeno okence ti ves čas pove, kaj narediti. Samo sledi mu in leti počasi.', d: 'Pri dvigu padala ti igra malo pomaga.', g: 'Na štart', k: [
      ['vzlet', ['W'], 'Teci', 'Vzleti', 'Teci, dokler te padalo ne odnese.'],
      ['zavoj', ['←', '→'], 'Ena zavora', 'Zavij', 'Povleci zavoro na strani, kamor hočeš zaviti. Vleci nežno.'],
      ['steber', ['←', '→'], 'Ena zavora', 'Ujemi steber', 'Zapelji v oranžni steber in kroži v njem, dokler ne pridobiš višine.'],
      ['pristanek', ['↓'], 'Obe zavori', 'Pristani', 'Tik nad tlemi povleci obe zavori do konca.']] },
    prist: { n: 'Vaja: pristanek', p: 'Začneš v zraku blizu pristajališča. Izgubi višino in pristani v kvadrat proti vetru.', d: 'Štejejo osmice, mehak dotik, kvadrat in smer proti vetru.', g: 'Začni vajo', k: [
      ['vreca', [], '', 'Poglej veter', 'Vetrna vreča kaže, kam piha. Pristaneš v nasprotno smer.'],
      ['osmice', ['←', '→'], 'Ena zavora', 'Delaj osmice', 'Na zavetrni strani kvadrata. Vedno zavijaj proti vetru.'],
      ['nalet', [], '', 'Leti naravnost', 'Ko si okoli 40 m nad tlemi, leti proti kvadratu.'],
      ['zavri', ['↓'], 'Obe zavori', 'Zavri', 'Tik nad tlemi povleci obe zavori do konca.']] },
    vaje: { n: 'Vaje nad jezerom', p: 'Šest nalog nad Bohinjskim jezerom. Pod tabo je voda in dovolj višine, zato tu vadiš tudi zapiranja.', d: 'Če krila ne moreš več rešiti, vrzi rezervo: R', t2: 'Če krila ne moreš več rešiti, vrzi rezervo.', g: 'Začni vajo', k: [
      ['usesa', ['4'], 'Ušesa', 'Ušesa', 'Zapri konca krila in padaš hitreje. Še enkrat in se odpreta.'],
      ['zapiranje', ['1', '3'], 'Zapri levo', 'Zapiranje', 'Najprej drži smer s telesom, nato s kratkimi potegi odpri zaprto stran.'],
      ['spirala', ['A', '+', '←'], 'Ena zavora', 'Spirala', 'Nagni telo in vleci zavoro na isti strani. Zavoro popuščaj počasi.'],
      ['zlom', ['↓'], 'Obe zavori', 'Zlom', 'Drži obe zavori, da krilo odneha. Spusti, ko je nad glavo, in ga ujemi, ko skoči naprej.']] },
    akro: { n: 'Šola akra', p: 'Vsi liki z akro tekme, eden za drugim. Rumeno okence ti pove, kateri gib je na vrsti.', d: 'Če krila ne moreš več rešiti, vrzi rezervo: R', t2: 'Če krila ne moreš več rešiti, vrzi rezervo.', g: 'Začni vajo', k: [
      ['wing', ['A', 'D'], 'Leva in desna', 'Wingover', 'Nihaj levo in desno, vsakič malo višje.'],
      ['spirala', ['A', '+', '←'], 'Ena zavora', 'Spirala', 'Nagni telo in vleci zavoro na isti strani. Zavoro popuščaj počasi.'],
      ['loop', ['A', '+', '←'], 'Ena zavora', 'Looping', 'Iz hitre spirale greš čez vrh krila.'],
      ['splav', ['↓'], 'Obe zavori', 'Pristanek na splavu', 'Prileti proti vetru in zavri tik nad splavom.']] },
    pika: { n: 'Pika tekma', p: 'Dva pristanka, šteje razdalja do sredine tarče. Najmanjši seštevek zmaga.', d: 'Če padeš ali zgrešiš za več kot 10 m, dobiš 1000 cm.', g: 'Začni tekmo', k: [
      ['tarca', [], '', 'Zadeni sredino', 'Vsak centimeter šteje, zato zadnje metre leti mirno.'],
      ['vreca', [], '', 'Poglej veter', 'Prileti proti vetru, da si pri tleh počasnejši.'],
      ['visoko', ['←', '→'], 'Ena zavora', 'Previsoko?', 'Višino izgubi z osmicami pred tarčo, ne nad njo.'],
      ['dotik', ['↓'], 'Obe zavori', 'Zadnji metri', 'Z zavorama uravnavaš, kje se dotakneš tal.']] },
    xc: { n: 'XC tekma', p: 'Dolg prelet, od 35 do 42 km. Štirinajst tekmovalcev leti isto progo kot ti.', d: 'Med dolgim letom si pomagaj s tipko H, ki čas pospeši trikrat.', t2: 'Med dolgim letom si pomagaj z gumbom Hitro 3×.', g: 'Začni tekmo', k: [
      ['proga', [], '', 'Proga', 'Točke preleti po vrsti. Kam moraš, kaže zgornja puščica, kaj moraš tam, pa seznam nalog.'],
      ['steber', ['←', '→'], 'Ena zavora', 'Naberi višino', 'Kroži v stebru pod oblakom, da pridobiš višino.'],
      ['speed', ['↑'], 'Pospeševalnik', 'Med stebri', 'S pospeševalnikom letiš hitreje, a hitreje tudi padaš.'],
      ['zemlj', ['Z'], 'Zemljevid', 'Zemljevid', 'Na njem vidiš progo in naslednjo točko.']] }
  };
  const el = (t, c, s) => { const e = document.createElement(t); if (c) e.className = c; if (s) e.textContent = s; return e; };
  /* napolni okno za izbrano igro; vrne false, če navodil zanjo ni */
  function pokazi(m, dotik, nal) { if (nal) V.dan = { n: nal.ime, p: nal.opis, d: 'Poskusiš lahko večkrat, šteje najboljši rezultat.', g: 'Poleti', k: nal.k };
    const o = document.getElementById('navU'), a = document.getElementById('navK'), g = document.getElementById('navG'), q = V[m]; o.hidden = !q; a.hidden = m !== 'akt'; o.parentNode.setAttribute('aria-labelledby', q ? 'navM' : 'navN');
    if (m === 'akt') { o.parentNode.style.maxWidth = ''; [['.pl', 'loop'], ['.mi', 'zapiranje'], ['.ko', 'splav']].forEach(([s, k]) => { const e = a.querySelector(s); if (!e.querySelector('svg')) e.insertAdjacentHTML('afterbegin', S_[k]); }); g.textContent = 'Začni nastop'; if (!dotik) g.append(el('kbd', '', 'W')); } if (!q) return m === 'akt';
    const h = el('h3', '', q.n), L = el('div', q.k.every(c => c[1].length) ? 'uv' : 'uv sp'); h.id = 'navM'; L.style.setProperty('--n', q.k.length); o.parentNode.style.maxWidth = q.k.length < 4 ? q.k.length * 290 + 90 + 'px' : '';
    for (const [s, k, t, i, b] of q.k) { const c = el('section'); c.innerHTML = S_[s]; const v = el('div', 'tp'); if (dotik) { if (t) v.append(el('span', 'kb', t)); } else for (const x of k) v.append(x === '+' ? el('i', '', '+') : el('kbd', '', x)); const d = el('div'); d.append(v, el('h4', '', i), el('p', '', b)); c.append(d); L.append(c); }
    o.replaceChildren(h, el('p', '', dotik && q.t || q.p), L, el('p', 'dr', dotik && q.t2 || q.d)); g.textContent = q.g; if (!dotik) g.append(el('kbd', '', 'W')); return true; }
  return { pokazi, V, S: S_ };
})();
