/* Prizor, krmiljenje, zvok in potek igre. Fizika je v physics.js, teren in zrak v world.js. */
{
  const { Glider, sec, P, N, D, CAR, mat, rot, add, sub, mul, len, clamp, sstep } = PG, $ = i => document.getElementById(i), T3 = THREE;
  const conv = a => new T3.Vector3(a[0], a[2], -a[1]), fmt = (x, d = 0) => x.toFixed(d).replace('.', ',').replace(/^-/, '−');
  const store = { get(k, d) { try { return localStorage.getItem('padalo.' + k) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem('padalo.' + k, v) } catch { } } };

  const N0 = { zvok: 8, glasba: 6, vario: 7, veter: 6, opoz: 'vse', crta: '1', graf: 'visoke' }; let NS = { ...N0 }; try { const q = JSON.parse(store.get('nast', '{}')); for (const k in N0) if (typeof q[k] === typeof N0[k]) NS[k] = q[k]; } catch { }

  // ---------------- prizor ----------------
  const ren = new T3.WebGLRenderer({ canvas: $('c'), antialias: true }), scene = new T3.Scene(), cam = new T3.PerspectiveCamera(62, 1, .2, 14000);
  ren.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); ren.outputColorSpace = T3.SRGBColorSpace;
  const HAZE = 0xf6dcb4; scene.fog = new T3.Fog(HAZE, 1400, 9500);
  const hemi = new T3.HemisphereLight(0xcfeaf2, 0x8a7a50, 1.7); scene.add(hemi); const sun = new T3.DirectionalLight(0xffe2ac, 2.7); sun.position.set(-.75, .62, .5); scene.add(sun);
  const sky = new T3.Mesh(new T3.SphereGeometry(5000, 24, 16), new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, depthTest: false, uniforms: { ka: { value: new T3.Color(0xf6dcb4) }, kb: { value: new T3.Color(0x8cccd4) }, kc: { value: new T3.Color(0x297899) }, sd: { value: new T3.Vector3(-.75, .62, .5) } }, fog: false, vertexShader: 'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p;uniform vec3 sd,ka,kb,kc;void main(){float h=normalize(p).y;vec3 a=ka,b=kb,c=kc;vec3 k=mix(a,b,smoothstep(-.01,.22,h));k=mix(k,c,smoothstep(.2,.9,h));float s=dot(normalize(p),normalize(sd));k=mix(k,vec3(1.,.95,.78),smoothstep(.9975,.998,s));gl_FragColor=vec4(k,1.);}' }));
  sky.renderOrder = -10; scene.add(sky);
  let cars = [], wld = null, socks = [], clouds = [], birds = [], tags = []; // vse, kar je odvisno od kraja
  /* letni časi: ista pokrajina, druge barve. Vrstni red: polja (4), gozdna tla (2), drevje (4), drevje ob vodi (3), grmi (3), trava (4) */
  const LETA = {
    pomlad: { ime: 'Pomlad', start: 0xa4c45c, polja: [0x92bd5a, 0xb4cc66, 0x7fb258, 0xd9d062], trata: 0x8dbd5c, visoko: 0xb4bf74, skala: 0xb3a48c, tla: [0x5d9a4a, 0x6aa84e], drevo: [0x47804a, 0x74b34e, 0x93c95a, 0x3f7347], voda: [0xf6c9d6, 0xfff2f0, 0x9ed065], grm: [0xf3b8cb, 0x86c152, 0xfff0ee], bilke: [0x6fae3a, 0x86c444, 0x5b9c37, 0x9acb55], cvet: .8, streha: 0xc4553d, dalec: [0xe9eef0, 0xb9c98a, 0x5f9a4e, 0x7db355, 0xa6cf62], sneg: 1550, prod: 0xd3c79c, rob: 0xa9a28c, jezero: 0x43a9b8, sum: 1, hemi: [0xd2eef6, 0x7f8a50, 1.75], sonce: [0xfff0cc, 2.7], megla: 0xf2e6cf, nebo: [0xf2e6cf, 0x9ed6e4, 0x3488b8], karta: [[146, 194, 116], [220, 232, 158]] },
    poletje: { ime: 'Poletje', start: 0xb9c65a, polja: [0xa9bf58, 0xc9c662, 0x8fb257, 0xdcc56a], trata: 0x9cb65a, visoko: 0xc3bb74, skala: 0xb3a48c, tla: [0x4f7d4a, 0x588749], drevo: [0x3f6e45, 0x4d7f48, 0x5e8c49, 0x37614a], voda: [0x7f9f4b, 0x8fae55, 0x6c9148], grm: [0x6c9148, 0x5a7f42, 0x86a24e], bilke: [0x6f8f34, 0x86a03e, 0x5f8130, 0x9aa848], cvet: .93, streha: 0xc4553d, dalec: [0xb9b0a0, 0xaeb070, 0x55824c, 0x6f9650, 0xa3b95a], sneg: 9e9, prod: 0xd3c79c, rob: 0xa9a28c, jezero: 0x3f9fae, sum: 1, hemi: [0xcfeaf2, 0x8a7a50, 1.7], sonce: [0xffe2ac, 2.7], megla: 0xf6dcb4, nebo: [0xf6dcb4, 0x8cccd4, 0x297899], karta: [[134, 168, 112], [214, 219, 160]] },
    jesen: { ime: 'Jesen', start: 0xa9ad57, polja: [0x9ba653, 0xb08a52, 0xa9ad58, 0xcdb56a], trata: 0x9fa552, visoko: 0xbd9a5c, skala: 0xb3a48c, tla: [0xa8743a, 0x94713c], drevo: [0xd9772b, 0xe7a436, 0xb8482c, 0x4f7347], voda: [0xe9b53c, 0xd98032, 0xc8a245], grm: [0xc8562f, 0xd99a3a, 0x9a8a42], bilke: [0x98963f, 0xb0a048, 0x868a3c, 0xc4ae5e], cvet: 2, streha: 0xb04c38, dalec: [0xb9a890, 0xbd9a5e, 0xb5702f, 0xbf8a3c, 0xa8a657], sneg: 9e9, prod: 0xcdb98a, rob: 0xa3937a, jezero: 0x3f8c9c, sum: 1, hemi: [0xdfe3e0, 0x92683c, 1.6], sonce: [0xffdaa8, 2.7], megla: 0xf3cfa0, nebo: [0xf5cf9c, 0xa9c8c8, 0x3f7a98], karta: [[206, 146, 82], [204, 206, 146]] },
    zima: { ime: 'Zima', start: 0xeef3f7, polja: [0xe9eff4, 0xf1f5f8, 0xe2eaf1, 0xf4f6f7], trata: 0xecf1f5, visoko: 0xf6f9fb, skala: 0x99999f, tla: [0xc3d0d8, 0xd0dbe1], drevo: [0x5d7f73, 0xdbe6ea, 0x86a19b, 0x47695f], voda: [0x9a8f88, 0xd9e2e6, 0x857a74], grm: [0xdfe8ec, 0x9c9188, 0xeaf0f3], bilke: [0xc9b98c, 0xb8a87c, 0xe3e9ec, 0xd6cba6], cvet: 2, streha: 0xf3f6f8, dalec: [0xf7fafc, 0xf2f6f9, 0x9fb4bb, 0xb9c8ce, 0xe9eff4], sneg: 9e9, prod: 0xdde5ea, rob: 0xcfd6da, jezero: 0x4d8ba3, sum: .3, hemi: [0xd8e8f6, 0xa9b6c6, 1.35], sonce: [0xfff1e0, 2.25], megla: 0xe9e6e6, nebo: [0xeee4de, 0xa8cfe6, 0x3f7fb8], karta: [[160, 182, 190], [236, 242, 246]] }
  };
  let LC = LETA.poletje; const sumU = { value: 1 };
  const flat = (c, o = {}) => new T3.MeshLambertMaterial({ color: c, flatShading: true, ...o });
  const sunV = () => { const [a, b, c] = W.SUN; return [a * .3, b * .3, c]; };
  const TPR = 1000; let tpM = [];
  /* Podrobnosti tal: vsak vzorec ima svojo velikost (pol metra, nekaj metrov, deset metrov) in se pokaže šele z bližine, zato oko ve, kako visoko si. */
  const terrM = new T3.MeshLambertMaterial({ vertexColors: true });
  terrM.onBeforeCompile = q => {
    q.uniforms.sumU = sumU;
    q.vertexShader = 'attribute float gozd;varying float vG;varying vec3 wP;\n' + q.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvG=gozd;wP=position;');
    q.fragmentShader = `uniform float sumU;varying float vG;varying vec3 wP;
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y)-.5;}
` + q.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
{vec2 q=wP.xz;float ds=length(vViewPosition),a1=1.-smoothstep(12.,75.,ds),a2=1.-smoothstep(70.,420.,ds),a3=1.-smoothstep(500.,2600.,ds);
float m=0.;if(ds<2600.){vec2 r=mat2(.8,.6,-.6,.8)*q;
float tr=vn(r*.075)*.34*a3+vn(q*.021)*.2*a3+(ds<420.?vn(r*.42)*.42*a2:0.)+(ds<75.?(vn(q*2.7)*.5+vn(r*7.3)*.35)*a1:0.);
float gz=vn(q*.13)*.62*a3+(ds<420.?vn(r*.5)*.5*a2:0.);m=mix(tr,gz,vG);}
m*=sumU;diffuseColor.rgb*=1.+m;diffuseColor.r*=1.+m*.22;}`);
  };
  // listavci menjajo barvo, visoko in vsako četrto drevo pa je smreka
  const drevoC = (u, z) => { const c = LC.drevo; if (LC === LETA.jesen) return u < clamp((z - 700) / 900, 0, .75) ? [0x3f6e45, 0x4a7547][u * 1e3 & 1] : c[(u * 7919 | 0) & 3]; return c[u * 4 | 0]; };
  const busyG = new Set(), mark = (x, y, r) => { for (let a = -r; a <= r; a += 9) for (let b = -r; b <= r; b += 9) busyG.add(Math.round((x + a) / 9) * 100003 + Math.round((y + b) / 9)); }, taken = (x, y) => busyG.has(Math.round(x / 9) * 100003 + Math.round(y / 9));
  function buildWorld() {
    document.body.classList.toggle('zima', opt.L === 'zima');
    tpM = [];
    if (wld) { scene.remove(wld); wld.traverse(o => { o.geometry?.dispose(); if (o.material !== o.material?.keep) o.material?.map?.dispose(); }); } wld = new T3.Group(); scene.add(wld);
    LC = LETA[opt?.L] || LETA.poletje; sumU.value = LC.sum; hemi.color.set(LC.hemi[0]); hemi.groundColor.set(LC.hemi[1]); hemi.intensity = LC.hemi[2]; sun.color.set(LC.sonce[0]); sun.intensity = LC.sonce[1]; scene.fog.color.set(LC.megla);
    { const u = sky.material.uniforms; LC.nebo.forEach((c, i) => { const h = new T3.Color(c); u[['ka', 'kb', 'kc'][i]].value.setRGB(...[16, 8, 0].map(b => (c >> b & 255) / 255)); }); }
    const s = sunV(); sun.position.set(s[0], s[2], -s[1]); sky.material.uniforms.sd.value.set(s[0], s[2], -s[1]); scene.fog.near = W.site ? 2600 : 1400; scene.fog.far = W.site ? 17000 : 9500; cam.near = .2; cam.far = W.site ? 26000 : 14000;
  { // teren: vsak trikotnik svoja barva
    const n = W.NX * W.NY * 6, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), goz = new Float32Array(n), C = new T3.Color(); let k = 0;
    const tri = (...v) => {
      const cx = (v[0][0] + v[1][0] + v[2][0]) / 3, cy = (v[0][1] + v[1][1] + v[2][1]) / 3, z = (v[0][2] + v[1][2] + v[2][2]) / 3;
      const a = sub(v[1], v[0]), b = sub(v[2], v[0]), nn = PG.cross(a, b), up = nn[2] / len(nn), j = W.rnd() * .06 - .03;
      if (Math.hypot(cx - W.START.x, (cy - W.START.y) * .6) < 130 && !(W.site?.jasa && W.forest(cx, cy))) C.set(LC.start); else if (W.site) { const f = W.forest(cx, cy); C.set(W.isLake(cx, cy) ? 0xd9c48c : up < .62 ? LC.skala : f ? LC.tla[W.rnd() * 2 | 0] : z > LC.sneg ? 0xf0f4f6 : z > 1380 ? LC.visoko : up > .985 ? LC.polja[Math.abs((Math.floor(cx / 160) * 7 + Math.floor(cy / 130) * 3)) % 4] : LC.trata); } else if (W.isLake(cx, cy) || z < W.LAKE.z) C.set(0xd9c48c);
      else if (up < .68) C.set(0xb3a48c); else if (W.forest(cx, cy)) C.set(0x4f7d4a); else if (z > 1300) C.set(0xc3bb74);
      else if (z < 440) C.set([0xa9bf58, 0xc9c662, 0x8fb257, 0xdcc56a][Math.abs((Math.floor(cx / 210) * 7 + Math.floor(cy / 150) * 3)) % 4]); else C.set(0x93ad55);
      C.offsetHSL(0, 0, j); { const q = W.forest(cx, cy) ? 1 : 0; for (let i = 0; i < 3; i++) goz[k / 3 + i] = q; }
      for (const p of v) { pos.set([p[0], p[2], -p[1]], k); col.set([C.r, C.g, C.b], k); k += 3; }
    };
    for (let j = 0; j < W.NY; j++) for (let i = 0; i < W.NX; i++) {
      const p = (a, b) => [W.X0 + (i + a) * W.S, W.Y0 + (j + b) * W.S, W.at(i + a, j + b)];
      tri(p(0, 0), p(1, 0), p(0, 1)); tri(p(1, 0), p(1, 1), p(0, 1));
    }
    const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.BufferAttribute(pos, 3)); g.setAttribute('color', new T3.BufferAttribute(col, 3)); g.setAttribute('gozd', new T3.BufferAttribute(goz, 1)); g.computeVertexNormals();
    wld.add(new T3.Mesh(g, terrM));
    if (W.site?.lake) { const p = [], c = [], z = W.LAKE.z, q = W.S; for (let j = 0; j < W.NY; j++) for (let i = 0; i < W.NX; i++) { const x = W.X0 + i * q, y = W.Y0 + j * q; if (Math.hypot(x - W.LAKE.x, y - W.LAKE.y) > W.site.lake.r || Math.min(W.at(i, j), W.at(i + 1, j), W.at(i, j + 1), W.at(i + 1, j + 1)) >= z) continue; const f = (a, b) => p.push(x + a * q, z + .1, -(y + b * q)); f(0, 0); f(1, 0); f(0, 1); f(1, 0); f(1, 1); f(0, 1); for (let k = 0; k < 2; k++) { C.set(LC.jezero).offsetHSL(0, 0, W.rnd() * .024 - .012); for (let m = 0; m < 3; m++) c.push(C.r, C.g, C.b); } }
      const w = new T3.BufferGeometry(); w.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); w.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); w.setAttribute('gozd', new T3.BufferAttribute(new Float32Array(p.length / 3), 1)); w.computeVertexNormals(); wld.add(new T3.Mesh(w, terrM)); }
    if (!W.site) {
    const lake = new T3.Mesh(new T3.CircleGeometry(880, 48), flat(0x3f9fae)); lake.rotation.x = -Math.PI / 2; lake.position.set(W.LAKE.x, W.LAKE.z, -W.LAKE.y); wld.add(lake);
    const plain = new T3.Mesh(new T3.CircleGeometry(14000, 32), flat(0x9aae62)); plain.rotation.x = -Math.PI / 2; plain.position.y = 300; wld.add(plain);
    } else { // okoliški hribi do obzorja
      const F = W.FAR, fp = [], fc = [], put = (v, c) => { fp.push(v[0], v[2] - 40, -v[1]); fc.push(c.r, c.g, c.b); }, m = 60;
      for (let j = 0; j < F.n; j++) for (let i = 0; i < F.n; i++) { const x = F.x + i * F.S, y = F.y + j * F.S; if (x > W.X0 + m && y > W.Y0 + m && x + F.S < W.X0 + W.NX * W.S - m && y + F.S < W.Y0 + W.NY * W.S - m) continue;
        const p = (a, b) => [x + a * F.S, y + b * F.S, F.h[j + b][i + a]]; for (const t of [[p(0, 0), p(1, 0), p(0, 1)], [p(1, 0), p(1, 1), p(0, 1)]]) { const z = (t[0][2] + t[1][2] + t[2][2]) / 3, d = Math.max(...t.map(v => v[2])) - Math.min(...t.map(v => v[2])); C.set(LC.dalec[z > 1750 ? 0 : z > 1500 ? 1 : d > 95 ? 2 : W.rnd() < .4 ? 3 : 4]).offsetHSL(0, 0, W.rnd() * .04 - .02); for (const v of t) put(v, C); } }
      const fg = new T3.BufferGeometry(); fg.setAttribute('position', new T3.Float32BufferAttribute(fp, 3)); fg.setAttribute('color', new T3.Float32BufferAttribute(fc, 3)); fg.computeVertexNormals(); wld.add(new T3.Mesh(fg, new T3.MeshLambertMaterial({ vertexColors: true })));
    }
  }
  // reke, ceste in zasedena tla (tam ni dreves in hiš)
  busyG.clear();
  const strip = (segs, lift, off, colF) => { // odseki [x,y,u,v,širina], položeni po terenu
    const p = [], c = [], C = new T3.Color(), kosi = []; segs.forEach(([x, y, u, v, w], i) => { const n = w < 1 ? 1 : Math.ceil(Math.hypot(u - x, v - y) / 8), X = (u - x) / n, Y = (v - y) / n; for (let k = 0; k < n; k++) kosi.push([x + X * k, y + Y * k, x + X * (k + 1), y + Y * (k + 1), w, i]); }); kosi.forEach(([x, y, u, v, w, i]) => { const l = Math.hypot(u - x, v - y); if (l < .01) return; const nx = -(v - y) / l * w / 2, ny = (u - x) / l * w / 2, e = Math.min(w * .22, 2.5), ex = (u - x) / l * e, ey = (v - y) / l * e, P = (a, b) => [a, W.height(a, b) + lift, -b], A = P(x + nx - ex, y + ny - ey), B = P(x - nx - ex, y - ny - ey), D = P(u + nx + ex, v + ny + ey), E = P(u - nx + ex, v - ny + ey); p.push(...A, ...B, ...D, ...B, ...E, ...D); C.set(colF(i)); for (let k = 0; k < 6; k++) c.push(C.r, C.g, C.b); });
    const G = new T3.BufferGeometry(); G.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); G.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); G.computeVertexNormals(); wld.add(new T3.Mesh(G, new T3.MeshLambertMaterial({ vertexColors: true, side: T3.DoubleSide, polygonOffset: true, polygonOffsetFactor: -off, polygonOffsetUnits: -off * 3 })));
  };
  { const riv = W.RIVERS, big = riv.filter(s => s[4] > 4.5); strip(big.map(s => [s[0], s[1], s[2], s[3], s[4] + 7]), .7, 1, () => LC.prod); strip(riv, 1.6, 2, i => [0x2b8ea6, 0x3399af, 0x2783a0][i * 7 % 3]); for (const s of riv) mark((s[0] + s[2]) / 2, (s[1] + s[3]) / 2, s[4] / 2 + 8);
    const rs = [], dash = []; for (const [main, P] of W.ROADS) { const w = main ? 9 : 5.5; for (let i = 1; i < P.length; i++) { const [x, y] = P[i - 1], [u, v] = P[i], mx = (x + u) / 2, my = (y + v) / 2; rs.push([x, y, mx, my, w], [mx, my, u, v, w]); mark(mx, my, w / 2 + 7); if (main) dash.push([x + (u - x) * .2, y + (v - y) * .2, x + (u - x) * .62, y + (v - y) * .62, .55]); } }
    strip(rs.map(s => [s[0], s[1], s[2], s[3], s[4] + 2.6]), 1.75, 3, () => LC.rob); strip(rs, 2, 4, i => i & 2 ? 0x6b7073 : 0x70757a); strip(dash, 2.15, 6, () => 0xf4f1e6); }
  if (W.site?.pot) strip(W.site.pot.slice(1).map((q, i) => [...W.site.pot[i], ...q, 1.5]), .25, 2, () => 0xd8c89c);
  // avtomobilčki: karoserija dobi barvo primerka, stekla in kolesa so temna
  const box = (w, h, l, x, y, z, c) => { const b = new T3.BoxGeometry(l, h, w).toNonIndexed(); b.translate(z, y, x); return [b, c]; }, make = parts => { const p = [], n = [], c = []; for (const [b, k] of parts) { p.push(...b.attributes.position.array); n.push(...b.attributes.normal.array); for (let i = 0; i < b.attributes.position.count; i++) c.push(k, k, k); } const G = new T3.BufferGeometry(); G.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); G.setAttribute('normal', new T3.Float32BufferAttribute(n, 3)); G.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); return G; };
  { const wheels = (z, w) => [[-w, -z], [w, -z], [-w, z], [w, z]].map(([x, k]) => box(.5, .9, 1, x, .45, k, .07)), CAR = make([box(2.5, 1, 5.8, 0, 1.05, 0, 1), box(2.2, .85, 3, 0, 1.95, -.35, .16), box(2.1, .12, 2.5, 0, 2.42, -.35, 1), ...wheels(1.8, 1.1)]), BUS = make([box(3, 2.9, 12.5, 0, 2.1, 0, 1), box(3.06, .95, 11.6, 0, 2.7, .3, .16), ...wheels(4, 1.3)]), TRUCK = make([box(2.9, 3, 7.6, 0, 2.3, -1.6, 1), box(2.7, 2.3, 2.2, 0, 1.7, 3.6, .75), box(2.76, .8, 1.2, 0, 2.3, 4.15, .16), ...wheels(3.2, 1.2)]);
    const tot = W.ROADS.reduce((n, q) => n + q[1].length * 22, 0), thin = Math.max(1, tot / 26000), R = W.rnd, kinds = [[CAR, []], [BUS, []], [TRUCK, []]], COL = [0xf0503c, 0xfff6e6, 0x2f6fb0, 0xffc23d, 0x3b4146, 0xb9c0c4, 0x2f8a5b, 0xe8e4da]; cars = [];
    for (const [main, P] of W.ROADS) { const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = D[D.length - 1], gap = (main ? 300 : 850) * thin; for (const dir of [1, -1]) { const v = (main ? 15 : 9) + R() * 3; for (let s = R() * gap; s < L; s += gap * (.35 + R() * 1.3)) { const k = !main || R() < .84 ? 0 : R() < .45 ? 1 : 2; kinds[k][1].push({ P, D, L, dir, v, s, lane: main ? 2.3 : 1.3, i: 0, col: k === 1 ? [0x2f8a5b, 0xf0503c][R() * 2 | 0] : COL[R() * COL.length | 0] }); } } }
    for (const [G, list] of kinds) { if (!list.length) continue; const m = new T3.InstancedMesh(G, new T3.MeshLambertMaterial({ vertexColors: true }), list.length), c = new T3.Color(); list.forEach((a, i) => m.setColorAt(i, c.set(a.col))); m.frustumCulled = false; wld.add(m); cars.push({ m, list }); } }
  const inst = (geo, m, list) => { // [x,y,z, sx,sy,sz, zasuk, barva]
    const I = new T3.InstancedMesh(geo, m, list.length), o = new T3.Object3D(), c = new T3.Color();
    list.forEach((a, i) => { o.position.set(a[0], a[2], -a[1]); o.scale.set(a[3], a[4], a[5]); o.rotation.y = a[6]; o.updateMatrix(); I.setMatrixAt(i, o.matrix); I.setColorAt(i, c.set(a[7])); });
    I.frustumCulled = false; wld.add(I); return I;
  };
  { const tr = [], R = W.rnd;
    const tpl = W.site ? W.site.tps : [], near = tpl.length ? 15000 : W.site ? 11000 : 9000; for (let i = 0; i < 60000 && tr.length < near; i++) { let x, y; if (!W.site) { x = -3800 + R() * 7600; y = -2700 + R() * 5200; } else { const c = tpl.length ? (i % 4 < 1 ? [0, -300, 1800] : i % 4 < 2 ? [W.LAND.x, W.LAND.y, 1700] : i % 4 < 3 ? [tpl[i % tpl.length][1], tpl[i % tpl.length][2], 2300] : [W.X0 + W.NX * W.S / 2, W.Y0 + W.NY * W.S / 2, 8000]) : i % 5 < 3 ? [0, -300, 1700] : i % 5 < 4 ? [W.LAND.x, W.LAND.y, 1500] : [W.LAND.x / 2, W.LAND.y / 2, 3600], a = R() * 6.283, q = Math.sqrt(R()) * c[2]; x = c[0] + Math.cos(a) * q; y = c[1] + Math.sin(a) * q; } if (!W.forest(x, y) || taken(x, y)) continue; const s = 8 + R() * 9; tr.push([x, y, W.height(x, y) + s * .85, s * .34, s * 2, s * .34, R() * 6, drevoC(R(), W.height(x, y))]); }
    inst(new T3.ConeGeometry(1, 1, 5), flat(0xffffff), tr);
    const lea = []; for (const s of W.RIVERS) if (s[4] > 5 && lea.length < 1600 && R() < .5) { const l = Math.hypot(s[2] - s[0], s[3] - s[1]) || 1, k = (R() < .5 ? 1 : -1) * (s[4] / 2 + 7 + R() * 9), x = s[0] - (s[3] - s[1]) / l * k, y = s[1] + (s[2] - s[0]) / l * k, h = 3 + R() * 3.2; if (Math.hypot(x - W.LAND.x, y - W.LAND.y) < 60) continue; lea.push([x, y, W.height(x, y) + h * .9, h * .8, h, h * .8, R() * 6, LC.voda[R() * 3 | 0]]); }
    if (lea.length) inst(new T3.IcosahedronGeometry(1, 0), flat(0xffffff), lea); // drevje ob vodi
    const wall = [], roof = [], rpts = W.ROADS.flatMap(r => r[1].map((p, i) => [p, r[1][i + 1] || r[1][i - 1], r[0]]));
    const vil = W.site ? W.site.towns.map(t => t[3] ? [t[1], t[2], t[3] * 2, 55, 1] : [t[1], t[2], 60, 380]) : [[1150, -900, 34, 260], [-600, -1250, 22, 210], [2500, -500, 26, 260], [-2900, -300, 14, 180]];
    for (const [cx, cy, n, r] of vil) { const near2 = rpts.filter(p => Math.hypot(p[0][0] - cx, p[0][1] - cy) < r * 1.35); for (let i = 0; i < n; i++) {
      const a = R() * 6.3, q = Math.sqrt(R()) * r, w = 8 + R() * 6, h = 5 + R() * 3; let x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q, t = R() * 3; if (i % 3) { const c = near2.length && near2[R() * near2.length | 0]; if (c) { const [p, o, mn] = c, l = Math.hypot(o[0] - p[0], o[1] - p[1]) || 1, k = (R() < .5 ? 1 : -1) * ((mn ? 21 : 17) + R() * 16); x = p[0] - (o[1] - p[1]) / l * k; y = p[1] + (o[0] - p[0]) / l * k; t = Math.atan2(o[1] - p[1], o[0] - p[0]); } } if (taken(x, y)) continue; const z = W.height(x, y);
      if (W.isLake(x, y) || (W.site && (W.steep(x, y) > .3 || Math.hypot(x - W.LAND.x, y - W.LAND.y) < 90 || (Math.abs(x) < 130 && y > -520 && y < 90)))) continue; wall.push([x, y, z + h / 2 - .5, w, h, w * 1.3, t, 0xfbeed3]); roof.push([x, y, z + h + 1.6, w * .82, 4.4, w * 1.02, t + Math.PI / 4 * 0, LC.streha]);
    } }
    for (let [CX, CY, , , farm] of W.site ? vil : [vil[0]]) { if (farm) continue; for (let i = 0; i < 80; i++) { const a = i * 2.4, q = i * 3, x = CX + Math.cos(a) * q, y = CY + Math.sin(a) * q; if ([[0, 0], [13, 4], [24, 8], [-6, 0], [12, -6], [12, 12]].every(o => !taken(x + o[0], y + o[1])) && W.steep(x, y) < .3) { CX = x; CY = y; break; } } if (W.site && (Math.hypot(CX - W.LAND.x, CY - W.LAND.y) < 110 || Math.hypot(CX, CY) < 260)) continue; const cz = W.height(CX, CY); wall.push([CX, CY, cz + 11, 7, 22, 7, .3, 0xfff3dc], [CX + 13, CY + 4, cz + 5, 20, 10, 10, .3, 0xfff3dc]); roof.push([CX, CY, cz + 29, 5.6, 15, 5.6, .3, 0x7b4a3e], [CX + 13, CY + 4, cz + 12, 15, 5, 8, .3, LC.streha]); }
    if (W.site?.koca) { const [x, y] = W.site.koca, z = W.height(x, y); wall.push([x, y, z + 1.4, 5.5, 3.6, 7.5, .3, 0xa8835c]); roof.push([x, y, z + 4.2, 5, 2.6, 6.6, .3, LC === LETA.zima ? LC.streha : 0x6d5a86]); }
    inst(new T3.BoxGeometry(1, 1, 1), flat(0xffffff), wall); const rg = new T3.ConeGeometry(.86, 1, 4); rg.rotateY(Math.PI / 4); inst(rg, flat(0xffffff), roof);
  }
  { // znane velikosti ob tleh: ljudje, krave, bale, kozolci in grmi
    const R = W.rnd, put = (parts, list) => { if (list.length) { const m = inst(make(parts), new T3.MeshLambertMaterial({ vertexColors: true, flatShading: true }), list); return m; } }, L = W.LAND, S0 = W.START;
    const ok = (x, y, gap) => !taken(x, y) && !W.forest(x, y) && !W.isLake(x, y) && Math.hypot(x - L.x, y - L.y) > gap && !(Math.abs(x - S0.x) < 32 && y < S0.y + 25 && y > S0.y - 260), at = (l, x, y, t, c, k = 1) => l.push([x, y, W.height(x, y), k, k, k, t, c]);
    const cow = [], bale = [], koz = [], bush = [], man = [], van = [], cen = [[S0.x, S0.y - 300, 1500], [L.x, L.y, 1500], [(S0.x + L.x) / 2, (S0.y + L.y) / 2, 2600]];
    for (let i = 0; i < 900; i++) { const [cx, cy, rr] = cen[i % 3], a = R() * 6.283, q = Math.sqrt(R()) * rr, x = cx + Math.cos(a) * q, y = cy + Math.sin(a) * q, st = W.steep(x, y); if (!ok(x, y, 70) || W.height(x, y) > 1750) continue;
      if (st < .32 && i % 7 === 0) { const n = 4 + R() * 6; for (let k = 0; k < n; k++) { const u = x + (R() - .5) * 60, v = y + (R() - .5) * 60; if (ok(u, v, 60)) at(cow, u, v, R() * 6.3, [0xf4ede0, 0x8a5a38, 0x5b3a28, 0xb98455][R() * 4 | 0]); } }
      else if (st < .16 && i % 7 === 1) { const t = R() * 3, n = 3 + R() * 7; for (let k = 0; k < n; k++) { const u = x + Math.cos(t) * k * 17, v = y + Math.sin(t) * k * 17; if (ok(u, v, 60)) at(bale, u, v, R() * 6.3, 0xffffff); } }
      else if (st < .14 && i % 7 === 2 && koz.length < 26 && ok(x + 8, y, 80) && ok(x - 8, y, 80)) at(koz, x, y, R() * 3, 0xffffff); else if (i % 7 > 3) { const n = 1 + R() * 4; for (let k = 0; k < n; k++) { const u = x + R() * 14, v = y + R() * 14; if (ok(u, v, 45)) at(bush, u, v, R() * 6.3, LC.grm[R() * 3 | 0], .7 + R() * 1.1); } } }
    for (const [u, v] of [[30, 22], [33, 24], [28, 27], [-34, 12]]) at(man, L.x + u, L.y + v, R() * 6, [0xf0503c, 0x2f6fb0, 0xffc23d, 0x2f8a5b][man.length % 4]); at(van, L.x + 38, L.y + 32, .6, 0xfff6e6); for (const [u, v] of [[9, 9], [11, 7], [-10, 12]]) at(man, S0.x + u, S0.y + v, R() * 6, [0x7a3fa0, 0xffc23d, 0x2f6fb0][man.length % 3]);
    put([box(.85, .85, 2, 0, 1.15, 0, 1), box(.42, .5, .6, 0, 1.45, 1.25, .8), ...[[-.3, -.8], [.3, -.8], [-.3, .8], [.3, .8]].map(([x, z]) => box(.16, .8, .16, x, .4, z, .55))], LC === LETA.zima ? [] : cow);
    { const c = new T3.CylinderGeometry(.75, .75, 1.3, 9).toNonIndexed(); c.rotateX(Math.PI / 2); c.translate(0, .72, 0); const m = inst(c, flat(0xd9bf6c), bale); if (!bale.length || LC === LETA.zima || LC === LETA.pomlad) m.visible = false; }
    put([...[-6, -3, 0, 3, 6].map(z => box(.3, 5, .3, 0, 2.5, z, .34)), ...[1, 1.8, 2.6, 3.4, 4.2].map(y => box(.12, .12, 12.4, 0, y, 0, .5)), box(2.6, .25, 13.6, 0, 5.1, 0, .3), box(1.3, .5, 13.4, 0, 5.4, 0, .3)], koz);
    put([box(.42, .75, .28, 0, 1.15, 0, 1), box(.36, .8, .22, 0, .4, 0, .2), box(.24, .26, .24, 0, 1.68, 0, .8)], man); put([box(2, 1.7, 5, 0, 1.35, 0, 1), box(2.04, .6, 3.6, 0, 1.75, .4, .16), box(1.8, .5, 4.4, 0, .4, 0, .1)], van);
    if (bush.length) inst(new T3.IcosahedronGeometry(1, 0), flat(0xffffff), bush.map(b => [b[0], b[1], b[2] + b[3] * .6, b[3] * 1.2, b[3], b[3] * 1.1, b[6], b[7]]));
  }
  const disc = (x, y, r, c, dz) => { const m = new T3.Mesh(new T3.CircleGeometry(r, 28), new T3.MeshBasicMaterial({ color: c, polygonOffset: true, polygonOffsetFactor: -dz * 4, polygonOffsetUnits: -dz * 4 })); m.rotation.x = -Math.PI / 2; m.position.set(x, W.height(x, y) + dz * .12 + .1, -y); wld.add(m); };
  for (const [n, x, y] of W.site?.tps || []) { // obratne točke: prosojni valji
    const m = new T3.Mesh(new T3.CylinderGeometry(TPR, TPR, 3400, 40, 1, true), new T3.MeshBasicMaterial({ color: 0xffc23d, transparent: true, opacity: .2, side: T3.DoubleSide, depthWrite: false, fog: false })); m.position.set(x, 1700, -y); wld.add(m); tpM.push(m); }
  disc(W.LAND.x, W.LAND.y, 20, 0xfff6e6, 1); disc(W.LAND.x, W.LAND.y, 10, 0xf0503c, 2); disc(W.LAND.x, W.LAND.y, 5, 0xfff6e6, 3); disc(W.LAND.x, W.LAND.y, 1.5, 0xffc23d, 4); disc(W.LAND.x, W.LAND.y, .35, 0x17303a, 5);
  socks = [[W.START.x + 16, W.START.y - 14], [W.LAND.x + 48, W.LAND.y + 10]].map(([x, y]) => { const g = new T3.Group(), p = new T3.Mesh(new T3.CylinderGeometry(.07, .1, 6, 5), flat(0xfff6e6)); p.position.y = 3; const s = new T3.Mesh(new T3.CylinderGeometry(.55, .22, 3, 7), flat(0xf0503c)); s.rotation.x = Math.PI / 2; s.position.set(0, 0, -1.5); const h = new T3.Group(); h.position.y = 5.8; h.add(s); g.add(p, h); g.position.copy(conv([x, y, W.height(x, y)])); wld.add(g); return h; });
  // oblaki nad stebri
  const cloudM = flat(0xffffff, { emissive: 0x85827c, transparent: true, vertexColors: true });
  clouds = W.TH.map(t => {
    const p = [], col = [], cT = new T3.Color(0xfffdf6), cB = new T3.Color(0xb4c2d0), cc = new T3.Color(), n = 11;
    for (let i = 0; i < n; i++) { const b = new T3.IcosahedronGeometry(1, 1), a = i * 2.4 + W.rnd(), u = Math.sqrt(i / n), q = (98 - 48 * u) * (.85 + W.rnd() * .35), A = b.attributes.position.array; for (let k = 0; k < A.length; k += 3) { const y = Math.max(0, A[k + 1] * q * .92 + q * .5 + (1 - u) * 46); p.push(A[k] * q + Math.cos(a) * u * 175, y, A[k + 2] * q + Math.sin(a) * u * 135); cc.copy(cB).lerp(cT, sstep(0, 48, y)); col.push(cc.r, cc.g, cc.b); } }
    const G = new T3.BufferGeometry(); G.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); G.setAttribute('color', new T3.Float32BufferAttribute(col, 3)); G.computeVertexNormals(); const g = new T3.Mesh(G, cloudM); wld.add(g); return g; });
  // ptice, ki krožijo v stebrih
  const birdG = new T3.BufferGeometry().setAttribute('position', new T3.Float32BufferAttribute([0, 0, .25, -1.3, .28, 0, 0, 0, -.25, 0, 0, .25, 0, 0, -.25, 1.3, .28, 0], 3));
  birds = W.TH.slice(0, 8).flatMap((t, i) => [0, 1].map(k => { const m = new T3.Mesh(birdG, new T3.MeshBasicMaterial({ color: 0x2a3438, side: T3.DoubleSide })); wld.add(m); return { m, t, k, ph: i * 2 + k * 2.4 }; }));
  tags = !W.site ? [] : [...W.site.peaks.map(p => [...p, 1]), ...W.site.towns.map(t => [t[0], t[1], t[2], 0, 0])].map(([n, x, y, h, pk]) => { // napisi vrhov in krajev
      const c = document.createElement('canvas'), k = c.getContext('2d'), txt = pk ? `${n} ${h}` : n, f = pk ? '700 44px Rubik,sans-serif' : '700 44px Rubik,sans-serif'; k.font = f; c.width = Math.ceil(k.measureText(txt).width) + 24; c.height = 66; k.font = f; k.lineWidth = pk ? 8 : 7; k.lineJoin = 'round'; k.strokeStyle = 'rgba(255,246,230,.92)'; k.fillStyle = pk ? '#17303a' : '#0f4a54'; k.textBaseline = 'middle'; k.strokeText(txt, 12, 34); k.fillText(txt, 12, 34);
      const tx = new T3.CanvasTexture(c); tx.colorSpace = T3.SRGBColorSpace; const m = new T3.Sprite(new T3.SpriteMaterial({ map: tx, transparent: true, sizeAttenuation: false, fog: false, depthWrite: false })); m.scale.set(c.width * (pk ? .00082 : .00076), c.height * (pk ? .00082 : .00076), 1); m.position.set(x, W.height(x, y) + (pk ? 70 : 75), -y); wld.add(m); return { m, pk }; });
  }
  // trava in gost gozd okoli pilota: vsaka celica mreže ima vedno isto rastlino
  const hsh = (i, j, k) => { let h = Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(k, 2147483647 - 77) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const GN = 4200, WN = 6500, tuftG = new T3.BufferGeometry(); { const p = []; for (let a = 0; a < 5; a++) { const t = a * 1.256, c = Math.cos(t), s = Math.sin(t), b = .1; p.push(c * .06 - s * b, 0, s * .06 + c * b, c * .06 + s * b, 0, s * .06 - c * b, c * (.35 + .25 * (a & 1)), 1 - .3 * (a & 1), s * (.35 + .25 * (a & 1))); } tuftG.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); tuftG.setAttribute('normal', new T3.Float32BufferAttribute(p.map((v, i) => i % 3 === 1 ? 1 : 0), 3)); }
  const near = (geo, m, n) => { const I = new T3.InstancedMesh(geo, m, n); I.setColorAt(0, new T3.Color()); I.count = 0; I.frustumCulled = false; scene.add(I); I.c = [1e9, 0]; return I; }, tufts = near(tuftG, new T3.MeshBasicMaterial({ color: 0xffffff, side: T3.DoubleSide }), GN), woods = near(new T3.ConeGeometry(1, 1, 5), flat(0xffffff), WN), nO = new T3.Object3D(), nC = new T3.Color();
  function fillNear(I, x0, y0, R, cell, step, make1) { if (Math.hypot(x0 - I.c[0], y0 - I.c[1]) < step) return; I.c = [x0, y0]; let n = 0; const a0 = Math.ceil((x0 - R) / cell), a1 = (x0 + R) / cell, b0 = Math.ceil((y0 - R) / cell), b1 = (y0 + R) / cell, max = I.instanceMatrix.count; for (let i = a0; i < a1; i++) for (let j = b0; j < b1; j++) { if (n >= max) break; const x = (i + hsh(i, j, 1) * .9) * cell, y = (j + hsh(i, j, 2) * .9) * cell, d = Math.hypot(x - x0, y - y0); if (d > R) continue; const k = sstep(R, R * .72, d); if (k > .02 && make1(x, y, k, i, j)) { nO.updateMatrix(); I.setMatrixAt(n, nO.matrix); I.setColorAt(n++, nC); } } I.count = n; I.instanceMatrix.needsUpdate = I.instanceColor.needsUpdate = true; }
  const freshNear = () => { tufts.c = [1e9, 0]; woods.c = [1e9, 0]; };
  function details() { const p = g.p.x, hi = NS.graf === 'visoke', fly = state !== 'meni', agl = p[2] - W.height(p[0], p[1]); tufts.visible = fly && agl < 90; woods.visible = fly && agl < 1200;
    if (tufts.visible) fillNear(tufts, p[0], p[1], hi ? 62 : 36, hi ? 1.75 : 2.6, 3, (x, y, k, i, j) => { if (hsh(i, j, 3) < (LC === LETA.zima ? .72 : .12) || W.forest(x, y) || W.isLake(x, y) || Math.hypot(x - W.LAND.x, y - W.LAND.y) < 21) return 0; const s = (.2 + .3 * hsh(i, j, 4) ** 2) * k, c = hsh(i, j, 5); nO.position.set(x, W.height(x, y) - .03, -y); nO.rotation.y = c * 40; nO.scale.set(s * 1.1, s, s * 1.1); nC.set(c > LC.cvet ? [0xf0e8d0, 0xe8bd3a, 0xa06fc0, 0xffffff, 0xf2d03c][c * 997 % 5 | 0] : LC.bilke[c * 40 & 3]); return 1; });
    if (woods.visible) fillNear(woods, p[0], p[1], hi ? 520 : 300, 12.5, 45, (x, y, k, i, j) => { if (!W.forest(x, y) || taken(x, y)) return 0; const s = (8 + 9 * hsh(i, j, 4)) * k, c = hsh(i, j, 5); nO.position.set(x, W.height(x, y) + s * .85, -y); nO.rotation.y = c * 40; nO.scale.set(s * .34, s * 2, s * .34); nC.set(drevoC(c, W.height(x, y))); return 1; }); }
  // črta od pilota do tal z obročem: neposredno pokaže višino, ko si nizko
  const plumb = new T3.Line(new T3.BufferGeometry().setAttribute('position', new T3.BufferAttribute(new Float32Array(6), 3)), new T3.LineDashedMaterial({ color: 0xfff6e6, dashSize: 1, gapSize: 1, transparent: true, opacity: .8, fog: false })), ring = new T3.Mesh(new T3.RingGeometry(1.5, 1.9, 28), new T3.MeshBasicMaterial({ color: 0xfff6e6, transparent: true, opacity: .85, depthWrite: false, side: T3.DoubleSide, polygonOffset: true, polygonOffsetFactor: -10, polygonOffsetUnits: -10 })); plumb.frustumCulled = false; scene.add(plumb, ring);
  function drawPlumb() { const p = g.p.x, h = W.height(p[0], p[1]), a = p[2] - h, on = NS.crta === '1' && state === 'let' && a > 2.5 && a < 130 && camMode !== 1; plumb.visible = ring.visible = on; if (!on) return; const q = plumb.geometry.attributes.position; q.setXYZ(0, p[0], h, -p[1]); q.setXYZ(1, p[0], p[2] - 1.3, -p[1]); q.needsUpdate = true; plumb.computeLineDistances(); const o = 1 - sstep(80, 130, a), n = normal(p[0], p[1]); plumb.material.opacity = .75 * o; ring.material.opacity = .85 * o; const k = 1 + a / 22; ring.scale.set(k, k, 1); ring.position.set(p[0], h + .3, -p[1]); ring.quaternion.setFromUnitVectors(new T3.Vector3(0, 0, 1), conv(n)); const c = a < 12 ? 0xf0503c : a < 35 ? 0xffc23d : LC === LETA.zima ? 0x17303a : 0xfff6e6; plumb.material.color.set(c); ring.material.color.set(c); }

  // delci zraka
  /* veter: vsaka črta je pot, ki jo zrak prepotuje v sedmih sekundah. Hitrejši veter da daljšo črto, dviganje jo obrne gor, turbulenca jo zvije */
  const PN = 420, PK = 16, PD = .48, PV = PN * (PK * 2 + 3), pp = new Float32Array(PV * 3), pc = new Float32Array(PV * 3), pg = new T3.BufferGeometry(), crte = []; pg.setAttribute('position', new T3.BufferAttribute(pp, 3)); pg.setAttribute('color', new T3.BufferAttribute(pc, 3));
  { const I = []; for (let i = 0; i < PN; i++) { const o = i * (PK * 2 + 3); for (let k = 0; k < PK - 1; k++) { const a = o + k * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } I.push(o + PK * 2, o + PK * 2 + 1, o + PK * 2 + 2); } pg.setIndex(I); }
  const parts = new T3.Mesh(pg, new T3.MeshBasicMaterial({ vertexColors: true, fog: false, side: T3.DoubleSide, transparent: true, opacity: .9, depthWrite: false })); parts.visible = false; parts.frustumCulled = false; scene.add(parts);
  const vA = new T3.Color(0xff7a2e), vB = new T3.Color(0x2459c4), vM = new T3.Color(0xfffaf0), vV = new T3.Color(0xb0208f), vC = new T3.Color(), vR = 115;
  const vTok = (x, y, z) => { const q = air.base(x, y, z), w = q.v; return [w[0], w[1], w[2], Math.min(3, q.parts.rotor * 1.1 + q.parts.steber * 1.5 + q.parts.ozadje * .45), q.parts.rotor]; };
  function vNova(c, o) { // glava črte na naključnem mestu okrog pilota, rep izračunan nazaj proti vetru
    let x = o[0] + (Math.random() * 2 - 1) * vR, y = o[1] + (Math.random() * 2 - 1) * vR; const tla = W.height(x, y) + 3, lo = Math.max(tla, o[2] - 70), hi = Math.max(tla + 25, o[2] + 60); let z = lo + Math.random() * (hi - lo);
    c.h = []; for (let k = 0; k < PK; k++) { const w = vTok(x, y, z); c.h.push([x, y, z, w[2], w[3], w[4]]); x -= w[0] * PD; y -= w[1] * PD; z = Math.max(z - w[2] * PD, W.height(x, y) + 1.5); } c.t = 0; c.a = 0; c.w = null; c.f = Math.random() * 6.3; c.z = 5 + Math.random() * 9; }
  function veterCrte(dt, T) {
    const o = g.p.x, e = cam.position, px = 2 * Math.tan(cam.fov * Math.PI / 360) / innerHeight; let n = 0;
    for (let i = 0; i < PN; i++) {
      const c = crte[i] || (crte[i] = {}); if (!c.h || (c.z -= dt) < -1 || Math.abs(c.h[0][0] - o[0]) > vR * 1.15 || Math.abs(c.h[0][1] - o[1]) > vR * 1.15 || Math.abs(c.h[0][2] - o[2]) > 130) vNova(c, o);
      c.a = Math.min(1, c.a + dt * 1.5); const H = c.h, G = H[0]; if (!c.w || (i + tick2) % 3 === 0) c.w = vTok(G[0], G[1], G[2]);
      const w = c.w; G[0] += w[0] * dt; G[1] += w[1] * dt; G[2] = Math.max(G[2] + w[2] * dt, W.height(G[0], G[1]) + 1.5); G[3] = w[2]; G[4] = w[3]; G[5] = w[4]; if ((c.t += dt) > PD) { c.t = 0; H.pop(); H.unshift([...G]); }
      const vid = c.a * clamp(c.z + 1, 0, 1), P = H.map((q, k) => { const b = q[4] * Math.min(1, k / 3), f = k * 1.25 + T * 3.2 + c.f; return [q[0] + Math.sin(f) * b, q[2] + Math.cos(f * .8) * b * .8, -(q[1] + Math.sin(f * 1.1 + 2) * b)]; });
      let sx = 0, sy = 0, sz = 0, d = 1, tx = 0, ty = 0, tz = 0;
      for (let k = 0; k < PK; k++) {
        const q = P[k], a = P[Math.max(0, k - 1)], b = P[Math.min(PK - 1, k + 1)], ex = q[0] - e.x, ey = q[1] - e.y, ez = q[2] - e.z; let ux = a[0] - b[0], uy = a[1] - b[1], uz = a[2] - b[2]; sx = uy * ez - uz * ey; sy = uz * ex - ux * ez; sz = ux * ey - uy * ex; const l = Math.hypot(sx, sy, sz) || 1; d = Math.hypot(ex, ey, ez); const W2 = Math.max(px * 1.6 * d, .05) * (1 - k / (PK - 1)) ** .7 * vid * sstep(9, 22, d); sx *= W2 / l; sy *= W2 / l; sz *= W2 / l;
        for (const m of [1, -1]) { pp[n] = q[0] + sx * m; pp[n + 1] = q[1] + sy * m; pp[n + 2] = q[2] + sz * m; const v = H[k]; vC.copy(vM).lerp(v[3] > 0 ? vA : vB, clamp(Math.abs(v[3]) / 1.8, 0, 1)).lerp(vV, clamp(v[5] * .9, 0, 1)); pc[n] = vC.r; pc[n + 1] = vC.g; pc[n + 2] = vC.b; n += 3; }
        if (!k) { const L = Math.hypot(ux, uy, uz) || 1; tx = ux / L; ty = uy / L; tz = uz / L; c.s = [sx, sy, sz]; }
      }
      const q = P[0], s3 = c.s, L = Math.hypot(...s3) * 6.5, z0 = n - PK * 6; // puščica na glavi
      for (const [m, u] of [[3.2, 0], [-3.2, 0], [0, 1]]) { pp[n] = q[0] + s3[0] * m + tx * L * u; pp[n + 1] = q[1] + s3[1] * m + ty * L * u; pp[n + 2] = q[2] + s3[2] * m + tz * L * u; pc[n] = pc[z0]; pc[n + 1] = pc[z0 + 1]; pc[n + 2] = pc[z0 + 2]; n += 3; }
    }
    tick2++; pg.attributes.position.needsUpdate = pg.attributes.color.needsUpdate = true;
  }
  let tick2 = 0;

  // ---------------- padalo ----------------
  const CELLS = 24, UP = [[1, 0], [.72, .055], [.42, .1], [.16, .105], [.03, .06], [0, .012]], DN = [[0, .012], [.1, -.028], [.45, -.022], [1, 0]], PROF = [...UP, ...DN.slice(1)], K = PROF.length;
  const wn = CELLS * (K - 1) * 6 + 0, wp = new Float32Array(wn * 3), wg = new T3.BufferGeometry(); wg.setAttribute('position', new T3.BufferAttribute(wp, 3));
  /* Poslikava: vsak model ima svojo stalno risbo na platnu. Zgornja polovica platna je zgornja stran kupole (napadni rob na vrhu),
     spodnja polovica je spodnja stran. Koordinate risbe: s od sredine (0) do konice (1), c od napadnega (0) do izhodnega roba (1). */
  const TW = 1024, TH = 512, paper = document.createElement('canvas'); paper.width = TW; paper.height = TH; const ink = paper.getContext('2d'), skin = new T3.CanvasTexture(paper); skin.colorSpace = T3.SRGBColorSpace; skin.anisotropy = 4;
  { const uv = new Float32Array(wn * 2), vv = i => i < 6 ? .5 * (1 - UP[i][0]) : .5 + .5 * DN[i - 5][0]; let k = 0; const put = (j, i) => { uv[k++] = j / CELLS; uv[k++] = 1 - vv(i); }; for (let j = 0; j < CELLS; j++) for (let i = 0; i < K - 1; i++) { put(j, i); put(j, i + 1); put(j + 1, i); put(j, i + 1); put(j + 1, i + 1); put(j + 1, i); } wg.setAttribute('uv', new T3.BufferAttribute(uv, 2)); }
  const bow = (c0, c1, bend, n = 14) => Array.from({ length: n + 1 }, (_, i) => [i / n, c0 + (c1 - c0) * i / n + bend * Math.sin(Math.PI * i / n)]); // črta od sredine do konice
  const band = (F, col, a, w0, w1 = w0) => F.poly([...a.map(([x, y]) => [x, y - (w0 + (w1 - w0) * x) / 2]), ...a.slice().reverse().map(([x, y]) => [x, y + (w0 + (w1 - w0) * x) / 2])], col), tip = (F, col, s0, s1 = s0) => F.poly([[s0, 0], [1, 0], [1, 1], [s1, 1]], col), mid = (F, col, s0, s1 = s0) => F.poly([[0, 0], [s0, 0], [s1, 1], [0, 1]], col);
  const ART = { ngrav: ['#ff3d6e', ['#ff3d6e', '#141b2e', '#e9ff5a'], F => { for (let i = 0; i < 4; i++) F.poly([[i * .26, 0], [i * .26 + .13, 0], [i * .26 + .25, .5], [i * .26 + .13, 1], [i * .26, 1], [i * .26 + .12, .5]], i % 2 ? '#e9ff5a' : '#141b2e'); }], // osnova, barve za prikaz, risba
    moxie: ['#f7f4ea', ['#f7f4ea', '#27a567', '#ffc93c'], F => { band(F, '#27a567', bow(.2, .75, .1), .34, .2); band(F, '#ffc93c', bow(.46, .95, .1), .08); }],
    bolero: ['#e9583f', ['#e9583f', '#fff1dc', '#7d2434'], F => { tip(F, '#fff1dc', .7, .52); tip(F, '#7d2434', .86, .7); }],
    yeti: ['#cfe8ee', ['#cfe8ee', '#f28c28', '#20445a'], F => { F.poly([[0, 1], [0, .45], [.2, .8], [.34, .42], [.52, .86], [.7, .5], [1, .95], [1, 1]], '#20445a'); band(F, '#f28c28', bow(.08, .08, 0), .16); }],
    alpha: ['#2f62c4', ['#2f62c4', '#ffffff', '#f4b41a'], F => { mid(F, '#ffffff', .34, .14); band(F, '#f4b41a', bow(.93, .93, 0), .14); }],
    prion: ['#ffb52e', ['#ffb52e', '#35536b', '#fff6e6'], F => { for (const x of [.16, .4, .64, .88]) F.disc(x, .52, .17, x === .4 || x === .88 ? '#35536b' : '#fff6e6'); }],
    aonic: ['#14989a', ['#14989a', '#d7f26a', '#0c3f4e'], F => { F.poly([[.1, 0], [.5, 0], [1, .8], [1, 1], [.72, 1]], '#0c3f4e'); F.poly([[.5, 0], [.62, 0], [1, .6], [1, .8]], '#d7f26a'); }],
    atlas: ['#fff3dc', ['#fff3dc', '#5b3fa3', '#ff6f91'], F => { band(F, '#5b3fa3', bow(.86, .3, .12), .32, .16); band(F, '#ff6f91', bow(.58, .1, .12), .1); }],
    buzz: ['#f3cf1d', ['#f3cf1d', '#d5402b', '#232d3a'], F => { F.poly([[0, 0], [.42, 0], [0, .9]], '#232d3a'); F.poly([[.42, 0], [.6, 0], [0, 1.25], [0, .9]], '#d5402b'); tip(F, '#d5402b', .92, .84); }],
    epsilon: ['#7bbf3f', ['#7bbf3f', '#ffffff', '#1d5b45'], F => { F.poly([...bow(.62, .35, -.18), [1, 1], [0, 1]], '#1d5b45'); band(F, '#ffffff', bow(.6, .33, -.18), .07); }],
    ion: ['#e34b8a', ['#e34b8a', '#ffd9e6', '#3a2a68'], F => { for (let i = 0; i < 4; i++) F.poly([[.12 + i * .24, 0], [.24 + i * .24, 0], [.1 + i * .24, 1], [-.02 + i * .24, 1]], i % 2 ? '#3a2a68' : '#ffd9e6'); }],
    knight: ['#26323c', ['#26323c', '#46c7d8', '#f5f2e8'], F => { for (let i = 0; i < 3; i++) F.poly([[0, .12 + i * .28], [.62 - i * .12, .5 + i * .16], [.62 - i * .12, .62 + i * .16], [0, .28 + i * .28]], i === 1 ? '#f5f2e8' : '#46c7d8'); }],
    mentor: ['#f6f6f2', ['#f6f6f2', '#1b7fc2', '#ff7a1a'], F => { F.poly([[.3, 0], [1, 0], [1, 1], [.78, 1]], '#1b7fc2'); F.poly([[.24, 0], [.32, 0], [.8, 1], [.72, 1]], '#ff7a1a'); }],
    iota: ['#8d2b3f', ['#8d2b3f', '#f0b99a', '#f8eee2'], F => { band(F, '#f0b99a', bow(.75, .75, -.3), .2, .1); band(F, '#f8eee2', bow(.93, .9, -.22), .07); }],
    rook: ['#ff6b1f', ['#ff6b1f', '#1e2a33', '#ffe9c9'], F => { for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) F.poly([[i / 5, .34 + j * .33], [(i + 1) / 5, .34 + j * .33], [(i + 1) / 5, .67 + j * .33], [i / 5, .67 + j * .33]], i > 2 ? '#ffe9c9' : '#1e2a33'); }],
    rush: ['#1fa3d8', ['#1fa3d8', '#ffffff', '#0f3b66'], F => { for (let i = 0; i < 3; i++) band(F, i === 1 ? '#ffffff' : '#0f3b66', bow(.25 + i * .22, .8 + i * .06, -.12), .13, .03); }],
    maestro: ['#2d2f45', ['#2d2f45', '#f2473f', '#ffc857'], F => { F.poly([[0, .2], [1, .55], [1, .7], [0, .75]], '#f2473f'); F.poly([[0, .75], [1, .7], [1, .8], [0, .95]], '#ffc857'); }],
    explorer: ['#f1ead8', ['#f1ead8', '#4a7a3d', '#c8672c'], F => { F.poly([[0, .55], [.15, .3], [.3, .55], [.5, .22], [.72, .6], [.86, .4], [1, .62], [1, 1], [0, 1]], '#4a7a3d'); F.poly([[0, .8], [.25, .62], [.55, .85], [.8, .68], [1, .86], [1, 1], [0, 1]], '#c8672c'); }],
    delta: ['#6a45b8', ['#6a45b8', '#c9f04d', '#f4efff'], F => { F.poly([[0, .05], [.5, 1], [.3, 1], [0, .45]], '#c9f04d'); F.poly([[.62, 0], [.8, 0], [1, .5], [1, 1]], '#f4efff'); }],
    codex: ['#ffd84a', ['#ffd84a', '#0f6b73', '#ffffff'], F => { mid(F, '#0f6b73', .12); for (const [a, b] of [[.2, .26], [.34, .38], [.5, .52]]) F.poly([[a, 0], [b, 0], [b + .1, 1], [a + .1, 1]], '#0f6b73'); tip(F, '#ffffff', .82, .92); }],
    artik: ['#e8f5f0', ['#e8f5f0', '#ff4f5e', '#1c7c8c'], F => { F.poly([...bow(.1, .5, .3), [1, 1], [0, 1]], '#1c7c8c'); F.poly([...bow(.45, .7, .25), [1, 1], [0, 1]], '#ff4f5e'); }],
    photon: ['#1d2230', ['#1d2230', '#36e0a1', '#f7f7f7'], F => { for (let i = 0; i < 6; i++) F.poly([[i * .17, 0], [i * .17 + .1 - i * .013, 0], [i * .17 + .22, 1], [i * .17 + .2, 1]], i % 3 === 2 ? '#f7f7f7' : '#36e0a1'); }],
    xenon: ['#d92e3a', ['#d92e3a', '#f5f5f5', '#252a33'], F => { F.poly([[0, 0], [1, 0], [1, .25], [0, .4]], '#252a33'); F.poly([[0, .4], [1, .25], [1, .34], [0, .55]], '#f5f5f5'); }],
    zeno: ['#f5f7fa', ['#f5f7fa', '#ff8c1a', '#24324a'], F => { F.poly([[0, 1], [0, .15], [1, .85], [1, 1]], '#ff8c1a'); F.poly([[0, 1], [0, .55], [1, .95], [1, 1]], '#24324a'); }],
    enzo: ['#0f1c2e', ['#0f1c2e', '#ffe14d', '#3e8ee6'], F => { F.poly([[.08, 0], [.2, 0], [.95, 1], [.6, 1]], '#3e8ee6'); F.poly([[.26, 0], [.32, 0], [1, .82], [1, .98]], '#ffe14d'); mid(F, '#ffe14d', .03); }],
    boom: ['#12b0a2', ['#12b0a2', '#ffffff', '#ff5d3a'], F => { F.poly([[0, 0], [.55, 0], [.18, .55], [0, .55]], '#ffffff'); F.poly([[1, .1], [1, .75], [.3, 1], [.12, 1]], '#ff5d3a'); }] };
  function paint(key) { const [base, , art] = ART[key], w = PG.TYPES[key], n = w.cells || 100; ink.globalAlpha = 1; ink.fillStyle = base; ink.fillRect(0, 0, TW, TH);
    for (const low of [0, 1]) { const Y = c => (low ? 256 : 0) + c * 256; ink.save(); ink.beginPath(); ink.rect(0, low * 256, TW, 256); ink.clip(); const F = { poly: (p, col) => { ink.fillStyle = col; for (const m of [1, -1]) { ink.beginPath(); p.forEach(([a, c], i) => ink[i ? 'lineTo' : 'moveTo'](512 + m * a * 512, Y(c))); ink.fill(); } }, disc: (a, c, q, col) => { ink.fillStyle = col; for (const m of [1, -1]) { ink.beginPath(); ink.ellipse(512 + m * a * 512, Y(c), q * 220, q * 256, 0, 0, 7); ink.fill(); } } }; art(F);
      if (low) { ink.fillStyle = 'rgba(255,255,255,.12)'; ink.fillRect(0, 256, TW, 256); ink.fillStyle = 'rgba(16,24,32,.8)'; ink.fillRect(0, 258, TW, 13); } ink.restore(); }
    for (let i = 0; i < n; i++) { const x = i / n * TW, q = TW / n; if (i % 2) { ink.fillStyle = 'rgba(12,24,34,.055)'; ink.fillRect(x, 0, q, TH); } ink.fillStyle = 'rgba(12,24,34,.24)'; ink.fillRect(x - .55, 0, 1.1, TH); } skin.needsUpdate = true; }
  const wing = new T3.Mesh(wg, new T3.MeshLambertMaterial({ map: skin, side: T3.DoubleSide, flatShading: true, emissive: 0xffffff, emissiveMap: skin, emissiveIntensity: .42 })); wing.frustumCulled = false; scene.add(wing);
  /* Vrvice: na vsaki strani vrste A, B, C in zavora. Iz traku gredo 3 glavne vrvice, vsaka se dvakrat razveji
     do 12 pritrdišč. Vozlišča so točke z maso, odseki med njimi se ne raztegnejo, lahko pa se povesijo. */
  const LX = [], LS = [], ROW = [0xb5301f, 0x26383f, 0x15606b, 0x7a4b12]; // vozlišča {p,v,fix}, odseki {a,b,rest,row}
  { const node = o => LX.push({ p: [0, 0, 0], v: [0, 0, 0], ...o }) - 1, seg = (a, b, row, side, main) => LS.push({ a, b, row, side, main, rest: 0 });
    for (const side of [0, 1]) for (let row = 0; row < 4; row++) {
      const top = node({ fix: 1, riser: 1, row, side }), n = row < 3 ? 12 : 8, per = 4;
      for (let m = 0; m < n / per; m++) {
        const at = k => { const q = m * per + k; return row < 3 ? 11 - q : Math.max(0, 9 - q); }, rib = k => side ? CELLS - at(k) : at(k);
        const c0 = [0, 1, 2, 3].map(rib), n1 = node({ mix: c0, t: .22, row, side, top, ear: row === 0 && m === 2 }), n2 = node({ mix: c0, t: .44, row, side, top }), fork = node({ mix: c0, t: .66, row, side, top });
        seg(top, n1, row, side, 1); seg(n1, n2, row, side, 1); seg(n2, fork, row, side, 1);
        for (const h of [0, 2]) { const c = [c0[h], c0[h + 1]], f2 = node({ mix: c, t: .85, row, side, top }); seg(fork, f2, row, side); for (const j of c) seg(f2, node({ fix: 1, rib: j, row, side }), row, side); }
      }
    } }
  const lp = new Float32Array(LS.length * 6), lcol = new Float32Array(LS.length * 8), lg = new T3.BufferGeometry(); lg.setAttribute('position', new T3.BufferAttribute(lp, 3)); lg.setAttribute('color', new T3.BufferAttribute(lcol, 4));
  { const c = new T3.Color(); LS.forEach((e, i) => { c.set(ROW[e.row]); const o = e.main ? .5 : .27; lcol.set([c.r, c.g, c.b, o, c.r, c.g, c.b, o], i * 8); // črta ne more biti tanjša od ene pike, zato jo stanjša prosojnost
    }); }
  const rowsOf = n => { LS.forEach((e, i) => { if (e.row === 2) lcol[i * 8 + 3] = lcol[i * 8 + 7] = n < 3 ? 0 : e.main ? .5 : .27; }); lg.attributes.color.needsUpdate = true; for (const q of straps) q.m.visible = q.row < 2 || n > 2; };
  const lines = new T3.LineSegments(lg, new T3.LineBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false })); lines.frustumCulled = false; scene.add(lines);
  // trakovi: A, B, C na vsaki strani
  const straps = [0, 1].flatMap(side => [0, 1, 2].map(row => { const m = new T3.Mesh(new T3.BoxGeometry(.006, 1, .018), flat(row ? 0x17303a : 0xf0503c)); scene.add(m); return { m, side, row }; }));
  const pilot = new T3.Group(), hands = [], legs = [], body = new T3.Group();
  { const add3 = (g, c, x, y, z, s, r) => { const m = new T3.Mesh(g, flat(c)); m.position.set(x, y, z); if (s) m.scale.set(...s); if (r) m.rotation.set(...r); body.add(m); return m; };
    add3(new T3.ConeGeometry(.27, 1.25, 7), 0x1f7a86, .72, -.2, 0, [1, 1, .95], [0, 0, -Math.PI / 2 + .1]); add3(new T3.IcosahedronGeometry(.34, 0), 0x17606b, -.05, -.17, 0, [1.15, .85, .85]); add3(new T3.BoxGeometry(.24, .62, .5), 0x17303a, -.24, .1, 0, 0, [0, 0, .28]);
    add3(new T3.BoxGeometry(.26, .52, .42), 0xffc23d, -.08, .2, 0, 0, [0, 0, .22]); add3(new T3.IcosahedronGeometry(.17, 1), 0xfff6e6, -.1, .6, 0); add3(new T3.BoxGeometry(.08, .1, .24), 0x17303a, .05, .6, 0);
    for (const s of [1, -1]) { const h = add3(new T3.BoxGeometry(.09, .12, .09), 0xf0503c, .05, .8, s * .3), a = add3(new T3.CylinderGeometry(.05, .06, 1, 5), 0xffc23d, 0, .5, s * .27); hands.push({ h, a, s }); }
    for (const z of [.13, -.13]) { const L = new T3.Group(); L.position.set(-.08, -.22, z); const a = new T3.Mesh(new T3.BoxGeometry(.16, .62, .17), flat(0x26505a)), b = new T3.Mesh(new T3.BoxGeometry(.3, .13, .15), flat(0x3a2a22)); a.position.y = -.3; b.position.set(.06, -.65, 0); L.add(a, b); body.add(L); legs.push(L); }
    pilot.add(body); scene.add(pilot); }
  const snag = new T3.Mesh(new T3.ConeGeometry(4.2, 17, 5), flat(0x4d7f48)); snag.visible = false; scene.add(snag); // drevo, na katerem obvisiš
  // grude, prah, kapljice in listje ob udarcu
  const CL = 90, bits = Array.from({ length: CL }, () => ({ l: 0 })), bitM = new T3.InstancedMesh(new T3.IcosahedronGeometry(1, 0), flat(0xffffff), CL); bitM.frustumCulled = false; scene.add(bitM); let bitN = 0;
  { const c = new T3.Color(0xffffff); for (let i = 0; i < CL; i++) bitM.setColorAt(i, c); }
  function burst(p, n, power, cols, vel = [0, 0, 0]) { const c = new T3.Color(); for (let i = 0; i < n; i++) { const k = bitN++ % CL, a = Math.random() * 6.3, q = power * (.3 + Math.random() * .7); bits[k] = { p: add(p, [Math.cos(a) * .3, Math.sin(a) * .3, .1]), v: [Math.cos(a) * q * .7 + vel[0] * .4, Math.sin(a) * q * .7 + vel[1] * .4, q * (.5 + Math.random())], l: 1, s: .05 + Math.random() * .13, r: Math.random() * 6 }; bitM.setColorAt(k, c.set(cols[i % cols.length])); } bitM.instanceColor.needsUpdate = true; }
  function drawBits(dt) { const o = new T3.Object3D(); bits.forEach((b, i) => { if (b.l > 0) { b.l -= dt * .42; b.v[2] -= 9.81 * dt; b.p = add(b.p, mul(b.v, dt)); const h = W.height(b.p[0], b.p[1]) + .05; if (b.p[2] < h) { b.p[2] = h; b.v = [b.v[0] * .5, b.v[1] * .5, -b.v[2] * .25]; } o.position.copy(conv(b.p)); o.rotation.set(b.r + b.l * 9, b.r, 0); } o.scale.setScalar(b.l > 0 ? b.s * Math.min(1, b.l * 3) : 0); o.updateMatrix(); bitM.setMatrixAt(i, o.matrix); }); bitM.instanceMatrix.needsUpdate = true; }
  // rezerva: kupola iz 16 krp, vrvice, trak do ramen in vreča
  const RG = 16, RR = 6, rp3 = new Float32Array(RG * RR * 18), rc3 = new Float32Array(RG * RR * 18), rg3 = new T3.BufferGeometry(); rg3.setAttribute('position', new T3.BufferAttribute(rp3, 3)); rg3.setAttribute('color', new T3.BufferAttribute(rc3, 3));
  { const c = new T3.Color(); let k = 0; for (let a = 0; a < RG; a++) for (let u = 0; u < RR; u++) { c.set(u === RR - 1 ? 0xf0503c : a % 4 === 0 ? 0xffc23d : 0xfff6e6); for (let q = 0; q < 6; q++) { rc3.set([c.r, c.g, c.b], k); k += 3; } } }
  const resc = new T3.Mesh(rg3, new T3.MeshLambertMaterial({ vertexColors: true, side: T3.DoubleSide, flatShading: true, emissive: 0x3a3020 })), RL = (RG * 3 + 16) * 6, rl3 = new Float32Array(RL), rlg = new T3.BufferGeometry(); rlg.setAttribute('position', new T3.BufferAttribute(rl3, 3));
  const rLines = new T3.LineSegments(rlg, new T3.LineBasicMaterial({ color: 0x2b2f33, transparent: true, opacity: .4, depthWrite: false })), bag = new T3.Mesh(new T3.BoxGeometry(.34, .24, .26), flat(0xf0503c)), bridle = [0, 1].map(() => new T3.Mesh(new T3.BoxGeometry(.018, 1, .018), flat(0x17303a)));
  for (const m of [resc, rLines, bag, ...bridle]) { m.visible = false; m.frustumCulled = false; scene.add(m); }
  function drawReserve(g, Mp, t) {
    const R = g.rv, on = !!R && state !== 'meni', cloth = on && R.phase > 1; resc.visible = cloth; rLines.visible = on && R.phase > 0; bag.visible = on; bridle.forEach(b => b.visible = cloth); if (!on) return;
    const O = g.p.x, rel = sub(R.x, O), at = rot(Mp, PG.SHO), floor = (q, h) => { const z = W.height(O[0] + q[0], O[1] + q[1]) + h - O[2]; return q[2] < z ? [q[0], q[1], z] : q; };
    const d = sub(rel, at), L = len(d) || 1, n = mul(d, 1 / L), L0 = PG.RES.line + PG.RES.bridle, slack = Math.max(0, L0 - L), sag = Math.sqrt(slack * L0) * .26, o = R.open; let k = 0;
    const seg = (a, b) => { for (const q of [a, b]) { rl3[k++] = q[0]; rl3[k++] = q[2]; rl3[k++] = -q[1]; } }, wavy = (a, b, N2, s, ph) => { let p = a; for (let i = 1; i <= N2; i++) { const u = i / N2, e = Math.sin(Math.PI * u), w = s * .35 * e * Math.sin(u * 11 + ph + t * 7), q = floor([a[0] + (b[0] - a[0]) * u + w, a[1] + (b[1] - a[1]) * u - w * .8, a[2] + (b[2] - a[2]) * u - s * e], .04); seg(p, q); p = q; } };
    bag.position.copy(conv(add(O, cloth ? add(rel, mul(n, .5 + 2.2 * (1 - o))) : rel))); bag.scale.setScalar(cloth ? .55 : 1); bag.rotation.set(R.phase === 1 ? t * 9 : 0, R.phase === 1 ? t * 7 : 0, 0);
    if (!cloth) { if (R.phase > 0) for (let i = 0; i < 4; i++) wavy(at, rel, 16, sag * (1 + i * .12), i * .9); while (k < RL) rl3[k++] = 0; }
    else {
      const conf = floor(add(at, mul(n, Math.min(PG.RES.bridle, L * .25))), .05), e1 = PG.cross(n, Math.abs(n[2]) > .9 ? [1, 0, 0] : [0, 0, 1]), l1 = len(e1), a1 = mul(e1, 1 / l1), a2 = PG.cross(n, a1), lay = land ? clamp(land.t / 2.5, 0, 1) : 0;
      const rad = .16 + 2.75 * Math.pow(o, .8) * (1 + .03 * Math.sin(t * 5.3)), hgt = (3.1 - 1.6 * o) * (1 - .85 * lay), P3 = [];
      for (let u = 0; u <= RR; u++) { const f = u / RR, ring = [], rr = rad * (Math.sin(f * 1.5) * o + (1 - o) * Math.min(1, f * 2.2)), h = hgt * (Math.cos(f * 1.5) * o + (1 - o) * (1 - f)); for (let a = 0; a < RG; a++) { const an = a / RG * 6.2832, q = rr * (1 + (a % 2 ? .05 : -.05) * f + (1 - o) * .5 * Math.sin(a * 2.7 + t * 19 + u) * f + lay * .12 * Math.sin(a * 3.1 + u * 2)), c = Math.cos(an) * q, s = Math.sin(an) * q, H = h - (a % 2 ? 0 : .16 * f * o); ring.push(floor([0, 1, 2].map(i => rel[i] + a1[i] * c + a2[i] * s + n[i] * H), .06 + .1 * (1 - f))); } P3.push(ring); }
      let q = 0; const put = v => { rp3[q++] = v[0]; rp3[q++] = v[2]; rp3[q++] = -v[1]; };
      for (let a = 0; a < RG; a++) for (let u = 0; u < RR; u++) { const b = (a + 1) % RG, A = P3[u][a], B = P3[u][b], C = P3[u + 1][a], E = P3[u + 1][b]; put(A); put(C); put(B); put(B); put(C); put(E); }
      rg3.attributes.position.needsUpdate = true; resc.position.copy(conv(O)); resc.updateMatrixWorld(); rg3.computeVertexNormals();
      for (let a = 0; a < RG; a++) wavy(conf, P3[RR][a], 3, sag * .8, a); while (k < RL) rl3[k++] = 0;
      bridle.forEach((m, i) => { const s = rot(Mp, [-.12, i ? -.2 : .2, .46]), v = sub(conf, s), l = len(v) || 1; m.position.copy(conv(add(O, mul(add(s, conf), .5)))); m.scale.y = l; m.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), conv(mul(v, 1 / l))); });
    }
    rLines.position.copy(conv(O)); rlg.attributes.position.needsUpdate = true;
  }
  /* Senca: obris kupole, nekaj vrvic in pilot, vsaka točka po sončnem žarku spuščena na tla. */
  const SN = CELLS * 12 + 36, shP = new Float32Array(SN * 3), shG = new T3.BufferGeometry(), shL = new Float32Array(10 * 6), shLG = new T3.BufferGeometry(); shG.setAttribute('position', new T3.BufferAttribute(shP, 3)); shLG.setAttribute('position', new T3.BufferAttribute(shL, 3));
  const shadow = new T3.Mesh(shG, new T3.MeshBasicMaterial({ color: 0x14211c, transparent: true, opacity: .5, side: T3.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -8, polygonOffsetUnits: -8 })), shLines = new T3.LineSegments(shLG, new T3.LineBasicMaterial({ color: 0x14211c, transparent: true, opacity: .3, depthWrite: false })); shadow.frustumCulled = shLines.frustumCulled = false; scene.add(shadow, shLines);
  function drawShadow() {
    const S = sunV(), O = g.p.x, c = g.c.x, a0 = O[2] - W.height(O[0], O[1]); const onto = (x, y, z) => { let k = Math.max(0, z - W.height(x, y)) / S[2], X = x, Y = y, h = 0; for (let i = 0; i < 4; i++) { X = x - S[0] * k; Y = y - S[1] * k; h = W.height(X, Y); k = Math.max(0, z - h) / S[2]; } return [X - O[0], h + (taken(X, Y) ? 2.1 : .14) - O[2], -(Y - O[1])]; };
    const R3 = [0, 2, 5], P3 = ribs.map(q => R3.map(i => onto(c[0] + q[i][0], c[1] - q[i][2], c[2] + q[i][1]))); let k = 0; const put = v => { shP[k++] = v[0]; shP[k++] = v[1]; shP[k++] = v[2]; };
    for (let j = 0; j < CELLS; j++) for (let i = 0; i < 2; i++) { const A = P3[j][i], B = P3[j][i + 1], C = P3[j + 1][i], E = P3[j + 1][i + 1]; put(A); put(B); put(C); put(B); put(E); put(C); }
    const bx = g.basis(g.p).x, l = Math.hypot(bx[0], bx[1]) || 1, ux = bx[0] / l, uy = bx[1] / l, m = onto(...O), ring = i => { const t = i / 12 * 6.2832, f = Math.cos(t) * .95 + .25, q = Math.sin(t) * .42; return onto(O[0] + ux * f - uy * q, O[1] + uy * f + ux * q, O[2]); }; for (let i = 0; i < 12; i++) { put(m); put(ring(i)); put(ring(i + 1)); }
    let n = 0; for (const j of [2, 7, 12, 17, 22]) for (const i of [0, 2]) { const e = P3[j][i]; shL.set([m[0], m[1], m[2], e[0], e[1], e[2]], n); n += 6; }
    shadow.position.copy(conv(O)); shLines.position.copy(shadow.position); shG.attributes.position.needsUpdate = shLG.attributes.position.needsUpdate = true; shadow.material.opacity = .3 + .3 * (1 - sstep(8, 160, a0)); shLines.material.opacity = .34 * (1 - sstep(25, 90, a0)); shLines.visible = a0 < 90;
  }
  const lerpSec = (arr, s) => { const x = clamp((s + 1) / 2 * N - .5, 0, N - 1), i = Math.min(N - 2, x | 0); return arr[i] + (arr[i + 1] - arr[i]) * (x - i); };
  const ribs = Array.from({ length: CELLS + 1 }, () => PROF.map(() => [0, 0, 0]));
  let flap = 0;
  const RISER = .5, ribAt = (row, j) => { const q = ribs[j]; if (row === 0) return q[6]; if (row === 1) return q[7]; if (row === 3) return q[8]; const a = q[7], b = q[8]; return [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * .46); };
  const three2 = a => [a[0], -a[2], a[1]]; let ropeInit = true, ropeRest = false;
  function ropes(g, Mp, hb, dt) {
    const rel = sub(g.c.x, g.p.x), bC = g.basis(), pb = g.basis(g.p), wingAt = (row, j) => add(rel, three2(ribAt(row, j)));
    const cw = CAR.map(c => rot(Mp, c)), tops = [0, 1].map(s => { const d = sub(add(rel, mul(bC.y, s ? -1.6 : 1.6)), cw[s]), n = mul(d, 1 / len(d)); return [0, 1, 2].map(r => add(add(cw[s], mul(n, RISER - (r === 0 ? .11 : r === 1 ? .055 : 0) * g.in.bar)), mul(bC.x, .05 - r * .05))); });
    for (const o of LX) if (o.fix && !o.ear) { const q = o.riser ? (o.row < 3 ? tops[o.side][o.row] : hb[o.side]) : wingAt(o.row, o.rib); if (!ropeInit && dt) o.v = mul(sub(q, o.p), 1 / dt); o.p = q; }
    for (const o of LX) if (o.ear) { o.fix = earV > .2 && !land ? 1 : 0; if (!o.fix) continue; const m = o.mix.reduce((a, j) => add(a, wingAt(0, j)), [0, 0, 0]), T = LX[o.top].p, nat = add(T, mul(sub(mul(m, 1 / o.mix.length), T), .22)), k = sstep(.28, .9, earV), q = add(nat, mul(sub(hb[o.side], nat), k)); if (dt) o.v = [0, 0, 0]; o.p = q; }
    if (ropeInit) { for (const o of LX) if (!o.fix) { const m = o.mix.reduce((a, j) => add(a, wingAt(o.row, j)), [0, 0, 0]), T = LX[o.top].p; o.p = add(T, mul(sub(mul(m, 1 / o.mix.length), T), o.t)); o.v = [0, 0, 0]; } if (!ropeRest) { ropeRest = true; for (const e of LS) e.rest = len(sub(LX[e.a].p, LX[e.b].p)) * (e.row === 3 && e.main ? 1.02 : 1.0015); } ropeInit = false; }
    if (dt > 0) {
      const n = Math.max(1, Math.ceil(dt / .009)), h = dt / n, air = mul(g.p.v, -1), acc = sub([0, 0, -9.81], g.aP || [0, 0, 0]);
      for (let s = 0; s < n; s++) {
        for (const o of LX) if (!o.fix) { o.q = o.p; o.v = o.v.map((v, i) => v + (acc[i] + (air[i] - v) * 1.6) * h); o.p = add(o.p, mul(o.v, h)); if (land || state === 'start') { const lo = W.height(g.p.x[0] + o.p[0], g.p.x[1] + o.p[1]) + .05 - g.p.x[2]; if (o.p[2] < lo) o.p[2] = lo; } }
        for (let it = 0; it < 14; it++) for (let c = 0; c < LS.length; c++) {
          const e = LS[it & 1 ? LS.length - 1 - c : c], A = LX[e.a], B = LX[e.b], dx = B.p[0] - A.p[0], dy = B.p[1] - A.p[1], dz = B.p[2] - A.p[2], L = Math.sqrt(dx * dx + dy * dy + dz * dz), R = e.rest - (e.row === 3 && e.main ? g.in[e.side ? 'br' : 'bl'] * .035 : 0);
          if (L <= R) continue; const wa = A.fix ? 0 : 1, wb = B.fix ? 0 : 1; if (!(wa + wb)) continue; const k = (L - R) / L / (wa + wb);
          if (wa) A.p = [A.p[0] + dx * k, A.p[1] + dy * k, A.p[2] + dz * k]; if (wb) B.p = [B.p[0] - dx * k, B.p[1] - dy * k, B.p[2] - dz * k];
        }
        for (const o of LX) if (!o.fix) o.v = o.p.map((p, i) => clamp((p - o.q[i]) / h, -25, 25) * .995);
      }
    }
    let k = 0; for (const e of LS) for (const i of [e.a, e.b]) { const p = LX[i].p; lp[k++] = p[0]; lp[k++] = p[2]; lp[k++] = -p[1]; }
    lines.position.copy(conv(g.p.x)); lg.attributes.position.needsUpdate = true;
    const X = conv(pb.x); for (const { m, side, row } of straps) { const a = add(cw[side], mul(pb.x, .012 - row * .012)), b = tops[side][row], d = sub(b, a), L = len(d), y = conv(mul(d, 1 / L)), z = y.clone().cross(X).normalize(), x = z.clone().cross(y).negate(); z.crossVectors(x, y); m.quaternion.setFromRotationMatrix(new T3.Matrix4().makeBasis(z, y, x.clone())); if (new T3.Matrix4().makeBasis(z, y, x).determinant() < 0) m.quaternion.setFromRotationMatrix(new T3.Matrix4().makeBasis(z.negate(), y, x)); m.scale.y = L; m.position.copy(conv(add(g.p.x, mul(add(a, b), .5)))); }
  }
  let zg = 0; // vidna stopnja polnega zloma
  function drawWing(g, t, dT = 0) {
    const Mc = mat(g.c.q), wr = g.wrapped ? sstep(0, .9, g.wrapped) : 0; zg += ((g.st || 0) - zg) * Math.min(1, (dT || 1) * (g.st > zg ? 6 : 4)); const Z = wr || land ? 0 : sstep(0, 1, zg);
    for (let j = 0; j <= CELLS; j++) {
      const s = j / CELLS * 2 - 1, as = Math.abs(s), th = -s * P.halfArc, c = Math.max(.42, Math.sqrt(1 - .86 * s * s)) * P.kc, f = lerpSec(g.f, s), k = 1 - sstep(.05, .97, f), sep = lerpSec(g.sep, s);
      const b = (s < 0 ? g.in.bl : g.in.br) * (.32 + .78 * Math.pow(as, .7)), xq = -P.sweep * s * s, ny = Math.sin(th), nz = Math.cos(th), fl = (land ? Math.max(0, 1 - land.t / 2.5) : 1) * ((k * .22 + sep * .05) * Math.sin(t * 23 + j * 1.9) + k * .12 * Math.sin(t * 37 + j * 4.1)), lay = land ? clamp(land.t / 2.2, 0, 1) : 0;
      const tuck = k * c * (1 - .75 * Z), sx = 1 - .12 * k * as;
      /* Polni zlom: konici gresta naprej in noter (podkev), lok se podre, tetiva se skrči in naguba, zadnji rob vlečeta zavori dol.
         Razdalja do pilota ostane skoraj enaka, ker jo držijo vrvice. */
      let mx = 0, my = 0, mz = 0; if (Z) { const half = P.R * Math.sin(P.halfArc), a = [xq, P.R * Math.sin(th), P.R * Math.cos(th) - P.R - P.zm], o = [P.xr, 0, P.zRiser], b = [a[0] - .1 * half + .62 * half * Math.pow(as, 1.7), a[1] * (1 - .5 * as), a[2] + .1 * half * as * as + .22 * Math.sin(t * 5.3 + j * .9) * (.4 + as)], L = len(sub(a, o)) * (.985 - .03 * Math.sin(j * 2.1)), d = sub(b, o), q = mul(d, L / len(d)); mx = (o[0] + q[0] - a[0]) * Z; my = (o[1] + q[1] - a[1]) * Z; mz = (o[2] + q[2] - a[2]) * Z; }
      const gub = Z * c * (.17 * Math.sin(j * 2.6 + 1) + .1 * Math.sin(j * 1.15 + t * 7) + .07 * Math.sin(t * 19 + j * 3.7));
      PROF.forEach(([u, h], i) => {
        const front = sstep(.62, 0, u);
        let x = xq + c * (.25 - u) - tuck * front * .72, n = h * c * (1.25 - 1.0 * k) - tuck * (front * .42 + .10 + .16 * as) + fl * (.4 + front);
        if (u > .6) n -= b * c * .3 * Math.pow((u - .6) / .4, 1.4) - fl * .3;
        if (Z) { x = xq + (x - xq) * (1 - .42 * Z) + Z * c * .16 * Math.sin(j * 1.7 + t * 6 + u * 3); n = n * (1 - .35 * Z) + gub * (.35 + u) - Z * c * .34 * u * u; x += mx; }
        const y = P.R * Math.sin(th) * sx + ny * n + my, z = P.R * Math.cos(th) - P.R - P.zm + nz * n + mz, q = ribs[j][i], o = rot(Mc, [x, y, z]); if (wr) { const e = sub(g.c.x, g.p.x); for (let v = 0; v < 3; v++) { const m = e[v] + o[v]; o[v] = m * (1 - .82 * wr) + wr * .32 * Math.sin(j * 1.7 + i * 2.3 + v * 2.1 + t * (land ? 0 : 6)) - e[v]; } } if ((land && !land.tree) || state === 'start') { const gx = g.c.x[0] + o[0], gy = g.c.x[1] + o[1], low = W.height(gx, gy) + .04 + .1 * (i < 6 ? 1 : 0) + .16 * lay * (1 + Math.sin(j * 2.3 + i)) - g.c.x[2]; if (o[2] < low) o[2] = low; } q[0] = o[0]; q[1] = o[2]; q[2] = -o[1];
      });
    }
    let k = 0; const put = q => { wp[k++] = q[0]; wp[k++] = q[1]; wp[k++] = q[2]; };
    for (let j = 0; j < CELLS; j++) for (let i = 0; i < K - 1; i++) { const a = ribs[j][i], b = ribs[j][i + 1], c = ribs[j + 1][i], d = ribs[j + 1][i + 1]; put(a); put(b); put(c); put(b); put(d); put(c); }
    wg.attributes.position.needsUpdate = true; wing.position.copy(conv(g.c.x)); wing.updateMatrixWorld(); wg.computeVertexNormals();
    // pilot
    const Mp = mat(g.p.q), q = g.p.q; pilot.position.copy(conv(g.p.x)); pilot.quaternion.set(q[1], q[3], -q[2], q[0]); body.rotation.x = g.in.shift * .22;
    const O = g.p.x, hb = [];
    hands.forEach((H, i) => { // [naprej, gor, vstran]; roka, ki meče rezervo, seže k ročki in zamahne
      const br = i ? g.in.br : g.in.bl; let q = [.08, .82 - br * .95, .3 + br * .1]; const R = g.rv; if (earV > 0 && !land) { const a = sstep(0, .28, earV), b = sstep(.28, .95, earV), up = [.16, 1.12, .2], dn = [.2, .5, .4]; q = q.map((v, j) => { v += (up[j] - v) * a; return v + (dn[j] - v) * b; }); }
      if (R && !land) { if ((R.side > 0 ? 0 : 1) === i) { const T = R.t, a = sstep(0, .16, T), b = sstep(.22, .42, T), c = sstep(1.1, 2, T), grab = [.12, -.12, .3], out = [-.1, .5, 1.0], calm = [.1, .75, .3]; q = q.map((v, j) => { v += (grab[j] - v) * a; v += (out[j] - v) * b; return v + (calm[j] - v) * c; }); } else if (g.reel > 0) q = [.25, .55 - .4 * Math.abs(Math.sin(R.t * 4)) * (g.reel < 1 ? 1 : 0), .22]; }
      H.h.position.set(q[0], q[1], -H.s * q[2]); const A = new T3.Vector3(-.08, .4, -H.s * .2), B = H.h.position, d = B.clone().sub(A); H.a.position.copy(A).addScaledVector(d, .5); H.a.scale.y = d.length(); H.a.quaternion.setFromUnitVectors(new T3.Vector3(0, 1, 0), d.normalize()); hb.push(rot(Mp, [q[0], H.s * q[2], q[1]])); });
    ropes(g, Mp, hb, dT);
    { const agl = g.p.x[2] - W.height(g.p.x[0], g.p.x[1]), out = state !== 'meni' && (agl < 16 || !!land), sp = Math.hypot(g.p.v[0], g.p.v[1]), rn = land ? (land.kind === 'lep' ? sp : 0) : agl < 1.4 ? sp : 0; body.children[0].visible = !out; legs.forEach((L, i) => { L.visible = out; L.rotation.z = rn > .4 ? Math.sin(t * (6 + rn) + i * Math.PI) * .75 : land && land.kind !== 'lep' && land.r < .8 ? .7 - i * 1.1 : agl > 1.5 ? .35 : 0; }); }
    // senca
    drawShadow();
    drawReserve(g, Mp, t);
  }

  // ---------------- krmiljenje ----------------
  const key = {}, hold = {}, ctl = { bl: 0, br: 0, bar: 0, shift: 0 }, touch = { l: 0, r: 0, on: false }, coarse = matchMedia('(pointer:coarse)').matches;
  let fast = false, land = null, shake = 0, warned = false, ears = false, resq = false, orbit = [0, 0], camMode = 0, earV = 0, slow = false, paused = false, show = false, sound = store.get('zvok', '1') === '1';
  const press = (id, v) => $(id).setAttribute('aria-pressed', v), GAME = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Space'];
  const setCam = () => { camMode = (camMode + 1) % 3; orbit = [0, 0]; say(['Pogled od zadaj', 'Pogled iz sedeža', 'Pogled od strani'][camMode], '', 1); };
  const setSlow = () => { slow = !slow; press('bSlow', slow); }, setAir = () => { show = !show; parts.visible = show; press('bAir', show); if (show) { say('Veter je viden', 'Daljša črta je hitrejši veter. Oranžna gre gor, modra dol, vijugasta je turbulenca.', 1); crte.length = 0; }; };
  const setSnd = () => { sound = !sound; store.set('zvok', sound ? '1' : '0'); press('bSnd', sound); vol(); }, setFast = v => { fast = v; press('bFast', v); }, setEars = () => { ears = !ears; if (!ears && state === 'let' && P.group !== 'A') { say('Ušesa ostanejo notri', coarse ? 'Cukaj obe zavori: kratko povleci in spusti' : 'Cukaj ↓: kratko potegni in spusti', 1); hintT = 5; } document.querySelector('[data-k=ears]').setAttribute('aria-pressed', ears); };
  const throwRes = () => { if (state === 'let' && !resq) { resq = true; resOpen = false; say('Met rezerve'); } };
  let resOpen = false; const watchRes = () => { if (g.rv && !resOpen && g.rescue > .85) { resOpen = true; thud(5); shake = .25; say('Rezerva je odprta', 'Pilot zbira glavno krilo, pripravi noge', 1); } };
  addEventListener('keydown', e => {
    if (!$('menu').hidden) { menuKey(e); return; }
    if (GAME.includes(e.code)) e.preventDefault(); if (e.ctrlKey || e.metaKey) return; if (e.repeat) return; key[e.code] = true;
    ({ KeyC: setCam, KeyM: setSlow, KeyH: () => setFast(!fast), KeyT: setAir, KeyR: throwRes, Digit4: setEars, KeyP: pause, Escape: pause })[e.code]?.();
  });
  addEventListener('keyup', e => key[e.code] = false); addEventListener('blur', () => { for (const k in key) key[k] = false; });
  for (const b of document.querySelectorAll('#ex button')) { const k = b.dataset.k; if (k === 'ears') b.onclick = setEars; else if (k === 'res') b.onclick = throwRes; else { b.onpointerdown = e => { if (k === 'bar' && state === 'start' && coarse) { runT = !runT; runLabel(); return; } hold[k] = true; try { b.setPointerCapture(e.pointerId) } catch { } }; b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => hold[k] = false; } }
  document.querySelectorAll('#hud button').forEach(b => b.addEventListener('click', () => b.blur()));
  /* cel zaslon: kjer ga okvir ne dovoli (Google Sites), se igra odpre v svojem zavihku */
  { const el = document.documentElement, moze = document.fullscreenEnabled || document.webkitFullscreenEnabled, okvir = window.top !== window, claude = /claude|anthropic/.test(location.hostname), B = [$('bFull'), $('mFull')];
    const full = () => { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else if (moze) { const q = (el.requestFullscreen || el.webkitRequestFullscreen).call(el); q?.catch?.(() => { if (okvir && !claude) window.open(location.href, '_blank'); }); } else window.open(location.href, '_blank'); };
    for (const b of B) { b.hidden = !moze && (!okvir || claude); b.onclick = () => { full(); b.blur(); }; }
    const osv = () => { const on = !!(document.fullscreenElement || document.webkitFullscreenElement); for (const b of B) b.textContent = on ? 'Zapri cel zaslon' : 'Cel zaslon'; }; document.addEventListener('fullscreenchange', osv); document.addEventListener('webkitfullscreenchange', osv); }
  $('bCam').onclick = setCam; $('bAir').onclick = setAir; $('bSlow').onclick = setSlow; $('bFast').onclick = () => setFast(!fast); $('bSnd').onclick = setSnd; $('bMenu').onclick = () => pause();
  if (coarse) { $('kD').hidden = true; $('kT').hidden = false; for (const [id, s] of [['padL', 'l'], ['padR', 'r']]) { const p = $(id); p.hidden = false; let y0 = 0; p.onpointerdown = e => { p.setPointerCapture(e.pointerId); y0 = e.clientY; }; p.onpointermove = e => { if (p.hasPointerCapture(e.pointerId)) touch[s] = clamp((e.clientY - y0) / 150, 0, 1); }; p.onpointerup = p.onpointercancel = () => touch[s] = 0; } }
  let drag = null; $('c').addEventListener('pointerdown', e => { drag = [e.clientX, e.clientY]; $('c').setPointerCapture(e.pointerId); }); $('c').addEventListener('pointermove', e => { if (!drag) return; orbit[0] -= (e.clientX - drag[0]) * .006; orbit[1] = clamp(orbit[1] + (e.clientY - drag[1]) * .005, -1.4, 1.4); drag = [e.clientX, e.clientY]; }); $('c').addEventListener('pointerup', () => drag = null); $('c').addEventListener('dblclick', () => orbit = [0, 0]);
  function controls(dt) {
    const BD = P.group === 'Akro' ? .6 : opt.M === 'akro' ? .7 : .85, pad = navigator.getGamepads?.()[0], full = key.ShiftLeft || key.ShiftRight ? 1 : .58, dn = key.ArrowDown;
    let L = key.ArrowLeft || dn ? full : 0, R = key.ArrowRight || dn ? full : 0, B = key.ArrowUp || hold.bar ? 1 : 0, S = null;
    if (full < 1 && !dn) { if (L) L = key.KeyA ? BD : .5; if (R) R = key.KeyD ? BD : .5; } // ena zavora: krog; z nagibom telesa: spirala
    const deep = dn && full < 1; if (deep) L = R = 1; // obe zavori: hitro do polovice, nato počasi naprej do zloma
    L = Math.max(L, touch.l); R = Math.max(R, touch.r); if (touch.l && !touch.r) L = Math.min(L, BD); if (touch.r && !touch.l) R = Math.min(R, BD); if (key.KeyA) S = -1; if (key.KeyD) S = 1;
    if (pad) { L = Math.max(L, pad.buttons[6]?.value || 0); R = Math.max(R, pad.buttons[7]?.value || 0); if (Math.abs(pad.axes[0]) > .12) S = pad.axes[0]; B = Math.max(B, pad.buttons[0]?.value || 0); }
    if (!B) barLock = false; if (barLock || state === 'start') B = 0; // ↑ po vzletu postane speed šele, ko ga enkrat spustiš
    const go = (k, v, up, dw) => { const d = v - ctl[k]; ctl[k] += clamp(d, -dw * dt, up * dt); };
    const st = [g.stuckSide(0) > .1, g.stuckSide(1) > .1], quick = g.c.w[1] > .25 || g.ahead > .35; const up = k => deep && ctl[k] > .55 ? .2 : quick || (k === 'bl' ? st[0] : st[1]) ? 2.3 : 1; // cukanje in lovljenje prestrela potrebujeta hiter poteg
    if (S === null && (st[0] || st[1])) S = 0; const pred = g.st > 0 || (g.rec > .55 && g.sep[5] > .6), dol = k => pred && ctl[k] < .56 ? .5 : 2.6; go('bl', L, up('bl'), dol('bl')); go('br', R, up('br'), dol('br')); // iz zloma gredo roke najprej do polovice, da se krilo napolni
    const low = Math.min(ctl.bl, ctl.br); if (low < .5) warned = false; if (low > .74 && !warned && !ev) { warned = true; say('Zavore so globoko', 'Krilo je tik pred zlomom'); } go('bar', B, .7, 1.6); go('shift', S ?? clamp((ctl.br - ctl.bl) * 1.8, -1, 1), 3, 3);
    const I = g.in, pull = (k, on) => { const v = on ? 1 : 0; I[k] += clamp(v - I[k], -dt * 6, dt * 5); };
    Object.assign(I, ctl); earV = clamp(earV + (ears ? dt / 2.1 : -dt / 1), 0, 1); I.ears = clamp((earV - .28) / .72, 0, 1); I.rescue = resq; pull('al', key.Digit1 || hold.al); pull('ac', key.Digit2 || hold.ac); pull('ar', key.Digit3 || hold.ar);
  }

  // ---------------- zvok ----------------
  let AC, mg, osc, og, wf, wgain; const vol = () => { if (mg) mg.gain.setTargetAtTime(sound ? NS.zvok / 8 : 0, AC.currentTime, .03); }; function audio() {
    if (AC) { AC.resume?.(); return; } try {
      AC = new (window.AudioContext || window.webkitAudioContext)(); mg = AC.createGain(); mg.connect(AC.destination); mg.gain.value = 0; vol(); osc = AC.createOscillator(); osc.type = 'triangle'; og = AC.createGain(); og.gain.value = 0; osc.connect(og).connect(mg); osc.start();
      const b = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .9 + (Math.random() * 2 - 1) * .1; d[i] = l * 3; }
      const s = AC.createBufferSource(); s.buffer = b; s.loop = true; wf = AC.createBiquadFilter(); wf.type = 'bandpass'; wf.Q.value = .7; wgain = AC.createGain(); wgain.gain.value = 0; s.connect(wf).connect(wgain).connect(mg); s.start();
    } catch { AC = null; }
  }
  function thud(v, wet) { if (!AC || !sound) return; try { const t = AC.currentTime, a = clamp(v / 12, .08, .9), o = AC.createOscillator(), og2 = AC.createGain(); o.frequency.setValueAtTime(wet ? 210 : 120, t); o.frequency.exponentialRampToValueAtTime(34, t + .25); og2.gain.setValueAtTime(a * .8, t); og2.gain.exponentialRampToValueAtTime(.001, t + .35); o.connect(og2).connect(mg); o.start(t); o.stop(t + .4);
    const b = AC.createBuffer(1, AC.sampleRate * .5, AC.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, wet ? 1.5 : 4); const n = AC.createBufferSource(), f = AC.createBiquadFilter(), g2 = AC.createGain(); n.buffer = b; f.type = 'lowpass'; f.frequency.value = wet ? 2600 : 900; g2.gain.value = a * .7; n.connect(f).connect(g2).connect(mg); n.start(t); } catch { } }
  let blipT = 0; const blip = hz => { if (!AC || !sound) return; try { const t = AC.currentTime, o = AC.createOscillator(), q = AC.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(hz, t); o.frequency.exponentialRampToValueAtTime(hz * 1.5, t + .06); q.gain.setValueAtTime(.09, t); q.gain.exponentialRampToValueAtTime(.001, t + .13); o.connect(q).connect(mg); o.start(t); o.stop(t + .15); } catch { } };
  let beep = 0; function noise(dt) {
    if (!AC) return; const on = sound && state === 'let' && !paused, now = AC.currentTime; let v = 0;
    if (on && vario > .15) { beep += dt * (1.6 + vario * 1.1); v = beep % 1 < .5 ? .05 : 0; osc.frequency.setTargetAtTime(480 + 130 * Math.min(vario, 7), now, .01); } else if (on && vario < -2.8) { v = .03; osc.frequency.setTargetAtTime(Math.max(130, 300 + vario * 18), now, .05); }
    if (state === 'meni' && blipT > now) v = .05; else v *= NS.vario / 7;
    GLASBA.tick(AC, mg, state === 'meni' && sound && NS.glasba > 0 && !document.hidden, NS.glasba / 7); og.gain.setTargetAtTime(v, now, .012); const a = g.air, f = flap * (.5 + .5 * Math.sin(performance.now() / 14)); wf.frequency.setTargetAtTime(220 + a * 42, now, .1); wgain.gain.setTargetAtTime(on ? clamp((a - 3) * .012, .01, .25) * NS.veter / 6 + f * .3 : 0, now, .04);
  }

  // ---------------- potek ----------------
  const PLACE = { // ime, višina štarta, višina pristanka, kraj pristanka, opomba
    prebold: ['Prebold, šolski hrib', 359, 292, 'Prebold', 'Nizek travnat hrib za prve polete.'], slajka: ['Slajka, zgornji štart', 818, 425, 'nad Hotavljami', ''], slajka2: ['Slajka, spodnji štart', 760, 425, 'nad Hotavljami', ''], gabrska: ['Gabrška gora', 894, 382, 'dolina Sore', ''], blegos: ['Blegoš', 1534, 425, 'nad Hotavljami', ''],
    drazgoska: ['Dražgoška gora', 1134, 500, 'Rudno', 'Kratek in strm štart na robu Jelovice.'], drazgose: ['Dražgoše, spodnji štart', 813, 500, 'Rudno', 'Travnik nad spomenikom.'],
    ratitovec: ['Ratitovec', 1624, 445, 'Železniki', ''], kriska: ['Kriška gora', 1463, 466, 'Senično', ''], gozd: ['Gozd', 913, 466, 'Senično', ''],
    slivnica: ['Slivnica', 1060, 553, 'polje pri Martinjaku', 'Pod tabo je Cerkniško jezero.'], racna: ['Racna gora', 889, 581, 'Vrhnika pri Ložu', 'Štart nad Loško dolino.'], lijak: ['Lijak', 584, 63, 'Livešče', 'Rob Trnovskega gozda nad Vipavsko dolino.'], kovk: ['Kovk', 843, 109, 'Log pri Vipavi', 'Rob planote Gora nad Vipavsko dolino.'],
    xc: ['Blegoš', 1534, 425, 'nad Hotavljami', 'Obratni točki sta Ratitovec in Bevkov vrh.'], bohinj: ['Bohinjsko jezero', 1525, 538, 'Stara Fužina', 'Začneš v zraku. Tarča je na polju pri Stari Fužini.'] }, KS = Object.keys(PLACE).filter(k => k !== 'bohinj' && k !== 'xc'), data = {}; let here = '?', busy = 0;
  const MODE = {
    sola: ['Šola Prebold', 'Dvig krila, vzlet, zavoji in mehak pristanek na nizkem hribu.'], prosto: ['Prosto letenje', 'Izberi vzletišče in leti, kamor želiš.'], vaje: ['Vaje nad Bohinjem', 'Sedem nalog v zraku, od kroga do zloma.'], akro: ['Akro nad Bohinjem', 'Nihaji, visoki zavoji in looping.'],
    pika: ['Pika tekma Slajka', 'Trije pristanki, šteje razdalja do sredine v centimetrih.'], xc: ['XC Poljanska dolina', 'Blegoš, Ratitovec, Bevkov vrh, Hotavlje. Okoli 37 km.'] }, KM = Object.keys(MODE),
    SKLOP = { vaje: ['Vaje', 'Prvi vzleti v Preboldu, naloge nad jezerom in akro.', ['sola', 'vaje', 'akro'], 'sk_vaje'], tekma: ['Tekmovanje', 'Pristanek v piko ali dolg prelet po dolini.', ['pika', 'xc'], 'sk_tekma'], prosto: ['Prosto letenje', 'Izberi vzletišče in leti, kamor želiš.', ['prosto'], 'prosto'] };
  const place = () => ({ sola: 'prebold', vaje: 'bohinj', akro: 'bohinj', pika: 'slajka2', xc: 'xc' })[opt.M] || opt.S, inAir = () => place() === 'bohinj';
  const ROSE = [['S', 0], ['SV', 45], ['V', 90], ['JV', 135], ['J', 180], ['JZ', 225], ['Z', 270], ['SZ', 315]], roseN = a => ROSE[Math.round(((a % 360) + 360) % 360 / 45) % 8][0], AZ = { prebold: 12, slajka: 114, slajka2: 92, gabrska: 189, blegos: 168, xc: 168, ratitovec: 202, kriska: 179, gozd: 203, drazgoska: 182, drazgose: 196, slivnica: 198, racna: 250, lijak: 229, kovk: 188, hrib: 180, bohinj: 90 };
  const windMs = () => opt.V === '' ? W.AIR[opt.A].wind * (opt.M === 'xc' ? .65 : 1) : +opt.V;
  const windOpt = () => opt.W === 'auto' ? 'auto' : +opt.W;
  let pop = 0, turn = 0; // vrtenje modela v meniju
  const baza0 = k => k === 'xc' ? 2750 : clamp(Math.round((PLACE[k][1] + 950) / 50) * 50, 1900, 2600), baza = k => opt.B === '' ? baza0(k) : Math.round((PLACE[k][1] + +opt.B) / 50) * 50; // meja oblakov, shranjena kot višina nad štartom
  let state = 'meni', g = new Glider(), air = new W.Air('termika'), acc = 0, tick = 0, wind = [], vario = 0, run = 0, stats, opt = { S: store.get('start', 'slajka'), A: store.get('zrak', 'termika'), T: store.get('krilo', 'nb'), M: store.get('igra', 'prosto'), W: store.get('veter', 'auto'), V: store.get('moc', ''), B: store.get('oblaki', ''), L: store.get('letni', 'poletje') }, calm = 0, camP = null, look = null, dirS = [0, -1, 0], endT = 0;
  if (!W.AIR[opt.A]) opt.A = 'termika'; if (!LETA[opt.L]) opt.L = 'poletje'; if (opt.V !== '' && !(+opt.V >= 0 && +opt.V <= 10)) opt.V = ''; if (opt.B !== '' && !(+opt.B >= 300 && +opt.B <= 2000)) opt.B = ''; if (!KS.includes(opt.S)) opt.S = 'slajka'; if (!MODE[opt.M]) opt.M = 'prosto'; if (opt.W !== 'auto' && !ROSE.some(r => String(r[1]) === opt.W)) opt.W = 'auto';
  const HD = -Math.PI / 2;
  opt.T = { a: 'moxie', nb: 'buzz', b: 'mentor', c: 'delta', d: 'xenon' }[opt.T] || opt.T; if (!ART[opt.T]) opt.T = 'buzz';
  const FLY = {ngrav:[46,52,7.6],moxie:[36,45,7.2],bolero:[36,45,7.2],yeti:[37,46,7.3],alpha:[37,46,7.3],prion:[36,45,7.2],aonic:[38,51,7.9],atlas:[39,52,8.1],buzz:[39,53,8.3],epsilon:[39,53,8.2],ion:[39,53,8.3],knight:[40,54,8.5],mentor:[41,58,9.4],iota:[41,57,9.2],rook:[41,58,9.3],rush:[41,59,9.6],maestro:[41,59,9.7],explorer:[41,60,9.8],delta:[42,62,10.4],codex:[42,62,10.6],artik:[42,64,10.9],photon:[43,65,11.2],xenon:[43,68,11.8],zeno:[44,70,12.1],enzo:[44,72,12.8],boom:[44,73,13.2]}, // v igri izmerjeno: hitrost brez speeda, s speedom, drsno razmerje
    KT = PG.WINGS.map(w => w.key), GR = [...new Set(PG.WINGS.map(w => w.group))], bar = (n, t, w) => `<dt>${n}</dt><dd><i style="width:${Math.round(clamp(w, .03, 1) * 100)}%"></i></dd><dd>${t}</dd>`, setPaint = () => paint(opt.T);
  const drawOpt = () => {
    { const k = place(), z = baza(k); $('rB').value = z - PLACE[k][1]; $('oB').textContent = `${fmt(z)} m`; $('bI').textContent = opt.A === 'miren' ? 'V mirnem zraku so stebri šibki, oblaki so majhni.' : `${fmt(z - PLACE[k][1])} m nad štartom. Pod vsakim kumulusom je steber.`; if (here === k) W.setBase(z); }
    { const [n, a, b, l, o] = PLACE[place()], free = opt.M === 'prosto'; $('nS').textContent = n; $('sI').textContent = o; $('sI').hidden = !o; $('sP').style.visibility = $('sN').style.visibility = free ? '' : 'hidden'; $('fak').innerHTML = [[inAir() ? 'Začetek' : 'Štart', `${fmt(a)} m`], ['Pristanek', `${fmt(b)} m`], [inAir() ? 'Višina' : 'Vzlet na', inAir() ? '1000 m' : roseN(AZ[place()])]].map(([x, y]) => `<dt>${x}</dt><dd>${y}</dd>`).join(''); for (const e of $('mL').children) e.setAttribute('aria-pressed', SKLOP[e.dataset.s][2].includes(opt.M)); }
    { const az = AZ[place()], off = a => Math.abs(((a - az + 540) % 360) - 180); for (const b of $('oW').children) { const v = b.dataset.v; b.setAttribute('aria-pressed', v === opt.W); b.classList.toggle('dober', v !== 'auto' && off(+v) <= 50); } const o = opt.W === 'auto' ? 0 : off(+opt.W); $('wI').textContent = o < 50 ? `Piha na štart (${roseN(opt.W === 'auto' ? az : +opt.W)}). Pobočje pred tabo nosi.` : o < 100 ? 'Bočni veter. Krilo te bo na štartu vleklo vstran.' : 'Hrbtni veter. Vzlet bo težak, za grebenom je rotor.'; const ms = windMs(); $('rV').value = ms; $('oV').textContent = `${fmt(ms, 1)} m/s, ${fmt(ms * 3.6)} km/h`; if (ms < .3) $('wI').textContent = inAir() ? 'Brezvetrje.' : 'Brezvetrje. Teci odločno, pobočje ne nosi.'; else if (ms > 6.9) $('wI').textContent += ' Za jadralno padalo je to premočno, višje te lahko nese nazaj.'; else if (inAir()) $('wI').textContent = `Veter ${roseN(opt.W === 'auto' ? AZ[place()] : +opt.W)}.`; } $('oW').firstChild.textContent = inAir() ? 'Dolinski' : 'Na štart'; for (const [id, k] of [['oA', 'A'], ['oL', 'L']]) for (const b of $(id).children) b.setAttribute('aria-pressed', b.dataset.v === opt[k]);
    const w = PG.TYPES[opt.T], [v0, v1, gl] = FLY[opt.T], q = w.group === 'Akro' ? .4 : 1 - w.z / 5.1; $('nT').textContent = w.name; $('tN2').textContent = `Padalo ${w.nr} od ${KT.length}`; $('tI').textContent = w.note; $('dC').innerHTML = ART[opt.T][1].map(c => `<i style="background:${c}"></i>`).join('');
    $('bars').innerHTML = bar('Hitrost', `${v0}–${v1} km/h`, (v1 - 36) / 38) + bar('Drsenje', `1 : ${fmt(gl, 1)}`, (gl - 5) / 8.5) + bar('Odpušča', q > .8 ? 'veliko' : q > .55 ? 'srednje' : q > .3 ? 'malo' : 'skoraj nič', q); $('pod').innerHTML = [['Razred', w.cls], ['Vitkost', fmt(w.ar, 2)], ['Celice', w.cells || '–'], ['Vrste vrvic', w.rows]].map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join(''); for (const b of $('oR').children) b.setAttribute('aria-pressed', b.dataset.v === w.group);
  };
  /* zamenja kraj; datoteka z reliefom se prenese šele, ko jo izbereš */
  let letoTu = '';
  async function setPlace() {
    const key = place(), my = ++busy; if (key === here && letoTu === opt.L) { idle(); return; }
    const go = $('go'), lab = document.querySelector('#teren .go'); go.disabled = true; go.textContent = 'Nalagam …'; lab.textContent = 'Nalagam teren …'; try {
      if (key !== 'hrib' && !data[key]) { const q = await fetch(`${key}.json`); if (!q.ok) throw 0; data[key] = await q.json(); } if (my !== busy) return;
      await new Promise(r => setTimeout(r, 30)); if (my !== busy) return; W.use(key === 'hrib' ? null : data[key]); W.setBase(baza(key)); buildWorld(); here = key; letoTu = opt.L; freshNear(); idle(); go.disabled = false; go.textContent = 'Poleti'; lab.textContent = 'Izberi padalo';
    } catch (e) { if (my !== busy) return; if (e) console.error(e); $('sI').hidden = false; $('sI').textContent = 'Terena ni bilo mogoče naložiti. Izberi ga še enkrat.'; go.textContent = 'Poleti'; lab.textContent = 'Izberi padalo'; if (here === '?') { W.use(null); buildWorld(); here = 'hrib'; idle(); } }
  }
  $('oW').innerHTML = '<button data-v="auto">Na štart</button>' + ROSE.map(([n, a]) => `<button data-v="${a}">${n}</button>`).join('');
  // ---- zasloni menija: glavni, igra, teren, garaža
  let scr = 'glavni', back = []; const SCR = [...document.querySelectorAll('.scr')], shown = () => $(scr), inBtns = () => [...shown().querySelectorAll('button,input')].filter(b => b.offsetParent);
  function go(id, keep) { if (!keep) back.push(scr); scr = id; for (const e of SCR) e.hidden = e.id !== id; orbit = [0, 0]; camK = 0; const f = id === 'igra' || id === 'sklop' ? shown().querySelector('[aria-pressed=true]') || shown().querySelector('button') : shown().querySelector('.p,.go') || shown().querySelector('[data-back]'); f?.focus({ preventScroll: true }); }
  const goBack = () => { if (scr === 'premor') resume(); else if (back.length) { blip(420); go(back.pop(), 1); } };
  function menuKey(e) { const c = e.code, t = document.activeElement?.type; if (c === 'Escape' || (c === 'KeyP' && scr === 'premor')) { e.preventDefault(); goBack(); return; } if (t === 'range' || t === 'color') { if (c === 'ArrowLeft' || c === 'ArrowRight') return; }
    const h = { ArrowLeft: -1, ArrowRight: 1 }[c], v = { ArrowUp: -1, ArrowDown: 1 }[c]; if (h && scr === 'teren' && opt.M === 'prosto') { e.preventDefault(); step('S', KS, h); } else if (h && scr === 'garaza') { e.preventDefault(); step('T', KT, h); } else if (v && scr === 'garaza') { e.preventDefault(); const L = GR.length; pickGr(GR[(GR.indexOf(PG.TYPES[opt.T].group) + v + L) % L]); }
    else if (h || v) { e.preventDefault(); const L = inBtns(), i = L.indexOf(document.activeElement); L[(i + (h || v) + L.length) % L.length]?.focus(); } }
  const karta = (d, slika, ime, opis) => `<button ${d}><img src="${slika}.webp" alt="" width="720" height="628"><span><b>${ime}</b><small>${opis}</small></span></button>`,
    izberi = m => { opt.M = m; store.set('igra', opt.M); if (opt.M === 'sola' && +windMs() > 4) { opt.V = ''; opt.A = 'miren'; store.set('moc', ''); store.set('zrak', 'miren'); } drawOpt(); setPlace(); go('teren'); };
  const odpri = k => { const [ime, , L] = SKLOP[k]; if (L.length < 2) return izberi(L[0]); $('sH').textContent = ime; $('sL').style.setProperty('--n', L.length); $('sL').innerHTML = L.map(m => karta(`data-m="${m}" aria-pressed="${m === opt.M}"`, m, ...MODE[m])).join(''); for (const b of $('sL').children) b.onclick = () => izberi(b.dataset.m); go('sklop'); };
  $('mL').innerHTML = Object.keys(SKLOP).map(k => karta(`data-s="${k}"`, SKLOP[k][3], SKLOP[k][0], SKLOP[k][1])).join(''); for (const b of $('mL').children) b.onclick = () => odpri(b.dataset.s);
  for (const m of KM) new Image().src = `${m}.webp`; // da podmeni odpre že s slikami
  for (const b of document.querySelectorAll('[data-go]')) b.onclick = () => go(b.dataset.go); for (const b of document.querySelectorAll('[data-back]')) b.onclick = goBack;
  $('menu').addEventListener('click', e => { if (e.target.closest('button') && !e.target.closest('[data-back]')) { audio(); blip(620); } }); for (const n of ['pointerdown', 'keydown']) addEventListener(n, () => { if (state === 'meni') audio(); });
  function pause() { if (state === 'meni' || state === 'konec') return; paused = true; for (const k in key) key[k] = false; back = []; $('hud').hidden = true; $('menu').hidden = false; go('premor', 1); }
  function resume() { paused = false; $('menu').hidden = true; $('hud').hidden = false; $('msg').style.opacity = 0; msgT = 0; document.activeElement?.blur(); }
  $('pN').onclick = resume; $('pZ').onclick = () => start(); $('pM').onclick = () => menu();
  const saveN = () => { store.set('nast', JSON.stringify(NS)); vol(); }, drawN = () => { for (const k of ['zvok', 'glasba', 'vario', 'veter']) $('n_' + k).value = NS[k]; for (const k of ['opoz', 'crta', 'graf']) for (const b of $('n_' + k).children) b.setAttribute('aria-pressed', b.dataset.v === NS[k]); };
  for (const k of ['zvok', 'glasba', 'vario', 'veter']) $('n_' + k).oninput = e => { NS[k] = +e.target.value; if (k === 'zvok' && !sound) setSnd(); saveN(); if (k === 'vario' && AC && NS.vario) { blip(480 + NS.vario * 12); } }; for (const k of ['opoz', 'crta', 'graf']) $('n_' + k).onclick = e => { const b = e.target.closest('button'); if (b) { NS[k] = b.dataset.v; saveN(); drawN(); freshNear(); } }; drawN();
  const useWing = () => { PG.setWing(opt.T); setPaint(); rowsOf(P.rows); ropeRest = false; idle(); }, step = (k, list, d) => { opt[k] = list[(list.indexOf(opt[k]) + d + list.length) % list.length]; store.set({ T: 'krilo', S: 'start', M: 'igra' }[k], opt[k]); drawOpt(); if (k === 'S' || k === 'M') setPlace(); else if (k === 'T') { useWing(); pop = 1; } blip(560); }, pickGr = q => { opt.T = PG.WINGS.find(w => w.group === q).key; store.set('krilo', opt.T); drawOpt(); useWing(); pop = 1; blip(560); };
  $('oR').innerHTML = GR.map(q => `<button data-v="${q}">${q}</button>`).join(''); $('oR').onclick = e => { const b = e.target.closest('button'); if (b) pickGr(b.dataset.v); };
  for (const [id, k, L, d] of [['tP', 'T', KT, -1], ['tN', 'T', KT, 1], ['sP', 'S', KS, -1], ['sN', 'S', KS, 1]]) $(id).onclick = () => step(k, L, d);
  for (const [id, k, n] of [['oA', 'A', 'zrak'], ['oW', 'W', 'veter']]) $(id).onclick = e => { const b = e.target.closest('button'); if (b) { opt[k] = b.dataset.v; store.set(n, opt[k]); if (k === 'A') { opt.V = ''; store.set('moc', ''); } drawOpt(); } };
  $('oL').onclick = e => { const b = e.target.closest('button'); if (!b || b.dataset.v === opt.L) return; opt.L = b.dataset.v; store.set('letni', opt.L); drawOpt(); setPlace(); };
  $('rB').oninput = e => { opt.B = e.target.value; store.set('oblaki', opt.B); drawOpt(); };
  $('rV').oninput = e => { opt.V = e.target.value; store.set('moc', opt.V); drawOpt(); };
  let msgT = 0; function say(a, b = '', info = 0, stay, must) { if (!must && (NS.opoz === 'brez' || (NS.opoz === 'nevarna' && info))) return; const m = $('msg'); m.textContent = a; if (b) { const s = document.createElement('small'); s.textContent = b; m.append(s); } m.className = info ? 'info' : ''; m.style.opacity = 1; msgT = stay ? 1e9 : info ? 2 : 2.6; }
  let lau = null, tries = 0, barLock = false, runT = false, stage = 0;
  const run0 = () => key.KeyS ? -1 : key.KeyW || hold.bar || runT || navigator.getGamepads?.()[0]?.buttons[0]?.pressed ? 1 : 0; // W teci, S ustavi in stopi nazaj
  function newTry() { // krilo leži za pilotom, vse na novo
    const y = W.START.y; lau = new LA.Launch(air, (W.height(0, y) - W.height(0, y - 25)) / 25, Math.max(.45, (opt.M === 'sola' ? .6 : 1) * Math.pow(.85, tries))); g.reset({ pos: [0, y, W.height(0, y) + .95], heading: HD, speed: 0, sink: 0 }); g.p.v = [0, 0, 0]; Object.assign(ctl, { bl: 0, br: 0, bar: 0, shift: 0 }); runT = false; stage = 0; ropeInit = true; camP = null; $('lib').style.display = ''; runLabel(); hang(0);
    say(tries ? 'Poskusi znova' : 'Štart', coarse ? 'Tapni Teci' : air.d[1] < -.3 ? 'Hrbtni veter: teci hitreje ali izberi drugo smer' : Math.abs(air.d[0]) > .6 ? 'Bočni veter bo vlekel krilo vstran' : 'Drži W in teci, puščice so zavore', 1); msgT = 4;
  }
  const runLabel = () => { const b = document.querySelector('[data-k=bar]'), on = state === 'start'; $('ex').classList.toggle('tla', on); b.firstChild.textContent = on ? 'Teci ' : 'Speed '; b.querySelector('kbd').textContent = on ? 'W' : '↑'; b.setAttribute('aria-pressed', on && runT); };
  function hang(dt) { // iz modela štarta postavi pilota in krilo
    const l = lau, p = g.p, x = p.x[0] + l.u * dt, y = p.x[1] - l.v * dt, z = W.height(x, y) + .95 - .05 * Math.abs(Math.sin(T * 9)) * Math.min(1, l.v / 3); p.v = [l.u, -l.v, dt ? (z - p.x[2]) / dt : 0]; p.x = [x, y, z]; p.q = LA.quat(HD, clamp(l.u * .06, -.25, .25), .04 + .03 * l.v);
    g.c.q = LA.quat(HD, l.ph, l.th); g.c.x = sub(add(p.x, [0, 0, .35]), rot(mat(g.c.q), [P.xr, 0, P.zRiser])); g.air = l.va || 0; g.g = 1;
    const ov = sstep(20 * D, 35 * D, l.th), sd = sstep(26 * D, 48 * D, Math.abs(l.ph)); for (let i = 0; i < N; i++) { const e = sec[i], low = l.ph > 0 ? e.s < 0 : e.s > 0; g.f[i] = clamp(l.f * (1 - .75 * ov * (1 - .5 * Math.abs(e.s))) * (1 - (low ? .8 * sd * Math.abs(e.s) : 0)), .05, 1); g.sep[i] = 0; }
  }
  function launchStep(dt) {
    const l = lau, s = key.KeyA ? 1 : key.KeyD ? -1 : 0; air.t += dt; const n = Math.max(1, Math.ceil(dt / .009)); for (let i = 0; i < n && !l.off; i++) l.step(dt / n, run0(), ctl.bl, ctl.br, s, coarse); hang(dt); vario = 0;
    if (!l.fail && !l.off && Math.hypot(g.p.x[0], g.p.x[1] - W.START.y) > 125) l.fail = 'travnik';
    if (l.fail) { if (!l.said) { l.said = l.t; tries++; shake = .12; if (l.fail === 'naprej') say('Krilo te je prehitelo', coarse ? 'Prej povleci obe zavori' : 'Prej ujemi z ↓'); else if (l.fail === 'travnik') say('Zmanjkalo je travnika', air.d[1] < .3 ? 'S tem vetrom tukaj ne boš vzletel' : 'Ujemi krilo prej in teci odločno'); else say('Krilo je padlo ' + (l.ph > 0 ? 'na levo' : 'na desno'), coarse ? (l.ph > 0 ? 'Prej zavri desno' : 'Prej zavri levo') : l.ph > 0 ? 'Stopi levo z A in vleci →' : 'Stopi desno z D in vleci ←'); } if (l.t - l.said > 2.3) newTry(); return; }
    if (stage === 0 && l.th > -48 * D) { stage = 1; say('Krilo se dviga', coarse ? 'Ujemi ga z obema zavorama' : 'Ujemi ga z ↓, preden te prehiti', 1); }
    if (stage === 1 && l.hold > .35) { stage = 2; if (opt.M === 'sola' && tk.i === 0) { tk.i = solaI = 1; showTask(); } say('Krilo je nad glavo', coarse ? 'Teci naprej in ga drži na sredini' : 'A in D pod krilo, puščice ga vlečejo nazaj', 1); }
    if (l.off) { // odlepiš se: prevzame prava fizika
      const L = 7.4, p = g.p.x; g.p.v = [l.u, -l.v, (W.height(p[0], p[1] - 1) - W.height(p[0], p[1])) * l.v]; g.c.v = add(g.p.v, [l.dph * L, -l.dth * L, 0]); g.c.w = [0, 0, 0]; g.p.w = [0, 0, 0]; g.lb = [ctl.bl, ctl.br]; g.soft = 1; state = 'let'; barLock = true; runT = false; tries = 0; wind = []; air.set(g.p.x); $('lib').style.display = 'none'; runLabel(); say('Letiš!', '', 1); if (opt.M === 'sola') { while (tk.i < 2) { tk.i++; } solaI = Math.max(solaI, 2); showTask(); }
    }
  }
  function start() {
    if ($('go').disabled) return; audio(); if (opt.M === 'pika' && pk.length >= 3) pk = []; store.set('zrak', opt.A); if (PLACE[here]) W.setBase(baza(here)); podObl = 0; sled2 = [g.p.x.slice()]; air = new W.Air(opt.A, windOpt(), windMs()); air.t = 20; taskReset(); setFast(false); earV = 0; ears = resq = wrapSaid = wasBad = false; cukN = hintT = badT = surgeT = 0; ev = ''; barLock = runT = false; $('lib').style.display = 'none'; snag.visible = false; $('ex').hidden = false; $('wing').style.visibility = ''; land = null; shake = 0; bits.forEach(b => b.l = 0); wind = []; press0(); Object.assign(ctl, { bl: 0, br: 0, bar: 0, shift: 0 }); acc = vario = calm = 0; paused = false; camP = null; dirS = [0, -1, 0]; orbit = [0, 0]; back = [];
    if (inAir()) { ropeInit = true; const p = [W.LAKE.x, W.LAKE.y + 300, W.LAKE.z + (opt.M === 'akro' ? 1500 : 1000)]; air.set(p); g.reset({ pos: p, heading: HD, wind: air.b.v }); state = 'let'; runLabel(); say(opt.M === 'akro' ? 'Tisoč petsto metrov nad jezerom' : 'Tisoč metrov nad Bohinjskim jezerom', 'Naloge so na levi', 1); }
    else { state = 'start'; tries = 0; newTry(); }
    stats = { t: 0, max: -1e9, up: 0, x0: g.p.x.slice(), far: 0, col: 0, z0: g.p.x[2] }; $('menu').hidden = $('end').hidden = true; $('hud').hidden = false; $('go').blur(); window.focus();
  }
  function press0() { document.querySelector('[data-k=ears]').setAttribute('aria-pressed', false); }
  /* zemljevid leta: sever je zgoraj, barva poti pove, kje si se dvigal */
  let sled2 = [], podObl = 0;
  function zemljevid() {
    const cv = $('eM'), w = 420, h = 300, dpr = Math.min(2, devicePixelRatio || 1), k = cv.getContext('2d'); cv.width = w * dpr; cv.height = h * dpr; k.scale(dpr, dpr);
    const E = W.local(1, 0), N = W.local(0, 1), en = (x, y) => [x * E[0] + y * E[1], x * N[0] + y * N[1]], P = [...sled2, [...g.p.x, 0]], Q = P.map(p => en(p[0], p[1])), L = W.LAND, T = en(L.x, L.y), box = A => [Math.min(...A.map(a => a[0])), Math.max(...A.map(a => a[0])), Math.min(...A.map(a => a[1])), Math.max(...A.map(a => a[1]))];
    let b = box(Q); const sir = Math.max(b[1] - b[0], b[3] - b[2]), mx = (b[0] + b[1]) / 2, my = (b[2] + b[3]) / 2; if (Math.hypot(T[0] - mx, T[1] - my) < Math.max(1300, sir * 2.4)) b = box([...Q, T]);
    const cx = (b[0] + b[1]) / 2, cy = (b[2] + b[3]) / 2, m = Math.max((b[1] - b[0]) / (w - 70), (b[3] - b[2]) / (h - 70), 1000 / w), X = e => w / 2 + (e - cx) / m, Y = n => h / 2 - (n - cy) / m, XY = (x, y) => { const q = en(x, y); return [X(q[0]), Y(q[1])]; };
    const c = 3, gw = w / c, gh = h / c, I = k.createImageData(gw, gh), Z = new Float32Array((gw + 1) * (gh + 1)), at = (i, j) => { const e = cx + (i * c - w / 2) * m, n = cy - (j * c - h / 2) * m; return [e * E[0] + n * N[0], e * E[1] + n * N[1]]; }; let lo = 1e9, hi = -1e9;
    for (let j = 0; j <= gh; j++) for (let i = 0; i <= gw; i++) { const q = at(i, j), z = W.height(q[0], q[1]); Z[j * (gw + 1) + i] = z; lo = Math.min(lo, z); hi = Math.max(hi, z); }
    const kor = hi - lo > 900 ? 100 : hi - lo > 300 ? 50 : 20;
    for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const o = j * (gw + 1) + i, z = Z[o], dx = (Z[o + 1] - z) / (m * c), dy = (Z[o + gw + 1] - z) / (m * c), q = at(i, j), s = clamp(1 + (dx + dy) * .55, .55, 1.28), t = (z - lo) / Math.max(60, hi - lo); let C = W.isLake(q[0], q[1]) ? [92, 176, 190] : LC.karta[W.forest(q[0], q[1]) ? 0 : 1].map((v, i) => v + [18, 9, 28][i] * t); const f = Math.floor(z / kor), cr = f !== Math.floor(Z[o + 1] / kor) || f !== Math.floor(Z[o + gw + 1] / kor) ? .87 : 1, v = (j * gw + i) * 4; for (let a = 0; a < 3; a++) I.data[v + a] = Math.min(255, C[a] * s * cr); I.data[v + 3] = 255; }
    const t2 = document.createElement('canvas'); t2.width = gw; t2.height = gh; t2.getContext('2d').putImageData(I, 0, 0); k.imageSmoothingEnabled = true; k.imageSmoothingQuality = 'high'; k.drawImage(t2, 0, 0, w, h);
    k.lineCap = k.lineJoin = 'round'; k.strokeStyle = '#5fb0c0'; k.lineWidth = 1.4; k.beginPath(); for (const q of W.RIVERS || []) if (typeof q[0] === 'number') { k.moveTo(...XY(q[0], q[1])); k.lineTo(...XY(q[2], q[3])); } k.stroke();
    for (const q of W.ROADS || []) { const R = q[1]; if (!Array.isArray(R?.[0])) continue; k.beginPath(); R.forEach((p, i) => k[i ? 'lineTo' : 'moveTo'](...XY(p[0], p[1]))); k.strokeStyle = '#7d8488'; k.lineWidth = q[0] ? 1.8 : 1.1; k.stroke(); }
    const zas = [], nap = (t, x, y, f = '600 12px Rubik,sans-serif', ob) => { k.font = f; const l = k.measureText(t).width, A = [x - l / 2, y - 12, x + l / 2, y + 4]; if (!ob && (A[0] < 4 || A[2] > w - 4 || A[1] < 30 || A[3] > h - 4 || zas.some(B => A[0] < B[2] && A[2] > B[0] && A[1] < B[3] && A[3] > B[1]))) return; zas.push(A); k.textAlign = 'center'; k.lineWidth = 3.5; k.strokeStyle = '#fff6e6'; k.strokeText(t, x, y); k.fillStyle = '#17303a'; k.fillText(t, x, y); };
    const pot = () => { k.beginPath(); P.forEach((p, i) => k[i ? 'lineTo' : 'moveTo'](X(Q[i][0]), Y(Q[i][1]))); k.stroke(); }; k.strokeStyle = '#17303a'; k.lineWidth = 5; pot();
    for (let i = 1; i < P.length; i++) { const v = P[i][3] || 0; k.strokeStyle = v > .3 ? '#ff7a2e' : v < -2.2 ? '#4f8fe8' : '#fff6e6'; k.lineWidth = 2.8; k.beginPath(); k.moveTo(X(Q[i - 1][0]), Y(Q[i - 1][1])); k.lineTo(X(Q[i][0]), Y(Q[i][1])); k.stroke(); }
    const krog = (x, y, R, f) => { k.beginPath(); k.arc(x, y, R, 0, 7); k.fillStyle = f; k.fill(); k.lineWidth = 2; k.strokeStyle = '#17303a'; k.stroke(); }, tx = X(T[0]), ty = Y(T[1]);
    if (opt.M === 'xc') for (const [n, x, y] of W.site?.tps || []) { const q = XY(x, y); krog(...q, 5, '#ffc23d'); nap(n, q[0], q[1] - 10); }
    krog(tx, ty, 7, '#fff'); krog(tx, ty, 2.5, '#f0503c'); const a = [X(Q[0][0]), Y(Q[0][1])], z = [X(Q[Q.length - 1][0]), Y(Q[Q.length - 1][1])]; krog(...a, 5.5, '#1f7a86'); krog(...z, 5.5, '#f0503c');
    nap(state === 'konec' && inAir() ? 'Začetek' : 'Štart', a[0], a[1] < 26 ? a[1] + 20 : a[1] - 11, '700 13px Rubik,sans-serif', 1); if (Math.hypot(z[0] - a[0], z[1] - a[1]) > 34 && Math.hypot(z[0] - tx, z[1] - ty) > 30) nap('Konec', z[0], z[1] + 21, '700 13px Rubik,sans-serif', 1); if (Math.hypot(a[0] - tx, a[1] - ty) > 30) nap('Tarča', tx, ty + 23, '700 13px Rubik,sans-serif', 1);
    for (const q of W.site?.towns || []) nap(q[0], ...XY(q[1], q[2])); for (const q of W.site?.peaks || []) { const v = XY(q[1], q[2]); nap('▲ ' + q[0], v[0], v[1]); }
    const u = [100, 200, 500, 1000, 2000, 5000, 10000].filter(v => v / m < 130).pop() || 100, ul = u / m, ut = u < 1000 ? u + ' m' : u / 1000 + ' km'; k.fillStyle = '#fff6e6'; k.fillRect(8, 8, ul + 62, 20); k.strokeStyle = k.fillStyle = '#17303a'; k.lineWidth = 2; k.beginPath(); k.moveTo(14, 15); k.lineTo(14, 21); k.lineTo(14 + ul, 21); k.lineTo(14 + ul, 15); k.stroke(); k.font = '600 12px Rubik,sans-serif'; k.textAlign = 'left'; k.fillText(ut, 20 + ul, 23);
    krog(w - 21, 21, 13, '#fff6e6'); k.fillStyle = '#f0503c'; k.beginPath(); k.moveTo(w - 21, 11); k.lineTo(w - 16, 23); k.lineTo(w - 26, 23); k.fill(); k.fillStyle = '#17303a'; k.font = '700 9px Rubik,sans-serif'; k.textAlign = 'center'; k.fillText('S', w - 21, 31);
    let D = 0; for (let i = 1; i < P.length; i++) D += Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); return D;
  }
  function menu(to) { pk = []; paused = false; state = 'meni'; back = []; go(typeof to === 'string' ? to : 'glavni', 1); orbit = [0, 0]; $('menu').hidden = false; $('hud').hidden = $('end').hidden = true; idle(); }
  function idle() { land = null; snag.visible = false; ropeInit = true; { const s = W.site; g.reset({ pos: s ? [-130, -330, Math.max(W.height(-130, -330) + 95, s.z - 5)] : [-160, 700, 1480], heading: s ? -1.2 : -.5 }); } air = new W.Air(opt.A, windOpt(), windMs()); air.t = 20; air.set(g.p.x); camP = null; dirS = [.87, -.5, 0]; }
  const normal = (x, y) => { const e = 3, a = (W.height(x + e, y) - W.height(x - e, y)) / (2 * e), b = (W.height(x, y + e) - W.height(x, y - e)) / (2 * e), l = Math.hypot(a, b, 1); return [-a / l, -b / l, 1 / l]; };
  const SOIL = [0x7a5a3a, 0x5f452d, 0x9cad55, 0xc9b27a], LEAF = [0x3f6e45, 0x5e8c49, 0x7a5a3a], DROP = [0xd8f0f2, 0x7cc4cf, 0xffffff];
  function touchdown(vz, vh, tree, water) {
    const tilt = g.basis(g.p).z[2] < .55, kind = water ? 'voda' : tree ? 'drevo' : resq ? (vz > 7.8 ? 'crash' : 'pade') : vz > 4 || (vh > 13 && vz > 1.5) || vh > 17 || tilt ? 'crash' : vz > 2.2 || vh > 9.5 ? 'pade' : 'lep', hit = Math.hypot(vz, vh * .5);
    land = { kind, t: 0, tree, hits: 0, r: kind === 'lep' ? .95 : .34, hit }; g.aP = [0, 0, 0]; ctl.bl = ctl.br = ctl.bar = ctl.shift = 0; Object.assign(g.in, ctl, { al: 0, ar: 0, ac: 0 });
    if (kind === 'crash' || kind === 'pade') { const v = g.p.v, h = Math.hypot(v[0], v[1]) || 1, k = clamp(hit * (kind === 'crash' ? 1.1 : .55), 2, 11); g.p.w = PG.inv(mat(g.p.q), [-v[1] / h * k, v[0] / h * k, (Math.random() - .5) * k * .8]); }
    if (kind === 'voda') { burst(g.p.x, 60, 4 + hit * .5, DROP); shake = .3; thud(hit, 1); } if (kind === 'drevo') { const v = g.p.v, h = Math.hypot(v[0], v[1]) || 1, x = g.p.x[0] + v[0] / h * 4.6, y = g.p.x[1] + v[1] / h * 4.6; snag.position.copy(conv([x, y, W.height(x, y) + 8])); snag.visible = true; burst(g.p.x, 40, 3 + hit * .3, LEAF, g.p.v); shake = .3; thud(hit * .6); g.p.w = [1.5, 1, .5]; }
    return kind;
  }
  function after(dt) { // kaj se dogaja po dotiku: koprca se pilot, krilo se uleže
    const L = land, p = g.p, c = g.c; L.t += dt; const [x, y] = p.x, gr = W.height(x, y), n = normal(x, y), up = g.basis(p).z; let goal = [0, 0, 1], stiff = 6;
    if (L.kind === 'drevo') { const k = Math.exp(-dt * 5); p.v = [p.v[0] * k, p.v[1] * k, p.v[2] * k]; p.x = add(p.x, mul(p.v, dt)); p.x[2] = Math.max(p.x[2], gr + 3); stiff = 3; }
    else {
      p.v[2] -= 9.81 * dt; p.x = add(p.x, mul(p.v, dt)); if (L.kind === 'pade' && L.t > 2.1) L.r += (.95 - L.r) * Math.min(1, dt * 4);
      const floor = W.height(p.x[0], p.x[1]) + (L.kind === 'voda' ? -.15 + .08 * Math.sin(L.t * 3) : L.r), vn = PG.dot(p.v, n);
      if (p.x[2] <= floor) {
        p.x[2] = floor;
        if (vn < 0) { const big = -vn > 1.6 && L.kind !== 'lep' && L.kind !== 'voda', e = big ? (L.kind === 'crash' ? .38 : .18) : 0; p.v = sub(p.v, mul(n, (1 + e) * vn)); if (big || !L.hits) { L.hits++; if (L.kind !== 'lep' && L.kind !== 'voda') { const q = L.kind === 'crash' ? 1 : .45; p.v = [p.v[0] * .72, p.v[1] * .72, p.v[2]]; burst([p.x[0], p.x[1], gr], Math.round(clamp(-vn * 7 * q, 5, 45)), clamp(-vn * .6, 1.5, 7), SOIL, p.v); shake = Math.max(shake, clamp(-vn * .09 * q, .05, 1)); thud(-vn * q + (L.hits < 2 ? L.hit * .5 * q : 0)); } } }
        const f = Math.exp(-dt * (L.kind === 'voda' ? 3 : L.kind === 'lep' ? 2.2 : L.t > 1.4 ? 9 : 2.8)); p.v[0] *= f; p.v[1] *= f;
      }
      if (L.kind === 'crash' || (L.kind === 'pade' && L.t < 2.1)) { goal = [up[0], up[1], .12]; const l = len(goal) || 1; goal = mul(goal, 1 / l); stiff = L.t < .7 ? 0 : 5; }
    }
    // zasuk pilota
    const M = mat(p.q), ww = rot(M, p.w), ax = PG.cross(up, goal), k = stiff ? Math.min(1, dt * 5) : 0; p.w = PG.inv(M, ww.map((w, i) => w + (ax[i] * stiff - w) * k - (stiff ? 0 : w * dt * .5)));
    { let q = p.q; const [a, b, cc, d] = q, h = dt / 2, [X, Y, Z] = p.w; q = [a - h * (b * X + cc * Y + d * Z), b + h * (a * X + cc * Z - d * Y), cc + h * (a * Y + d * X - b * Z), d + h * (a * Z + b * Y - cc * X)]; const l = Math.hypot(...q); p.q = q.map(v => v / l); }
    if (g.rv) { const R = g.rv, lo = W.height(R.x[0], R.x[1]) + .15, k = Math.exp(-dt * 1.2); R.v = [R.v[0] * k + air.d[0] * air.wind * .25 * dt, R.v[1] * k + air.d[1] * air.wind * .25 * dt, R.v[2] + ((R.x[2] > lo ? -3 : 0) - R.v[2]) * Math.min(1, dt * 3)]; R.x = add(R.x, mul(R.v, dt)); if (R.x[2] < lo) { R.x[2] = lo; R.v = [0, 0, 0]; } const at = add(p.x, [0, 0, .4]), d = sub(R.x, at), l = len(d), m = PG.RES.line + PG.RES.bridle; if (l > m) R.x = add(at, mul(d, m / l)); }
    // krilo izgubi tlak in pade
    for (let i = 0; i < N; i++) g.f[i] += ((.1 + .14 * Math.abs(Math.sin(i * 2.1))) - g.f[i]) * dt * (L.kind === 'crash' ? 2.4 : 1.3), g.sep[i] *= 1 - dt;
    const fr = Math.exp(-dt * 1.4), stop = L.tree ? W.height(c.x[0], c.x[1]) + 11 : W.height(c.x[0], c.x[1]) + .25; c.v = [c.v[0] * fr, c.v[1] * fr, c.v[2] + ((c.x[2] > stop ? -3.6 : 0) - c.v[2]) * Math.min(1, dt * 3)]; c.x = add(c.x, mul(c.v, dt)); if (c.x[2] < stop) c.x[2] = stop;
    const d = sub(c.x, p.x), l = len(d); if (l > 7.2) c.x = add(p.x, mul(d, 7.2 / l));
  }
  function finish(vz, vh, tree, water) {
    const kind = touchdown(vz, vh, tree, water); state = 'konec'; endT = 0; $('msg').style.opacity = 0; $('ex').hidden = true; $('wing').style.visibility = 'hidden'; vario = 0; const d = Math.hypot(g.p.x[0] - W.LAND.x, g.p.x[1] - W.LAND.y), wing = g.openFrac() > .8; let t, p;
    if (resq) { t = water ? 'Pristanek z rezervo v jezeru' : 'Pristanek z rezervo'; p = g.rescue < .8 ? 'Prenizko, rezerva se ni do konca odprla.' : 'Rezerva je opravila svoje.'; }
    else if (water) { t = 'V jezeru'; p = 'Za vaje je to v redu, čoln je že na poti.'; }
    else if (tree) { t = 'Na drevesu'; p = 'Krilo je ostalo v krošnji. Naslednjič poišči travnik.'; }
    else if (kind === 'crash') { t = 'Razbil si se'; p = g.wrapped ? 'Vrvice so se razbremenile, ko je bilo krilo pod tabo, in padel si vanj. Takrat pomaga samo še takojšnja rezerva.' : vz > 4 ? `V tla si udaril s ${fmt(vz, 1)} m/s. Mehak pristanek je pod 2,2 m/s.` : vh > 13 ? `Po tleh si imel ${fmt(vh * 3.6)} km/h. Pristajaj proti vetru in zavri tik nad tlemi.` : 'Ob dotiku si visel postrani. Zadnje metre leti naravnost.'; }
    else if (kind === 'pade') { t = 'Trd pristanek'; p = 'Pristajaj proti vetru in tik nad tlemi potegni obe zavori.'; }
    else { t = d < 3 ? 'Naravnost v sredino!' : d < 20 ? 'V tarči!' : 'Lep pristanek'; p = d < 20 ? 'Mehko in na pravem mestu.' : 'Mehko in na nogah.'; }
    $('again').textContent = 'Še enkrat'; const rows0 = [], good = kind === 'lep' || kind === 'pade';
    if (opt.M === 'pika') { const v = kind === 'lep' ? Math.min(1000, Math.round(d * 100)) : 1000; pk.push(v); t = `${pk.length}. serija: ${cm(v)}`; p = kind !== 'lep' ? 'Padec ali pristanek drugje šteje 1000 cm.' : v < 50 ? 'Skoraj v ničlo!' : v < 300 ? 'Odličen zadetek.' : v < 1000 ? 'V krogu, še malo bližje.' : 'Predaleč od sredine za točke.'; rows0.push(['Seštevek', cm(pk.reduce((a, b) => a + b, 0))]); if (pk.length < 3) $('again').textContent = 'Naslednja serija'; else { const sum = pk.reduce((a, b) => a + b, 0), best = +store.get('pika', 0); if (sum < 3000 && (!best || sum < best)) { store.set('pika', sum); p += ' To je tvoj najboljši seštevek!'; } $('again').textContent = 'Nova tekma'; } showTask(); }
    if (opt.M === 'xc') { const all = tk.i >= W.site.tps.length, home = all && d < 500 && good; if (home) { t = 'Naloga opravljena!'; p = `Preletel si Poljansko dolino v ${Math.floor(stats.t / 60)} minutah.`; const b = +store.get('xc', 0); if (!b || stats.t < b) store.set('xc', Math.round(stats.t)); } else p += all ? ' Do Hotavelj je zmanjkalo malo višine.' : ` Naslednja točka bi bila ${goal().n}.`; rows0.push(['Obratne točke', `${tk.i} od ${W.site.tps.length}`]); }
    if (opt.M === 'sola') { const w = tk.i; if (w === 3 && kind === 'lep') { pass(); if (d < 25) pass(); } else if (w === 4 && kind === 'lep' && d < 25) pass(); if (tk.i > w) $('msg').style.opacity = 0; if (tk.i >= 5) { t = 'Šola opravljena!'; p = 'Zdaj si pripravljen na Slajko.'; $('again').textContent = 'Znova od začetka'; } else p += ` Naslednje: ${EXS[tk.i][0].toLowerCase()}.`; rows0.push(['Naloge', `${tk.i} od 5`]); }
    if (opt.M === 'vaje') { if (tk.i === 6 && good) { tk.i = 7; showTask(); t = 'Vse vaje opravljene!'; p = 'Zdaj pa na pravi hrib.'; } rows0.push(['Vaje', `${tk.i} od 7`]); }
    const pot = zemljevid();
    const rows = [...rows0, ['Krilo', P.name], ['Čas leta', `${Math.floor(stats.t / 60)} min ${Math.floor(stats.t % 60)} s`], ['Najvišje', fmt(stats.max) + ' m'], ['Najboljši dvig', fmt(stats.up, 1) + ' m/s'], ['Dolžina poti', fmt(pot / 1000, 1) + ' km'], ['Najdlje od začetka', fmt(stats.far / 1000, 1) + ' km'], ['Udarec ob tla', fmt(vz, 1) + ' m/s'], ['Od tarče', d < 1000 ? fmt(d) + ' m' : fmt(d / 1000, 1) + ' km'], ['Zapiranja', String(stats.col)]];
    $('eT').textContent = t; $('eP').textContent = p; $('eR').replaceChildren(...rows.flatMap(([a, b]) => { const x = document.createElement('dt'), y = document.createElement('dd'); x.textContent = a; y.textContent = b; return [x, y]; }));
  }
  const LR = ['levo', 'desno'], AR = ['←', '→'];
  function care(dt) { // zataknjena konica, prestrel in padec v krilo
    if (g.knot) { g.knot = 0; thud(2.5); say('Kravata', coarse ? 'Konica je ujeta v vrvice. Drži smer in globoko cukaj' : 'Konica je ujeta v vrvice. Drži smer in globoko cukaj, sicer R'); ev = 'K'; calm = 0; }
    if (g.wrapped) { if (!wrapSaid) { wrapSaid = true; thud(7); shake = .5; say('Padel si v krilo!', coarse ? 'Vrzi rezervo' : 'Vrzi rezervo: R', 0, 1); } return true; }
    hintT -= dt; const st = [g.stuckSide(0), g.stuckSide(1)], bad = st.map(v => v > .15);
    if (g.cuk[0] + g.cuk[1] > cukN) { if (bad[0] || bad[1] || wasBad) thud(1.4); cukN = g.cuk[0] + g.cuk[1]; }
    if (!ears && (bad[0] || bad[1])) { badT += dt; if (badT > 1.3 && hintT < 0 && g.lead < .2) { hintT = 6; const s = bad[0] && bad[1] && Math.abs(g.openFrac(0) - g.openFrac(1)) < .22 ? -1 : g.openFrac(0) < g.openFrac(1) ? 0 : 1; say(s < 0 ? 'Konici sta zataknjeni' : 'Zataknjeno ' + LR[s], coarse ? (s < 0 ? 'Cukaj obe zavori' : 'Drži smer in cukaj ' + LR[s]) : s < 0 ? 'Cukaj ↓: kratko potegni in spusti' : `Drži smer z ${s ? 'A' : 'D'} in cukaj ${AR[s]}`); } }
    else { if (wasBad && badT > 1.3 && !ears && g.openFrac() > .8) say('Odprto', '', 1); badT = 0; } wasBad = !ears && (bad[0] || bad[1]);
    surgeT -= dt; if (g.soft < .15 && ((g.c.w[1] > .28 && g.tl < 1.3 && g.ahead > .1) || (g.ahead > .17 && g.sep[5] > .3)) && (g.rec < .05 || (g.ahead > .3 && g.c.w[1] > .1 && g.st === 0)) && Math.max(ctl.bl, ctl.br) < .3 && surgeT < 0 && g.openFrac() > .4) { surgeT = 4; say('Prestrel!', coarse ? 'Ujemi z obema zavorama' : 'Ujemi z ↓'); ev = 'P'; calm = 0; return true; }
    return false;
  }
  let ev = '', hintT = 0, badT = 0, wasBad = false, cukN = 0, surgeT = 0, wrapSaid = false, clock = 0, pulled = -9; function events(dt) { clock += dt; if (Math.max(g.in.al, g.in.ar, g.in.ac) > .1) pulled = clock;
    const l = g.openFrac(0), r = g.openFrac(1), mid = (g.f[4] + g.f[5] + g.f[6] + g.f[7]) / 4, sp = g.sep, sl = (sp[1] + sp[2] + sp[3] + sp[4]) / 4, sr = (sp[7] + sp[8] + sp[9] + sp[10]) / 4, yaw = g.c.w[2]; let e = '';
    watchRes(); if (g.rv) return; if (care(dt)) return;
    if (g.st > .15 || (g.rec > .5 && sl > .6 && sr > .6)) e = 'S'; else if (!(ears || earV > .02) && mid < .55 && sl < .5 && sr < .5) e = 'F'; else if (!(ears || earV > .02) && l < .62 && r > .8 && sr < .5) e = 'L'; else if (!(ears || earV > .02) && r < .62 && l > .8 && sl < .5) e = 'R'; else if (sl > .8 && sr > .8 && (ctl.bl + ctl.br) > 1.1) e = 'S'; else if ((sl > .75 && sr < .3 || sr > .75 && sl < .3) && Math.abs(yaw) > .5 && Math.max(ctl.bl, ctl.br) > .6) e = 'N'; else if (g.g > 2.2 && Math.abs(yaw) > .4 && opt.M !== 'akro') e = 'V';
    if (e) calm = 0; else calm += dt; if (calm > 1.2) ev = '';
    if (e && !ev) { ev = e; if (fast) setFast(false); if ('FLR'.includes(e)) stats.col++; const m = { F: ['Frontalno zapiranje', 'Zavore gor, ujemi prestrel'], L: ['Zapiranje levo', 'Telo in malo zavore na desno'], R: ['Zapiranje desno', 'Telo in malo zavore na levo'], S: ['Polni zlom', coarse ? 'Drži zavori, krilo pade nazaj. Popusti, ko je spet nad glavo' : 'Drži ↓, krilo pade nazaj. Popusti, ko je spet nad glavo'], N: ['Negativna', 'Popusti zavoro'], V: ['Spirala', coarse ? 'Za izhod počasi popusti zavoro' : 'Za izhod spusti obe tipki, nato na kratko ↓'] }[e]; const own = Math.max(g.in.al, g.in.ar, g.in.ac) > .1 || clock - pulled < 1.5; if ('FLR'.includes(e) && !own) m[0] += air.why === 'rotor' ? ' v rotorju' : air.why === 'steber' ? ' na robu stebra' : ctl.bar > .3 ? ' na speedu' : ''; say(...m); }
  }
  /* naloge: vaje, pika tekma in XC */
  let pk = [], tk = null; const cm = v => `${fmt(v)} cm`;
  function taskReset() { ak = null; if (opt.M !== 'sola' || solaI > 4) solaI = 0; tk = { i: solaI, a: 0, l: 0, r: 0, t: 0, s: 0, h: null, done: [], best: 1e9 }; tpM.forEach((m, i) => { m.visible = true; m.material.opacity = i ? .1 : .22; }); showTask(); }
  const EX = [['Krog v obe smeri', '← poln krog, nato → poln krog'], ['Ušesa', '4, počakaj 3 s, spet 4 in cukaj ↓'], ['Zapiranje, drži smer', '1 ali 3, zasuk pod 60°, nato cukaj'], ['Frontalno zapiranje', '2, nato naj krilo spet leti'], ['Spirala', 'A in ←, do 2,2 g, nato čist izhod'], ['Zlom in prestrel', 'drži ↓, spusti, ko je krilo nad glavo, ujemi z ↓'], ['Pristanek', 'mehko, kjerkoli na travi']];
  const EXA = [['Nihaj naprej in nazaj', 'dvakrat zanihaj vsaj 25°, nato umiri'], ['Nihaj levo in desno', '40° v vsako stran, dvakrat'], ['Visoki zavoji', '55° v vsako stran, brez zapiranja'], ['Looping', 'čez vrh krila in čist izhod']];
  const EXS = [['Dvigni krilo', 'drži W, ujemi ga z ↓ nad glavo'], ['Vzleti', 'teci naprej, dokler te krilo ne odnese'], ['Zavoj v obe smeri', 'nežno ←, nato →, vsaj 30°'], ['Mehak pristanek', 'proti vetru, tik nad tlemi ↓'], ['Pristani pri tarči', 'bližje od 25 m']], EXL = () => opt.M === 'sola' ? EXS : opt.M === 'akro' ? EXA : EX; let solaI = 0;
  function showTask() {
    const el = $('task'); let T = '', L = []; if (opt.M === 'vaje' || opt.M === 'sola' || opt.M === 'akro') { T = opt.M === 'sola' ? 'Šola' : opt.M === 'akro' ? 'Akro' : 'Vaje'; L = EXL().map((e, i) => [e[0], i < tk.i ? 'ok' : i === tk.i ? 'zdaj' : '', i === tk.i ? e[1] : '']); }
    else if (opt.M === 'pika') { T = `Serija ${Math.min(3, pk.length + 1)} od 3`; L = pk.map((v, i) => [`${i + 1}. serija: ${cm(v)}`, 'ok', '']); const b = +store.get('pika', 0); if (b) L.push([`Najboljši seštevek: ${cm(b)}`, '', '']); }
    else if (opt.M === 'xc') { T = 'XC naloga'; L = [...(W.site?.tps || []).map(t => t[0]), 'Hotavlje'].map((n, i) => [n, i < tk.i ? 'ok' : i === tk.i ? 'zdaj' : '', '']); }
    el.hidden = !T; el.replaceChildren(); if (!T) return; const h = document.createElement('b'); h.textContent = T; el.append(h); for (const [n, c, s] of L) { const p = document.createElement('div'); p.className = c; p.textContent = n; if (s) { const q = document.createElement('small'); q.textContent = s; p.append(q); } el.append(p); }
    if (opt.M === 'akro' && tk.i < 4) { const q = document.createElement('p'); q.id = 'takt'; el.append(q); }
  }
  const pass = () => { const E = EXL(); say(E[tk.i][0] + ': opravljeno', E[tk.i + 1] ? 'Naslednje: ' + E[tk.i + 1][0] : '', 1, 0, 1); tk = { ...tk, i: tk.i + 1, l: 0, r: 0, t: 0, s: 0 }; if (opt.M === 'sola') solaI = Math.max(solaI, tk.i); showTask(); };
  const goal = () => { const t = opt.M === 'xc' && W.site?.tps[tk.i]; return t ? { n: t[0], x: t[1], y: t[2], r: TPR } : { n: 'Tarča', x: W.LAND.x, y: W.LAND.y, r: 0 }; };
  /* Akro: lege se merijo na liniji pilot–kupola. Namig pove, kaj je v tem trenutku nihaja pravi gib, leti pa samo fizika. */
  let ak = null, aT = 0; const akroReset = () => { ak = { hi: 0, lo: 0, n: 0, dir: 0, L: 0, R: 0, side: 1, faza: 0, t: 0, over: 0, calm: 0, best: 0 }; };
  function akro(dt) {
    if (!ak || tk.i !== ak.i) { akroReset(); ak.i = tk.i; } if (g.rv || tk.i > 3) return;
    const c = sub(g.c.x, g.p.x), b = g.basis(), l = Math.hypot(b.x[0], b.x[1]) || 1, pitch = Math.atan2((c[0] * b.x[0] + c[1] * b.x[1]) / l, c[2]) * 57.3, bank = g.bank * 57.3, y = b.y[2], roll = (y > 0 ? 1 : -1) * bank, wy = g.c.w[1], wx = g.c.w[0], o = g.openFrac(); let cue = '', live = '';
    const K = coarse ? { d: 'obe zavori', x: 'spusti', l: 'leva zavora', r: 'desna zavora', dlo: 'spusti, nato leva', dr: 'spusti, nato desna' } : { d: 'drži ↓', x: 'spusti', l: 'A in ←', r: 'D in →', dlo: 'samo A', dr: 'samo D' };
    if (o < .8 && !g.st) { ak.n = ak.L = ak.R = 0; ak.faza = 0; }
    if (tk.i === 0) { // nihaj v nagibu naprej in nazaj
      ak.hi = Math.max(ak.hi, pitch); ak.lo = Math.min(ak.lo, pitch); if (wy > .06 && ak.dir <= 0) { ak.dir = 1; ak.hi = pitch; } else if (wy < -.06 && ak.dir >= 0) { ak.dir = -1; const w = ak.hi - ak.lo; ak.best = w; if (w > 25) ak.n++; ak.lo = pitch; }
      cue = ak.n < 2 ? (wy < .03 && pitch > -10 || pitch > 16 && wy > .1 ? K.d : K.x) : Math.abs(pitch) < 9 && Math.abs(wy) < .2 ? 'umiri' : wy > .1 ? K.d : K.x; live = `krilo ${fmt(Math.abs(pitch))}° ${pitch < 0 ? 'zadaj' : 'spredaj'}, zadnji nihaj ${fmt(ak.best)}° (${Math.min(2, ak.n)}/2)`;
      if (ak.n >= 2 && Math.abs(pitch) < 9) { if ((ak.calm += dt) > 2) pass(); } else ak.calm = 0; }
    else if (tk.i < 3) { const need = tk.i === 1 ? 40 : 55; // zavoji: na vrhu vsakega zaniha zamenjaj stran
      ak.t += dt; const now = Math.sign(roll); ak.ps ??= now; if (now !== ak.ps && bank > 4) { if (ak.pk > need) ak[ak.ps > 0 ? 'R' : 'L']++; ak.pk = 0; ak.ps = now; } ak.pk = Math.max(ak.pk || 0, bank); // šteje najvišja točka vsakega nihaja
      if (ak.t > .6 && roll * ak.side > need - 2) { ak.side = -ak.side; ak.t = 0; }
      cue = ak.t < .6 && ak.pk ? (ak.side > 0 ? K.dr : K.dlo) : ak.side > 0 ? K.r : K.l; live = `nagib ${fmt(bank)}°, uspelo levo ${Math.min(2, ak.L)}/2, desno ${Math.min(2, ak.R)}/2`; if (ak.L > 1 && ak.R > 1) pass(); }
    else { ak.t += dt; ak.best = Math.max(ak.best, ak.faza ? bank : 0); // looping iz spirale
      if (ak.faza === 0) { cue = K.l + ': spirala do 4,5 g'; if (g.g > 4.5 && roll < -60) { ak.hold = (ak.hold || 0) + dt; if (ak.hold > .6) { ak.faza = 1; ak.t = 0; ak.best = 0; } } else ak.hold = 0; }
      else if (ak.faza === 1) { cue = 'spusti ←, ' + K.dr; if (ak.t > 1.45) { ak.faza = 2; ak.t = 0; } }
      else if (ak.faza === 2) { cue = K.r + ', drži'; if (bank > 150) { ak.over = 1; ak.faza = 3; ak.t = 0; } else if (ak.t > 6) ak.faza = 0; }
      else { cue = 'spusti, prestrel ujemi z ↓'; if (bank < 60 && o > .85) { if ((ak.calm += dt) > 1) pass(); } if (ak.t > 14) { ak.faza = 0; ak.calm = 0; } }
      live = P.group === 'Akro' ? `${fmt(g.g, 1)} g, nagib ${fmt(bank)}°` : 'Za looping vzemi akro krilo N-Gravity 4'; }
    if ((aT -= dt) < 0) { aT = .12; const q = $('takt'); if (q && $('takt').dataset.v !== cue + live) { q.dataset.v = cue + live; q.replaceChildren(Object.assign(document.createElement('strong'), { textContent: cue }), Object.assign(document.createElement('small'), { textContent: live })); } }
  }
  function tasks(dt) {
    if (opt.M === 'xc') { const t = goal(); if (t.r && Math.hypot(g.p.x[0] - t.x, g.p.x[1] - t.y) < t.r) { tpM[tk.i].visible = false; tk.i++; if (tpM[tk.i]) tpM[tk.i].material.opacity = .22; const n = goal(); say(t.n + ' je tvoj', n.r ? 'Naprej: ' + n.n : 'Zdaj pa v Hotavlje', 1, 0, 1); showTask(); } return; }
    if (opt.M === 'sola') { if (tk.i !== 2 || g.rv) return; const b = g.basis(), h = Math.atan2(b.x[1], b.x[0]); let d = h - (tk.h ?? h); d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); tk.h = h; tk.a += d; tk.l = Math.max(tk.l, tk.a); tk.r = Math.max(tk.r, -tk.a); const lo = Math.min(tk.lo ?? 0, tk.a), up = Math.max(tk.up ?? 0, tk.a); tk.lo = lo; tk.up = up; if (up > .5 && tk.a < up - .5) tk.s |= 1; if (lo < -.5 && tk.a > lo + .5) tk.s |= 2; if (tk.s) pass(); return; }
    if (opt.M === 'akro') { akro(dt); return; }
    if (opt.M !== 'vaje' || g.rv) return; const b = g.basis(), h = Math.atan2(b.x[1], b.x[0]); let d = h - (tk.h ?? h); d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); tk.h = h; const o = g.openFrac(), I = g.in, st = Math.min(...g.sep.slice(2, 10));
    if (tk.i === 0) { if (d > 0) tk.l += d; else tk.r -= d; if (tk.l > 6.2 && tk.r > 6.2) pass(); }
    else if (tk.i === 1) { if (ears) tk.t += dt; else if (tk.t > 3 && o > .97) pass(); else if (tk.t < 3) tk.t = 0; }
    else if (tk.i === 2) { if (!tk.s && (I.al > .5 || I.ar > .5) && Math.min(g.openFrac(0), g.openFrac(1)) < .6) { tk.s = 1; tk.a = tk.t = 0; } if (tk.s) { tk.a += d; if (Math.abs(tk.a) > 1.05) { tk.s = 0; say('Zasukalo te je', 'Poskusi še enkrat, takoj se nagni na odprto stran'); } else if (o > .97 && (tk.t += dt) > 1) pass(); } }
    else if (tk.i === 3) { if ((g.f[5] + g.f[6]) < .9 && I.ac > .3) tk.s = 1; if (tk.s && o > .97 && g.p.v[2] > -3.5 && (tk.t += dt) > 1) pass(); }
    else if (tk.i === 4) { if (g.g > 2.2 && Math.abs(g.p.v[2]) > 7) tk.s = 1; if (tk.s) { if (o < .6) { tk.s = 0; say('Izhod ni bil čist', 'Popusti počasneje in ujemi prestrel'); } else if (g.g < 1.5 && Math.abs(g.p.v[2]) < 3.5) { if ((tk.t += dt) > 2.5) pass(); } else tk.t = 0; } }
    else if (tk.i === 5) { if (st > .7) tk.s = 1; if (tk.s && st < .3) { if (g.wrapped) tk.s = 0; else if (o > .97 && Math.abs(g.p.v[2]) < 3.5) { if ((tk.t += dt) > 2) pass(); } else tk.t = 0; } }
  }
  function sim(dt) {
    if (state === 'start') { launchStep(dt); return; }
    acc = Math.min(acc + dt, .2); const h = 1 / 600;
    while (acc >= h && state === 'let') {
      if (tick++ % 5 === 0 || !wind.length) { const M = mat(g.c.q); air.t += 5 * h; air.calm = 1 - .65 * Math.min(1, g.soft * 1.6); wind = air.sample(sec.map(e => add(g.c.x, rot(M, e.cq))), g.p.x); }
      g.step(h, i => i < 0 ? air.pilot : wind[i], 1.17 * Math.exp(-g.p.x[2] / 9000)); acc -= h;
      if (!inAir() && stats.t < 3.2) for (let i = 0; i < N; i++) g.f[i] = Math.max(g.f[i], .97); // prehod s tal v let
      const [x, y, z] = g.p.x, gr = W.height(x, y), tree = W.forest(x, y), a = z - gr;
      const D0 = Math.hypot(x - W.START.x, y - W.START.y); if (stats.t < (D0 < 130 ? 14 : 7) && !inAir() && a < .97 && !tree && Math.hypot(x - W.START.x, y - W.START.y) < 260) { g.p.x[2] = gr + .97; const sl = (W.height(x + g.p.v[0] * .1, y + g.p.v[1] * .1) - gr) * 10; if (g.p.v[2] < sl) g.p.v[2] = sl; if (barLock && g.p.v[1] > -8.6) g.p.v[1] -= 6 * h; continue; } // še teče
      if (a < .95 || (tree && a < 9)) { finish(tree ? Math.max(0, -g.p.v[2]) : Math.max(0, -PG.dot(g.p.v, normal(x, y))), Math.hypot(g.p.v[0], g.p.v[1]), tree, W.isLake(x, y)); return; }
      if ((stats.t > (D0 < 130 ? 14 : 7) || Math.hypot(x - W.START.x, y - W.START.y) > 260) && g.c.x[2] - W.height(g.c.x[0], g.c.x[1]) < 1) { finish(Math.max(5, Math.hypot(g.p.v[2], Math.sqrt(19.6 * Math.max(0, a)))), len(g.p.v), tree, W.isLake(x, y)); return; }
    }
    stats.t += dt; { const p = g.p.x, q = sled2[sled2.length - 1]; if (stats.t < 2 && sled2.length < 2) sled2[0] = p.slice(); if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 7 || Math.abs(p[2] - q[2]) > 4) sled2.push([p[0], p[1], p[2], vario]); if (!podObl && p[2] > W.BASE - 150 && opt.M !== 'akro' && opt.M !== 'vaje') { podObl = 1; say('Pod oblakom!', 'Višje steber ne nese. Leti naprej do naslednjega kumulusa.', 1); } }
    vario += (g.p.v[2] - vario) * Math.min(1, dt * 3); stats.max = Math.max(stats.max, g.p.x[2]); if (stats.t > 3) stats.up = Math.max(stats.up, vario); stats.far = Math.max(stats.far, Math.hypot(g.p.x[0] - stats.x0[0], g.p.x[1] - stats.x0[1])); events(dt); tasks(dt); if (fast && g.p.x[2] - W.height(g.p.x[0], g.p.x[1]) < 70) setFast(false);
  }
  let camK = 0, camLow = 0, camAk = 0;
  function camera(dt) {
    const p = g.p.x, v = g.p.v, h = Math.hypot(v[0], v[1]), b = g.basis(), aim = h > 3 ? [v[0] / h, v[1] / h] : [b.x[0], b.x[1]], k = Math.min(1, dt * 1.8);
    if (state !== 'start' && !land) { dirS[0] += (aim[0] - dirS[0]) * k; dirS[1] += (aim[1] - dirS[1]) * k; } let a = Math.atan2(dirS[1], dirS[0]);
    if (camMode === 1 && state !== 'meni' && !land) {
      const Mp = mat(g.p.q), eye = add(p, rot(Mp, [.12, 0, .62])), f = rot(Mp, [Math.cos(orbit[0]) * Math.cos(-orbit[1]), Math.sin(orbit[0]) * Math.cos(-orbit[1]), Math.sin(-orbit[1]) - .02]), u = rot(Mp, [0, 0, 1]);
      cam.fov = 78; cam.up.copy(conv(mul(add(u, [0, 0, 1.2]), .5))); cam.position.copy(conv(eye)); cam.lookAt(conv(add(eye, f))); body.visible = true; body.children[4].visible = body.children[5].visible = false; look = null;
    } else {
      body.children[4].visible = body.children[5].visible = true; if (state === 'meni') { if (!drag) turn += dt * (.42 + pop * 5); pop *= Math.exp(-dt * 3.5); } { const a = p[2] - W.height(p[0], p[1]), w = state === 'let' && camMode === 0 && !g.rv ? .42 * (1 - sstep(60, 170, a)) * (.35 + .65 * sstep(2, 14, a)) : 0; camLow += (w - camLow) * Math.min(1, dt * 1.2); } const portrait = cam.aspect < .8, side = camMode === 2 && state !== 'meni'; a += orbit[0] + (side ? Math.PI / 2 : 0) + (state === 'meni' ? .9 + turn : 0); let lz = land ? sstep(0, 1.6, land.t) : 0, rz = g.rv ? sstep(.3, 1.6, g.rv.t) : 0, el = clamp((side ? .02 : .14) + camLow + .18 * lz + orbit[1], -1.2, 1.4), R = (side ? 17 : 15) * (1 - .12 * lz) * (1 + .45 * rz + camLow * .75) * (portrait ? 1.25 : 1) * (state === 'meni' ? (innerWidth > 760 ? 1.02 : 1.35) + pop * .12 : 1), mid = add(p, state === 'meni' ? [0, 0, 3.4] : [(g.c.x[0] - p[0]) * .4 * lz, (g.c.x[1] - p[1]) * .4 * lz, 3.1 - camLow * 8 - 2.3 * lz + 1.2 * rz * (1 - lz)]);
      { const w = state === 'let' && !g.rv && !g.wrapped ? sstep(.75, 1.6, g.bank) : 0; camAk += (w - camAk) * Math.min(1, dt * 4); if (camAk > .01) { const u = add(p, mul(sub(g.c.x, p), .5)); mid = add(mid, mul(sub(u, mid), camAk)); R *= 1 + .22 * camAk; } } // krilo ob strani ali pod pilotom: v kadru ostaneta oba
      const c = add(mid, [-Math.cos(a) * Math.cos(el) * R, -Math.sin(a) * Math.cos(el) * R, Math.sin(el) * R]), gr = W.height(c[0], c[1]) + 1.5; if (c[2] < gr) c[2] = gr;
      cam.fov = 62; cam.up.set(0, 1, 0); cam.position.copy(conv(c)); cam.lookAt(conv(mid)); const wide = innerWidth > 760, X = innerWidth, Y = innerHeight;
      if (state === 'meni' && (scr === 'teren' || scr === 'igra' || scr === 'sklop')) { // počasen oblet terena
        const A = inAir() ? [W.LAKE.x, W.LAKE.y] : [W.START.x, W.START.y], B = inAir() ? A : [W.LAND.x, W.LAND.y], ds = Math.hypot(A[0] - B[0], A[1] - B[1]), hz = inAir() && W.site?.lake ? W.LAKE.z + 420 : W.height(...A), t = Math.min(.5, 900 / (ds || 1)), M = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t], q = turn * .16 - .9 + orbit[0], RR = inAir() ? 2300 : clamp(ds * .8, 620, 1700), e = [M[0] - Math.cos(q) * RR, M[1] - Math.sin(q) * RR, 0]; e[2] = Math.max(hz + RR * .28, W.height(e[0], e[1]) + 130); cam.position.copy(conv(e)); cam.lookAt(conv([M[0], M[1], (hz * 1.2 + W.height(...M) * .8) / 2])); cam.setViewOffset(X, Y, 0, wide ? Y * .15 : Y * .22, X, Y); }
      else if (state === 'meni') cam.setViewOffset(X, Y, wide && scr !== 'garaza' ? -X * .19 : 0, scr === 'garaza' ? Y * (wide ? .17 : .24) : wide ? 0 : -Y * .1, X, Y); else cam.clearViewOffset();
    }
    if (shake > .003) { shake *= Math.exp(-dt * 5); cam.position.x += (Math.random() - .5) * shake; cam.position.y += (Math.random() - .5) * shake; cam.rotation.z += (Math.random() - .5) * shake * .06; }
    cam.updateProjectionMatrix(); sky.position.copy(cam.position);
  }
  { let s = ''; for (const e of sec) { const a = e.s * .98, r0 = 118, x = 215 + Math.sin(a) * r0 * 1.42, y = 134 - Math.cos(a) * r0; s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(a * 50).toFixed(1)})"><rect x="-13" y="-9" width="26" height="20" rx="4" fill="#17303a"/><rect class="s" x="-11" y="-7" width="22" height="16" rx="3" fill="#ffc23d"/></g>`; }
    s += '<g fill="#fff6e6"><rect x="135" y="52" width="16" height="72" rx="8"/><rect x="279" y="52" width="16" height="72" rx="8"/><rect x="172" y="106" width="86" height="18" rx="9"/></g><rect id="hl" x="133" y="52" width="20" height="14" rx="5" fill="#f0503c" stroke="#17303a" stroke-width="2"/><rect id="hr" x="277" y="52" width="20" height="14" rx="5" fill="#f0503c" stroke="#17303a" stroke-width="2"/><circle id="hw" cx="215" cy="115" r="10" fill="#1f7a86" stroke="#17303a" stroke-width="2"/><g id="hb" opacity="0"><rect x="172" y="82" width="86" height="18" rx="9" fill="#17303a"/><text x="215" y="95.500" font-size="13" font-weight="500" text-anchor="middle" fill="#fff6e6">Speed</text></g>'; $('wing').innerHTML = s; }
  $('lib').innerHTML = '<circle cx="60" cy="60" r="56" fill="#fff6e6"/><circle cx="60" cy="60" r="56" fill="none" stroke="#17303a" stroke-width="3"/><circle cx="60" cy="60" r="21" fill="#1f7a8630" stroke="#1f7a86" stroke-width="2"/><path d="M60 8v12M60 100v12M8 60h12M100 60h12" stroke="#17303a" stroke-width="2"/><path d="M54 66l6-13 6 13z" fill="#17303a"/><rect id="lb" x="-15" y="-5" width="30" height="10" rx="5" fill="#f0503c" stroke="#17303a" stroke-width="2"/>';
  const libela = () => { if (state !== 'start') return; const a = clamp(-lau.ph / (48 * D), -1.1, 1.1) * 44, b = clamp(lau.th / (lau.th > 0 ? 35 * D : 66 * D), -1.05, 1.1) * 44, ok = Math.hypot(a, b) < 21; $('lb').setAttribute('transform', `translate(${60 + a} ${60 - b}) rotate(${clamp(-lau.ph / D, -50, 50)})`); $('lb').setAttribute('fill', ok ? '#1f7a86' : '#f0503c'); };
  /* zaslon variometra: stolpec dviganja, kompas in zapis višine zadnjih 90 sekund */
  $('vS').innerHTML = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map(v => `<path d="M${v % 5 ? 33 : 30} ${66 - v * 9.4}H37" stroke="#10170f" stroke-width="${v % 5 ? 1 : 1.8}"/>`).join(''); $('kR').innerHTML = [...Array(12)].map((_, i) => `<path d="M50 ${i % 3 ? 134 : 133}V${i % 3 ? 137.5 : 139}" stroke="#10170f" stroke-width="${i % 3 ? 1 : 2}" transform="rotate(${i * 30} 50 167)"/>`).join('') + '<text x="50" y="149.5" text-anchor="middle" font-size="12" font-weight="700">S</text>';
  let sled = [], sledT = 0; const lcd = z => {
    const y = 66 - clamp(vario, -5.2, 5.2) * 9.4; $('vB').setAttribute('y', Math.min(66, y).toFixed(1)); $('vB').setAttribute('height', Math.max(1.5, Math.abs(66 - y)).toFixed(1));
    const hd = Math.atan2(dirS[1], dirS[0]), n = W.local(0, 1); $('kR').style.transform = `rotate(${((hd - Math.atan2(n[1], n[0])) * 180 / Math.PI).toFixed(0)}deg)`;
    const t = stats?.t || 0; if (t < sledT) { sled = []; sledT = 0; } if (!sled.length || t - sledT >= 1) { sledT = t; sled.push(z); if (sled.length > 90) sled.shift(); }
    const lo = Math.min(...sled, z), hi = Math.max(...sled, z), R = Math.max(40, hi - lo), m = (hi + lo) / 2, q = v => 276 - 24 * ((v - m) / R + .5), P = [...sled, z], x = i => 186 - (P.length - 1 - i) * 1.9; $('vG').setAttribute('d', `M${x(0).toFixed(1)} 279L` + P.map((v, i) => `${x(i).toFixed(1)} ${q(v).toFixed(1)}`).join('L') + 'L186 279Z');
  };
  const cellsUI = [...document.querySelectorAll('#wing .s')]; let hudT = 0;
  function hud(dt) { libela();
    cellsUI.forEach((r, i) => { const f = g.f[i], h = 16 * f; r.setAttribute('height', h.toFixed(1)); r.setAttribute('y', (9 - h).toFixed(1)); r.setAttribute('fill', g.sep[i] > .5 ? '#7fb8c4' : f < .7 ? '#f0503c' : '#ffc23d'); });
    $('hl').setAttribute('y', 52 + 58 * ctl.bl); $('hr').setAttribute('y', 52 + 58 * ctl.br); $('hw').setAttribute('cx', 215 + 33 * ctl.shift); $('hb').setAttribute('opacity', ctl.bar);
    if ((hudT -= dt) < 0) { hudT = .12; const p = g.p.x, d = Math.hypot(p[0] - W.LAND.x, p[1] - W.LAND.y); $('v').textContent = (vario > .05 ? '+' : '') + fmt(Math.abs(vario) < .05 ? 0 : vario, 1); lcd(p[2]); $('alt').textContent = fmt(p[2]) + ' m'; $('agl').textContent = fmt(Math.max(0, p[2] - W.height(p[0], p[1]))) + ' m'; $('spd').textContent = fmt(g.air * 3.6); $('gs').textContent = fmt(Math.hypot(g.p.v[0], g.p.v[1]) * 3.6); $('gg').textContent = fmt(g.g, 1) + ' g'; { const q = goal(), D2 = Math.max(0, Math.hypot(p[0] - q.x, p[1] - q.y) - q.r), hd = Math.atan2(dirS[1], dirS[0]), turnA = (x, y) => ((hd - Math.atan2(y, x)) * 180 / Math.PI).toFixed(0); $('dN').textContent = q.n; $('dst').textContent = D2 < 1000 ? fmt(D2) + ' m' : fmt(D2 / 1000, 1) + ' km'; $('aT').style.transform = `rotate(${turnA(q.x - p[0], q.y - p[1])}deg)`; $('wN').textContent = `Veter ${roseN(air.from)}`; const wv = air.b.v; $('wV').textContent = fmt(Math.hypot(wv[0], wv[1]) * 3.6) + ' km/h'; $('aW').style.transform = `rotate(${turnA(air.d[0], air.d[1])}deg)`; } }
    if ((msgT -= dt) < 0) $('msg').style.opacity = 0;
  }
  const carO = new T3.Object3D(), carAt = (a, s) => { const D = a.D; while (a.i < D.length - 2 && D[a.i + 1] < s) a.i++; while (a.i > 0 && D[a.i] > s) a.i--; const i = a.i, t = clamp((s - D[i]) / (D[i + 1] - D[i] || 1), 0, 1), p = a.P[i], q = a.P[i + 1]; return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]; };
  function traffic(dt) {
    for (const { m, list } of cars) { list.forEach((a, i) => { a.s += a.v * a.dir * dt; if (a.s > a.L) a.s -= a.L; if (a.s < 0) a.s += a.L; const f = carAt(a, clamp(a.s + 7 * a.dir, 0, a.L)), p = carAt(a, clamp(a.s - 4 * a.dir, 0, a.L)), dx = f[0] - p[0], dy = f[1] - p[1], l = Math.hypot(dx, dy) || 1, ox = dy / l * a.lane, oy = -dx / l * a.lane, x = (f[0] + p[0]) / 2 + ox, y = (f[1] + p[1]) / 2 + oy, z0 = W.height(p[0] + ox, p[1] + oy), z1 = W.height(f[0] + ox, f[1] + oy); carO.position.set(x, Math.max(W.height(x, y), (z0 + z1) / 2) + 2.02, -y); carO.rotation.set(0, Math.atan2(dy, dx), Math.atan2(z1 - z0, l), 'YXZ'); carO.scale.setScalar(clamp(Math.min(a.s, a.L - a.s) / 25, .01, 1)); carO.updateMatrix(); m.setMatrixAt(i, carO.matrix); }); m.instanceMatrix.needsUpdate = true; }
  }
  function scenery(dt, T) {
    traffic(dt);
    for (const t of tags) { const d = cam.position.distanceTo(t.m.position); t.m.visible = (state !== 'meni' || scr === 'teren') && d > (t.pk ? 350 : 250) && d < (t.pk ? 14000 : 5500); }
    W.TH.forEach((t, i) => { const L = air.life(t), c = clouds[i], h = W.BASE - t.g; c.position.set(t.x + air.d[0] * air.wind * h * W.DRIFT, W.BASE + 15, -(t.y + air.d[1] * air.wind * h * W.DRIFT)); const kv = (.3 + L * .95) * (opt.A === 'miren' ? .45 : 1) * (.8 + t.s * .1); c.scale.set(kv, kv * (.55 + .5 * L) * (opt.A === 'mocan' ? 1.35 : 1), kv); c.visible = L > .12; });
    for (const b of birds) { const t = b.t, h = Math.min(W.BASE - t.g - 120, 260 + 140 * b.k + 60 * Math.sin(T * .05 + b.ph)), a = T * .55 + b.ph, bx = t.x + air.d[0] * air.wind * h * W.DRIFT, y = t.y + air.d[1] * air.wind * h * W.DRIFT; b.m.visible = air.life(t) > .3; b.m.position.set(bx + Math.cos(a) * 34, t.g + h, -y + Math.sin(a) * 34); b.m.rotation.set(0, -a, .45, 'YXZ'); }
    const s = air.wind; socks.forEach((h, i) => { h.rotation.order = 'YXZ'; h.rotation.y = Math.atan2(-air.d[0], air.d[1]) + .12 * Math.sin(T * 1.3 + i); h.rotation.x = -clamp(1.15 - s * .22, .05, 1.2) + .06 * Math.sin(T * 5); });
    parts.visible = show && state !== 'meni'; if (parts.visible) veterCrte(dt, T);
  }
  const size = () => { ren.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); }; addEventListener('resize', size); size();
  let last = performance.now(), T = 0; function frame(real) {
    const dt = paused ? 0 : real * (slow ? .25 : fast && state === 'let' ? 3 : 1); T += dt; if (state === 'let' || state === 'start') { if (dt) { controls(dt); sim(dt); } } else if (state === 'konec') { if (dt) for (let i = 0; i < 4; i++) after(dt / 4); endT += dt; if (endT > (land.kind === 'crash' ? 3.6 : land.kind === 'pade' ? 3.4 : 2.2)) $('end').hidden = false; } else air.t += dt;
    flap += ((state === 'let' ? 1 - g.openFrac() : 0) - flap) * .3; drawWing(g, T, state !== 'meni' ? dt : 0); details(); drawPlumb(); scenery(dt, T); drawBits(dt); camera(real); if (state !== 'meni') { if (paused) msgT = 1e9; hud(real); } noise(real); ren.render(scene, cam);
  }
  $('go').onclick = start; $('again').onclick = start; $('toMenu').onclick = menu; drawOpt(); press('bSnd', sound); W.use(null); useWing(); setPlace();
  window.padaloTest = { ctl, get tk() { return tk }, get pk() { return pk }, get air() { return air }, carsN: () => cars.reduce((n, c) => n + c.list.length, 0), carPos: () => cars[0].list.slice(0, 3).map(a => carAt(a, a.s).map(Math.round)), look: (p, t) => { cam.clearViewOffset(); cam.fov = 60; cam.up.set(0, 1, 0); cam.position.set(p[0], p[2], -p[1]); cam.lookAt(t[0], t[2], -t[1]); cam.updateProjectionMatrix(); sky.position.copy(cam.position); ren.render(scene, cam); }, setPlace, get here() { return here }, drawOpt, useWing, setPaint, get lau() { return lau }, frame, key, get g() { return g }, get state() { return state }, start, opt, menu, go, get scr() { return scr }, NS, audio, get AC() { return AC }, tufts, woods, cam: n => camMode = n, set slow(v) { slow = v } };
  (function loop(now) { if (!window.__stop) { requestAnimationFrame(loop); frame(clamp(((now || last) - last) / 1000, 0, .06)); last = now || last; } })();
}
