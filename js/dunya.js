// Kurallar: çizim yok, bu yüzden node ile de ölçülebilir (tools/olc.mjs).
export const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const D = { hiz: 5, donus: 6.4, lokma: .13, meyve: 150, deg: .26, cik: 5, hizA: .03, istA: .1, sar: 1.3 };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), fark = (a, b) => { let d = (b - a) % 6.28318; if (d > Math.PI) d -= 6.28318; if (d < -Math.PI) d += 6.28318; return d; };
export const taban = no => 5 + 2 * (no - 1), basN = boy => 5 + 2 * boy, fiyat = n => Math.round(20 * 1.28 ** n / 5) * 5;
// halkanın çevresi yılanın boyundan biraz uzunsa sarılabilir
export const sarilir = (s, me) => me.L >= s.L * D.sar + 4.5;
const icinde = (x, z, P, n) => { let c = false; for (let i = 0, j = n - 2; i < n; j = i, i += 2) { const a = P[i + 1], b = P[j + 1]; if (a > z !== b > z && x < (P[j] - P[i]) * (z - a) / (b - a) + P[i]) c = !c; } return c; };
const alan = (P, n) => { let a = 0; for (let i = 0, j = n - 2; i < n; j = i, i += 2) a += P[j] * P[i + 1] - P[i] * P[j + 1]; return Math.abs(a / 2); };
const ORAN = [.55, .7, 1.4, 2, 2.9, 4.2, 5.8, 7.8, 10.5, 13.5, 17, 21];
export const boyu = (W, s) => { const m = Math.max(2.5, s.g / W.S0 * 5); s.r = .36 * (m / 5) ** .2; s.L = s.ben ? 10 + 1.7 * m ** .6 : 1.5 + 1.2 * m ** .56; };
function yilan(W, n, x, z, a, ben) { const s = { ben, n, g: n, x, z, a, ta: a, v: 0, p: [], r: 0, L: 0, st: 0, t: 0, w: 0, kor: 0, sis: [] }; boyu(W, s); for (let d = 0; d < s.L + 1; d += .12) s.p.push(x - Math.sin(a) * d, z - Math.cos(a) * d); return s; }
export function kur(no, up) {
  const r = rng(no * 7919 + 13), W = { no, R: 27 + Math.min(4, no * .4), S0: taban(no), up, r, t: 0, st: 'oyna', yl: [], my: [], olay: [], yenen: 0, yaprak: 0 }; W.me = yilan(W, basN(up.boy), 0, 0, Math.PI, 1); W.yol = W.son = 0; W.sira = 0;
  ORAN.forEach((o, i) => { const a = i * 2.4 + r() * .6, d = i < 2 ? 7 + i * 2 : 10 + r() * (W.R - 13), s = yilan(W, Math.max(2, Math.round(W.S0 * o * (i > 2 ? 1 + Math.min(1, (no - 1) * .05) : 1) * (.94 + r() * .12))), Math.sin(a) * d, Math.cos(a) * d, r() * 6.28); s.i = i; s.kral = i === ORAN.length - 1; W.yl.push(s); });
  for (let i = 0; i < D.meyve; i++) meyve(W, i < 8 ? 3 + i * .5 : 0); W.my.forEach(m => m.s = 1); return W;
}
function meyve(W, yakin) { const r = W.r; let x, z, k = 0; do { const o = !yakin && W.my.length && r() < .62 ? W.my[r() * W.my.length | 0] : null, a = r() * 6.283, d = o ? .9 + r() * 1.6 : yakin || Math.sqrt(r()) * (W.R - 1.2); x = (o ? o.x : 0) + Math.sin(a) * d; z = (o ? o.z : 0) + Math.cos(a) * d; } while (k++ < 30 && (Math.hypot(x, z) > W.R - 1 || (!yakin && Math.hypot(x - W.me.x, z - W.me.z) < 7 && W.t > 0) || W.my.some(m => (m.x - x) ** 2 + (m.z - z) ** 2 < .5) || W.yl.some(s => !s.st && deger(x, z, s, s.r + .4)))); W.my.push({ x, z, t: r() * 3 | 0, b: r() < .05 ? 1 : 0, s: 0, a: r() * 6.28 }); }
function yuru(W, s, h, dt) {
  if (s.ben) W.yol += s.v * dt; s.v += (h - s.v) * Math.min(1, dt * 5); const d = fark(s.a, s.ta), m = D.donus * dt * (s.ben ? (1 + D.hizA * W.up.hiz) * Math.max(1, s.v / D.hiz) : .34); s.a += clamp(d, -m, m); s.x += Math.sin(s.a) * s.v * dt; s.z += Math.cos(s.a) * s.v * dt;
  const u = Math.hypot(s.x, s.z), L = W.R - s.r; if (u > L) { s.x *= L / u; s.z *= L / u; } // kenarda durmaz, kayar
  if (Math.hypot(s.x - s.p[0], s.z - s.p[1]) > .12) { s.p.unshift(s.x, s.z); const mx = Math.ceil((s.L + 1.5) / .12) * 2; if (s.p.length > mx) s.p.length = mx; }
}
const deger = (x, z, s, k) => { for (let i = 0, son = Math.min(s.p.length, s.L / .12 * 2 | 0); i < son; i += 4) if ((s.p[i] - x) ** 2 + (s.p[i + 1] - z) ** 2 < k * k) return i + 1; return 0; };

// başın gövdene en yakın olduğu yer: halka oradan kapanır. Bir halkada kullanılan gövde ikinci kez kullanılmaz
function halka(W) { const me = W.me, p = me.p, taze = Math.min(me.L, W.yol - W.son), en = Math.max(4.2, me.r * 9), son = Math.min(p.length - 2, (taze / .12 | 0) * 2); W.on = 0; if (taze < en) return 0; let yd = 1e9, yj = 0; for (let j = (en / .12 | 0) * 2; j <= son; j += 4) { const d = Math.hypot(p[j] - me.x, p[j + 1] - me.z); if (d < yd) { yd = d; yj = j; } } if (!yj) return 0; const n = yj + 2; if (yd < me.r * 1.7 + .3 + Math.min(1.2, taze * .06) && alan(p, n) > 1.1) return n; if (yd < taze * .3 && yd < 7 && alan(p, n) > 2) W.on = n; return 0; }
function sar(W, n) { const me = W.me, P = me.p; let mx = 0, mz = 0; for (let i = 0; i < n; i += 2) { mx += P[i]; mz += P[i + 1]; } mx /= n / 2; mz /= n / 2; const M = W.my.filter(m => !m.cek && icinde(m.x, m.z, P, n)), Y = W.yl.filter(s => { if (s.st || !icinde(s.x, s.z, P, n)) return false; let a = 0, t = 0; for (let i = 0, e = Math.min(s.p.length, s.L / .12 * 2 | 0); i < e; i += 8) { t++; if (icinde(s.p[i], s.p[i + 1], P, n)) a++; } return a >= t * .6; });
  W.son = W.yol; if (!M.length && !Y.length) return; const kat = 1 + Math.min(2, .06 * Math.max(0, M.length - 1)); M.sort((a, b) => Math.hypot(a.x - me.x, a.z - me.z) - Math.hypot(b.x - me.x, b.z - me.z)); M.forEach((m, i) => { m.cek = .1 + i * Math.min(.06, .9 / M.length); m.i = i; m.kat = kat; }); let y = Math.floor(M.length / 4); const yk = Y.length > 1 ? 1 + (Y.length - 1) * .5 : 1; for (const q of Y) { q.st = 1; q.t = 0; me.n += Math.max(1, q.n * D.lokma) * yk; W.yenen++; y += Math.round((3 + Math.round(ORAN[q.i] * .8)) * yk); W.olay.push(['yilan', q]); } if (Y.length) me.sis.push({ d: 0, k: .5 }); W.yaprak += y; W.olay.push(['halka', mx, mz, M.length, Y.length, y, n]); }
export function adim(W, dt, yon) {
  W.t += dt; const me = W.me, hz = D.hiz * (1 + D.hizA * W.up.hiz) * (me.r / .36) ** .8, g = Math.hypot(yon.x, yon.z); if (g > .1) me.ta = Math.atan2(yon.x, yon.z); yuru(W, me, hz * Math.min(1.6, g), dt); me.g += (me.n - me.g) * Math.min(1, dt * 3); boyu(W, me); me.sis = me.sis.filter(b => (b.d += dt * 12) < me.L);
  if (W.ev) return; // ana ekranda yalnız senin yılanın gezer
  for (const s of W.yl) {
    if (s.st) { s.t += dt; continue; } const dx = me.x - s.x, dz = me.z - s.z, d = Math.hypot(dx, dz); let h = D.hiz * .36; s.w -= dt; s.don = Math.max(0, (s.don || 0) - dt);
    if (d < 3.2 && W.t > 5 && !s.don) { s.ta = Math.atan2(-dx, -dz) + Math.sin(W.t * 1.5 + s.i) * .5; h = D.hiz * .5; s.w = .5; } else if (s.w < 0) { s.w = 1.5 + W.r() * 2.5; s.ta = s.a + (W.r() - .5) * 2; }
    if (Math.hypot(s.x, s.z) > W.R - 2.5 && Math.sin(s.ta) * s.x + Math.cos(s.ta) * s.z > 0) s.ta = Math.atan2(-s.x, -s.z) + (s.i % 2 ? .9 : -.9);
    yuru(W, s, h, dt); for (const m of W.my) if (!m.cek && (m.x - s.x) ** 2 + (m.z - s.z) ** 2 < (s.r + .3) ** 2) m.ye = 1; if (d > s.L + me.L + 2) continue; const k = (s.r + me.r) * .92;
    const i = deger(s.x, s.z, me, k); if (i) { const ax = s.x - me.p[i - 1], az = s.z - me.p[i], u = Math.hypot(ax, az) || 1; s.x += ax / u * (k - u); s.z += az / u * (k - u); if (!s.don) { s.ta = Math.atan2(ax, az) + (W.r() - .5) * 1.4; s.don = .7; s.w = 1.2; } } // gövden çittir, içerideki kaçamaz
    const q = deger(me.x, me.z, s, k); if (q > 4) { const ax = me.x - s.p[q - 1], az = me.z - s.p[q], u = Math.hypot(ax, az) || 1; me.x += ax / u * (k - u); me.z += az / u * (k - u); }
  }
  if (W.st === 'oyna') { const n = halka(W); if (n) sar(W, n); }
  const bn = m => { me.n += (m.b ? 4 : 1) * D.deg * W.S0 / 5 * (1 + D.istA * W.up.istah) * (m.kat || 1); };
  const ag = me.r * 1.5 + .25; for (const m of W.my) { m.s = Math.min(1, m.s + dt * 2); const dx = me.x + Math.sin(me.a) * me.r * .6 - m.x, dz = me.z + Math.cos(me.a) * me.r * .6 - m.z, d = Math.hypot(dx, dz) || 1; if (m.cek) { if ((m.cek -= dt) <= .001) { m.cek = .001; m.uc = (m.uc || 0) + dt; const c = Math.min(d, dt * (6 + m.uc * 38)); m.x += dx / d * c; m.z += dz / d * c; m.y = Math.max(0, Math.sin(Math.min(1, m.uc * 2.4) * 3.14)) * 1.3; if (d < me.r + .35) { m.ye = 1; bn(m); me.sis.push({ d: 0, k: .2 }); W.olay.push(['lokma', m]); } } continue; } if (d < ag + .5) { const c = Math.min(d, dt * (4 + me.v * 1.2)); m.x += dx / d * c; m.z += dz / d * c; } if (d < me.r * .8 + .15 && W.st === 'oyna') { m.ye = 1; bn(m); me.sis.push({ d: 0, k: m.b ? .4 : .22 }); W.olay.push(['meyve', m]); } }
  W.my = W.my.filter(m => !m.ye); if (W.my.length < D.meyve && W.r() < dt * D.cik) meyve(W);
  if (W.st === 'oyna' && W.yl.every(s => s.st)) { W.st = 'bitti'; const o = 15 + W.no * 5; W.yaprak += o; W.olay.push(['bitti', o]); }
}
// sınama oyuncusu: bir merkezin çevresinde halka çizer. bec 0-1
export function bot(W, bec = .8) { const me = W.me, B = W.bt ||= { t: 0 }; B.t -= 1 / 30; const R = Math.max(1.5, Math.min(5, me.L / 6.28 * .8)); if (!B.c || B.son !== W.son || B.t < 0) { B.son = W.son; B.t = 9 + me.L / D.hiz; let e = -1; for (const s of W.yl) if (!s.st && sarilir(s, me)) { const q = 9 / (Math.hypot(s.x - me.x, s.z - me.z) + 3) * (.4 + bec); if (q > e) { e = q; B.c = s; } } for (let i = 0; i < 14; i++) { const m = W.my[W.r() * W.my.length | 0], k = W.my.filter(o => Math.hypot(o.x - m.x, o.z - m.z) < R).length, q = k / (Math.hypot(m.x - me.x, m.z - me.z) + 5) * bec; if (q > e) { e = q; B.c = m; } } B.y = 0; }
  const c = B.c, x = me.x - (c.p ? (c.x + c.p[Math.min(c.p.length - 2, (c.L / .12 | 0) & ~1)]) / 2 : c.x), z = me.z - (c.p ? (c.z + c.p[Math.min(c.p.length - 1, (c.L / .12 | 0) | 1)]) / 2 : c.z), d = Math.hypot(x, z) || 1; if (c.st || c.ye) { B.t = -1; } if (d > R * 1.7) return { x: -x / d, z: -z / d }; const k = (R - d) / R * 1.6, ux = -z / d + x / d * k, uz = x / d + z / d * k, u = Math.hypot(ux, uz); return { x: ux / u, z: uz / u }; }
