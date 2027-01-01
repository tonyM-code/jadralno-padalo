/* Kaj je novega: besedilo je v novosti.txt, da ga je lahko popravljati brez kode */
(() => {
  const E = document.getElementById('novP'); if (!E) return; let T = null, caka = false; const odprti = new Set(), IK = '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21C9 9 39 9 43 21c-5-3-8-3-11 0-5-3-11-3-16 0-3-3-6-3-11 0Z" fill="currentColor" stroke-width="2"/><path d="M6 21l17 15M42 21L25 36M16 21l7 15M32 21l-7 15" stroke-width="2"/><circle cx="24" cy="39" r="4" fill="currentColor" stroke="none"/></svg>';
  const el = (ime, besedilo) => { const e = document.createElement(ime); e.textContent = besedilo; return e; };
  function risi() {
    const en = document.documentElement.lang === 'en', izberi = d => (en && d[1]) || d[0]; E.replaceChildren();
    if (T === null) { E.append(el('p', en ? 'Loading …' : 'Nalagam …')); return; }
    if (T === '') { E.append(el('p', en ? 'The text could not be loaded. Try again later.' : 'Besedila ni bilo mogoče naložiti. Poskusi kasneje.')); return; }
    /* seznam posodobitev: datum s črto, pod njim kartica z ikono; ob kliku se odpre besedilo */
    let ul = null, K = null, dat = null, vr = null, B = null;
    for (const vrsta of T.split(/\r?\n/)) {
      const v = vrsta.trim(), deli = z => v.slice(z).split('|').map(s => s.trim()), m = /^(datum|vrsta):/i.exec(v);
      if (v.startsWith('##')) { if (!K) continue; ul = null; B.append(el('h4', izberi(deli(2)))); }
      else if (v.startsWith('#') && vrsta[0] === '#') {
        ul = null; dat = el('h3', ''); K = document.createElement('details'); const s = document.createElement('summary'), t = document.createElement('span'); vr = el('small', ''); s.innerHTML = IK; t.append(vr, el('b', izberi(deli(1)))); s.append(t); B = document.createElement('div'); K.append(s, B); K.open = odprti.has(E.querySelectorAll('details').length);
        const n = E.querySelectorAll('details').length; K.addEventListener('toggle', e => { if (e.target.isConnected) odprti[e.target.open ? 'add' : 'delete'](n); }); E.append(dat, K); }
      else if (m && K) (m[1].toLowerCase() === 'datum' ? dat : vr).textContent = izberi(deli(m[0].length));
      else if (v.startsWith('-') && K) { if (!ul) B.append(ul = document.createElement('ul')); ul.append(el('li', izberi(deli(1)))); }
    }
  }
  async function nalozi() { if (T || caka) return; caka = true; T = null; risi(); try { const r = await fetch('novosti.txt', { cache: 'no-cache' }); if (!r.ok) throw 0; T = await r.text(); } catch { T = ''; } caka = false; risi(); }
  document.getElementById('novG').addEventListener('click', () => { nalozi(); E.closest('.scr').scrollTop = 0; });
  new MutationObserver(risi).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
