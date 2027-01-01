/* Gumb »Tvoje mnenje« v glavnem meniju in štetje obiska. Oboje se zapiše v zasebno Google tabelo (povezava.js).
   Leti se pošljejo v skupno knjigo z imenom, ki ga igralec izbere sam; to lahko izklopi v nastavitvah.
   O obisku se pošlje samo: nov ali znan obiskovalec, telefon ali računalnik, jezik. Brez imen, naslovov IP in oznak naprave. */
(() => {
  const U = String(window.POVEZAVA || '').trim(), $ = i => document.getElementById(i), kljuc = 'padalo.odziv', tel = matchMedia('(pointer:coarse)').matches ? 'telefon' : 'računalnik';
  const beri = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, pisi = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };
  const jez = () => document.documentElement.lang || 'sl';
  const poslji = async o => { if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(U)) return false; try { const c = new AbortController(), t = setTimeout(() => c.abort(), 15000), r = await fetch(U, { method: 'POST', body: JSON.stringify(o), signal: c.signal }); clearTimeout(t); return (await r.json()).ok === true; } catch { return false; } };
  // skupna knjiga letov: pošlje let ali vpraša za lete drugih; brez povezave vrne null
  window.SKUPNO = async o => { if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(U) || /^(localhost|127\.)/.test(location.hostname) && !window.TESTP) return null; try { const c = new AbortController(), t = setTimeout(() => c.abort(), 25000), r = await fetch(U, { method: 'POST', body: JSON.stringify(o), signal: c.signal }), q = await r.json(); clearTimeout(t); return q; } catch { return null; } };
  // neposlani komentarji počakajo na tej napravi in gredo ob naslednjem obisku
  const cakaj = async () => { const v = beri(kljuc, []); if (!v.length || !U) return; const ost = []; for (const o of v) if (!await poslji(o)) ost.push(o); pisi(kljuc, ost); };
  const G = $('odzG'), D = $('odz'), T = $('odzT'), I = $('odzI'), S = $('odzS'), P = $('odzP');
  const zapri = () => { D.hidden = true; G.focus(); };
  G.onclick = () => { D.hidden = false; S.textContent = ''; P.disabled = false; T.focus(); };
  $('odzN').onclick = zapri; D.onclick = e => { if (e.target === D) zapri(); };
  // med pisanjem tipke ne smejo krmiliti igre
  for (const k of ['keydown', 'keyup', 'keypress']) D.addEventListener(k, e => { e.stopPropagation(); if (k === 'keydown' && e.key === 'Escape') zapri(); });
  addEventListener('keydown', e => { if (!D.hidden && !D.contains(e.target)) { e.stopImmediatePropagation(); if (e.key === 'Escape') zapri(); } }, true);
  P.onclick = async () => { const b = T.value.trim(); if (!b) { S.textContent = 'Najprej kaj napiši.'; T.focus(); return; } P.disabled = true; S.textContent = 'Pošiljam …'; const o = { t: 'komentar', b: b.slice(0, 2000), i: I.value.trim().slice(0, 60), n: tel, j: jez() };
    if (await poslji(o)) { T.value = ''; S.textContent = 'Hvala! Komentar je poslan.'; } else { const v = beri(kljuc, []); v.push(o); pisi(kljuc, v.slice(-10)); T.value = ''; S.textContent = 'Pošiljanje zdaj ne gre. Komentar je shranjen in se pošlje ob naslednjem obisku.'; } P.disabled = false; };
  if (U && !/^(localhost|127\.)|claude/.test(location.hostname)) { const nov = !beri('padalo.obisk', 0); poslji({ t: 'obisk', nov, n: tel, j: jez() }).then(k => { if (k) pisi('padalo.obisk', 1); cakaj(); }); }
})();
