/* Štart: krilo na vrvicah nad pilotom, ki teče po pobočju.
   th = krilo za (−) ali pred (+) pilotom, ph = krilo levo (+) ali desno (−), v = hitrost teka, u = korak v levo. */
(function (root) {
  const { D, clamp, sstep } = PG, L = 7.4;
  class Launch {
    constructor(air, slope, ease = 1) { // slope: naklon v smeri teka (pozitiven navzdol)
      Object.assign(this, { air, slope, ease, t: 0, v: 0, u: 0, f: .12, dth: 0, ph: 0, dph: 0, fail: '', off: false, ran: 0 });
      this.min = -(Math.PI / 2 - Math.atan(slope)) + .06; this.th = this.min;
      this.rough = { miren: .35, termika: .7, mocan: 1.1 }[air.key] * (1 + Math.max(0, air.wind - 5.5) * .1) * ease * PG.P.gnd; this.head = air.wind * .55 * air.d[1]; this.cross = air.wind * .55 * air.d[0];
      this.s = Math.random() * 60; this.kick = (Math.random() < .5 ? -1 : 1) * (.25 + .35 * Math.random()) * this.rough;
    }
    step(dt, run, bl, br, side, auto) { // run: 1 naprej, 0 stoj, -1 nazaj; side: 1 levo, -1 desno; auto: pilot sam stopi pod krilo (dotik)
      this.t += dt; const tz = PG.P.tez || 0; const b = (bl + br) / 2, gust = 1 + .16 * this.rough * Math.sin(this.t * 1.1 + this.s) * Math.sin(this.t * .47 + this.s * 2);
      const su = this.air.sunek ? this.air.sunek(0, 0, 20 + this.t) * .5 : 0, Va = this.va = Math.max(0, this.v) + this.head * gust + su * this.air.d[1], q = Va * Va / 36, up = Math.cos(this.th) * Math.cos(this.ph);
      if (this.fail) { this.f += (.12 - this.f) * dt * 2; this.v *= 1 - dt * 2.5; this.u *= 1 - dt * 3; }
      else {
        const want = Va > 2.2 && (run > 0 || this.th > -55 * D) ? 1 : .15; this.f += clamp(want - this.f, -dt * .5, dt * (.25 + Va * .16) * (1 - .55 * tz));
        const back = sstep(-10 * D, -60 * D, this.th) * this.f, drag = q * (1.5 * (1 + .5 * tz) * back + .3 + 1.5 * b), a = run > 0 ? 4.4 * (1 - this.v / 10.2) - drag * .8 : run < 0 ? -4 * (1 + this.v / 1.8) * (this.v > -1.8 ? 1 : 0) - drag * .4 : -3 * clamp(this.v * 2, -1, 1) - drag * .5 * (this.v > 0 ? 1 : .3);
        this.acc = a; this.v = clamp(this.v + a * dt, -1.8, 9.4); if (this.v > .5) this.ran += dt;
        const us = clamp(side + (auto ? clamp((bl - br) * -1.6, -1, 1) : 0), -1, 1); this.u += clamp(us * 3.4 - this.u, -11 * dt, 11 * dt);
      }
      const lift = 5.4 * (1 - .4 * tz) * q * this.f / (1 + .25 * q), eq = (4 - 15 * tz) * D - 48 * D * b;
      let ath = lift * Math.sin(eq - this.th) + 9.81 / L * .75 * Math.sin(this.th) - (this.fail ? 0 : (this.acc || 0) / L * .5 * Math.cos(this.th)) - this.dth * (.36 / Math.sqrt(PG.P.gnd) * Va / 6 + 3.2 * b + .1);
      this.dth += ath * dt; this.th += this.dth * dt;
      if (this.th < this.min) { this.th = this.min; this.dth = Math.max(0, this.dth); }
      const air = sstep(-60 * D, -35 * D, this.th), n = Math.sin(this.t * 1.7 + this.s) * Math.sin(this.t * .63 + 2 * this.s);
      const aph = air * (this.ph * (1.0 * (.55 + .45 * this.ease)) + this.rough * .9 * n + (this.t < 9 ? this.kick * .5 : 0) * sstep(0, .3, air) + (this.cross + su * this.air.d[0]) * .16 + 3.4 * this.f * Math.min(1.3, q) * (bl - br)) - this.dph * (.9 + 1.2 * b) - (1 - air) * this.ph * 3;
      this.dph += aph * dt; this.ph += (this.dph - (this.fail ? 0 : air * this.u / L)) * dt;
      if (!this.fail) { if (this.th > 35 * D) this.fail = 'naprej'; else if (Math.abs(this.ph) > 48 * D) this.fail = 'stran'; }
      this.lift = Math.pow(Va / 9.4, 2) * (1 + .9 * b) * this.f * up;                 // delež teže, ki jo nosi krilo
      this.hold = Math.abs(this.th) < 24 * D && Math.abs(this.dth) < .9 ? (this.hold || 0) + dt : 0;
      if (!this.fail && this.hold > .5 && this.lift > 1.02 - .24 * sstep(4.5, 8, this.ran) && Va > 7.3 && this.f > .9 && this.th > -20 * D && this.th < 22 * D && Math.abs(this.ph) < 24 * D) this.off = true;
      if (this.fail) { this.th = clamp(this.th, this.min, Math.PI / 2 + Math.atan(this.slope) - .06); this.ph = clamp(this.ph, -1.45, 1.45); }
    }
  }
  /* lega kupole: smer, nato nagib v stran, nato naprej/nazaj */
  const quat = (h, ph, th) => { const m = (a, b) => [a[0] * b[0] - a[1] * b[1] - a[2] * b[2] - a[3] * b[3], a[0] * b[1] + a[1] * b[0] + a[2] * b[3] - a[3] * b[2], a[0] * b[2] - a[1] * b[3] + a[2] * b[0] + a[3] * b[1], a[0] * b[3] + a[1] * b[2] - a[2] * b[1] + a[3] * b[0]], c = Math.cos, s = Math.sin; return m(m([c(h / 2), 0, 0, s(h / 2)], [c(ph / 2), -s(ph / 2), 0, 0]), [c(th / 2), 0, s(th / 2), 0]); };
  root.LA = { Launch, quat };
})(typeof window === 'undefined' ? globalThis : window);
