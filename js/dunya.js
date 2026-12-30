// Kurallar: çizim yok, bu yüzden node ile de ölçülebilir (tools/olc.mjs).
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const D = { hiz: 4.6, donus: 5.8, av: 7, lokma: .16, kayip: .12, meyve: 120, deg: .5, cik: 2.2, hizA: .03, istA: .1 };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), fark = (a, b) => { let d = (b - a) % 6.28318; if (d > Math.PI) d -= 6.28318; if (d < -Math.PI) d += 6.28318; return d; };
export const taban = no => 5 + 2 * (no - 1), basN = boy => 5 + 2 * boy, fiyat = n => Math.round(20 * 1.28 ** n / 5) * 5;
export const denk = (s, me) => s.n < me.n && s.n >= me.n * .75; // boyu sana yakın olanı yutmak %30 fazla uzatır
const ORAN = [.55, .7, 1.4, 2, 2.9, 4.2, 5.8, 7.8, 10.5, 13.5, 17, 21];
export const boyu = (W, s) => { const m = Math.max(2.5, s.g / W.S0 * 5); s.r = .36 * (m / 5) ** .2; s.L = 1.5 + 1.2 * m ** .56; };
function yilan(W, n, x, z, a) { const s = { n, g: n, x, z, a, ta: a, v: 0, p: [], r: 0, L: 0, st: 0, t: 0, w: 0, kor: 0, sis: [] }; boyu(W, s); for (let d = 0; d < s.L + 1; d += .12) s.p.push(x - Math.sin(a) * d, z - Math.cos(a) * d); return s; }
export function kur(no, up) {
  const r = rng(no * 7919 + 13), W = { no, R: 27 + Math.min(4, no * .4), S0: taban(no), up, r, t: 0, st: 'oyna', yl: [], my: [], olay: [], yenen: 0, yaprak: 0 }; W.me = yilan(W, basN(up.boy), 0, 0, Math.PI);
  W.me.ben = 1; ORAN.forEach((o, i) => { const a = i * 2.4 + r() * .6, d = i < 2 ? 7 + i * 2 : 10 + r() * (W.R - 13), s = yilan(W, Math.max(2, Math.round(W.S0 * o * (i > 2 ? 1 + Math.min(1, (no - 1) * .05) : 1) * (.94 + r() * .12))), Math.sin(a) * d, Math.cos(a) * d, r() * 6.28); s.i = i; s.kral = i === ORAN.length - 1; s.av = no > 2 && i >= ORAN.length - Math.min(4, 1 + (no / 4 | 0)); W.yl.push(s); });
  for (let i = 0; i < D.meyve; i++) meyve(W, i < 8 ? 3 + i * .5 : 0); W.my.forEach(m => m.s = 1); return W;
}
function meyve(W, yakin) { const r = W.r; let x, z, k = 0; do { const o = !yakin && W.my.length && r() < .62 ? W.my[r() * W.my.length | 0] : null, a = r() * 6.283, d = o ? .9 + r() * 1.6 : yakin || Math.sqrt(r()) * (W.R - 1.2); x = (o ? o.x : 0) + Math.sin(a) * d; z = (o ? o.z : 0) + Math.cos(a) * d; } while (k++ < 30 && (Math.hypot(x, z) > W.R - 1 || (!yakin && Math.hypot(x - W.me.x, z - W.me.z) < 7 && W.t > 0) || W.my.some(m => (m.x - x) ** 2 + (m.z - z) ** 2 < .5) || W.yl.some(s => !s.st && deger(x, z, s, s.r + .4)))); W.my.push({ x, z, t: r() * 3 | 0, b: r() < .05 ? 1 : 0, s: 0, a: r() * 6.28 }); }
function yuru(W, s, h, dt) {
  s.v += (h - s.v) * Math.min(1, dt * 5); const d = fark(s.a, s.ta), m = D.donus * dt * (s.ben ? 1 + D.hizA * W.up.hiz : .34); s.a += clamp(d, -m, m); s.x += Math.sin(s.a) * s.v * dt; s.z += Math.cos(s.a) * s.v * dt;
  const u = Math.hypot(s.x, s.z), L = W.R - s.r; if (u > L) { s.x *= L / u; s.z *= L / u; } // kenarda durmaz, kayar
  if (Math.hypot(s.x - s.p[0], s.z - s.p[1]) > .12) { s.p.unshift(s.x, s.z); const mx = Math.ceil((s.L + 1.5) / .12) * 2; if (s.p.length > mx) s.p.length = mx; }
}
const deger = (x, z, s, k) => { for (let i = 0, son = Math.min(s.p.length, s.L / .12 * 2 | 0); i < son; i += 4) if ((s.p[i] - x) ** 2 + (s.p[i + 1] - z) ** 2 < k * k) return i + 1; return 0; };
export function adim(W, dt, yon) {
  W.t += dt; const me = W.me, hz = D.hiz * (1 + D.hizA * W.up.hiz) * (me.r / .36) ** .5; const g = Math.hypot(yon.x, yon.z); if (g > .1) me.ta = Math.atan2(yon.x, yon.z); me.kor = Math.max(0, me.kor - dt); yuru(W, me, hz * (.3 + .7 * Math.min(1, g)), dt); me.g += (me.n - me.g) * Math.min(1, dt * 4); boyu(W, me); me.sis = me.sis.filter(b => (b.d += dt * 9) < me.L); 
  if (W.ev) return; // ana ekranda yalnız senin yılanın gezer
  for (const s of W.yl) {
    if (s.st) { s.t += dt; continue; } const dx = me.x - s.x, dz = me.z - s.z, d = Math.hypot(dx, dz), kucuk = s.n < me.n; let h = D.hiz * .42; s.w -= dt;
    if (kucuk && d < 4.5 && W.t > 5) { s.ta = Math.atan2(-dx, -dz) + Math.sin(W.t * 1.5 + s.i) * .6; h = hz * .62; s.w = .4; } else if (!kucuk && s.av && d < D.av && !me.kor) { s.ta = Math.atan2(dx, dz); h = hz * .66; s.w = .3; } else if (s.w < 0) { s.w = 1.5 + W.r() * 2.5; s.ta = s.a + (W.r() - .5) * 2; }
    if (Math.hypot(s.x, s.z) > W.R - 2.5 && Math.sin(s.ta) * s.x + Math.cos(s.ta) * s.z > 0) s.ta = Math.atan2(-s.x, -s.z) + (s.i % 2 ? .9 : -.9);
    yuru(W, s, h, dt); for (const m of W.my) if ((m.x - s.x) ** 2 + (m.z - s.z) ** 2 < (s.r + .3) ** 2) m.ye = 1; if (W.st !== 'oyna' || d > s.L + me.L + 2) continue; const k = (s.r + me.r) * .92;
    if (kucuk) { if (deger(me.x, me.z, s, k + .1)) { const dk = denk(s, me) ? 1.3 : 1; s.st = 1; s.t = 0; me.n += Math.max(1, s.n * D.lokma) * dk; W.yenen++; const y = Math.round((3 + Math.round(ORAN[s.i] * .8)) * dk); W.yaprak += y; me.sis.push({ d: 0, k: .55 }); W.olay.push(['yilan', s, y, dk > 1]); } }
    else if (!me.kor && W.t > 2 && deger(s.x + Math.sin(s.a) * s.r * .5, s.z + Math.cos(s.a) * s.r * .5, me, k * .9)) { // ısırık: biraz kısalır, düşen parçaları geri toplayabilir
      const es = me.n; me.n = Math.max(W.S0 * .6, me.n * (1 - D.kayip)); me.kor = 3; me.a = me.ta = Math.atan2(dx, dz); me.v = hz; const by = (es - me.n) / (W.S0 / 5) * .6; for (let i = 0; i < Math.min(6, by); i++) { const j = Math.min(me.p.length - 2, (me.L / .12 * (.5 + i * .09) | 0) * 2); W.my.push({ x: me.p[j], z: me.p[j + 1], t: i % 3, b: 0, s: 0, a: i }); } W.olay.push(['isir', s]); }
    else { const i = deger(me.x, me.z, s, k); if (i > 4) { const ax = me.x - s.p[i - 1], az = me.z - s.p[i], u = Math.hypot(ax, az) || 1; me.x += ax / u * (k - u); me.z += az / u * (k - u); } } // büyüğün gövdesi ısırmaz, yalnız iter
  }
  const ag = me.r * 1.5 + .25; for (const m of W.my) { m.s = Math.min(1, m.s + dt * 2); const dx = me.x + Math.sin(me.a) * me.r * .6 - m.x, dz = me.z + Math.cos(me.a) * me.r * .6 - m.z, d = Math.hypot(dx, dz); if (d < ag + .7) { const c = Math.min(d, dt * (4 + me.v * 1.2)); m.x += dx / (d || 1) * c; m.z += dz / (d || 1) * c; } if (d < me.r * .8 + .15 && W.st === 'oyna') { m.ye = 1; me.n += (m.b ? 4 : 1) * D.deg * W.S0 / 5 * (1 + D.istA * W.up.istah); me.sis.push({ d: 0, k: m.b ? .4 : .22 }); W.olay.push(['meyve', m]); } }
  W.my = W.my.filter(m => !m.ye); if (W.my.length < D.meyve && W.r() < dt * D.cik) meyve(W);
  if (W.st === 'oyna' && W.yl.every(s => s.st)) { W.st = 'bitti'; const o = 15 + W.no * 5; W.yaprak += o; W.olay.push(['bitti', o]); }
}
