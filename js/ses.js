// Kısık, tok sesler. Tiz, yükselen ya da üst üste binen ses yok; müzik seyrek tuşlardan oluşur.
let c, efk, muz, a = 1, b = 1, son = 0, k = 0; const f = m => 440 * 2 ** ((m - 69) / 12);
export function ses(x, y) { a = x; b = y; if (c) { efk.gain.setTargetAtTime(a ? .42 : 0, c.currentTime, .05); muz.gain.setTargetAtTime(b ? .3 : 0, c.currentTime, .3); } }
export function uyan() { if (!c) { try { c = new (window.AudioContext || window.webkitAudioContext)(); } catch { return; } const L = c.createBiquadFilter(); L.type = 'lowpass'; L.frequency.value = 1100; efk = c.createGain(); muz = c.createGain(); efk.gain.value = muz.gain.value = 0; efk.connect(L); muz.connect(L); L.connect(c.destination); const D = c.createDelay(1), g = c.createGain(); D.delayTime.value = .42; g.gain.value = .22; muz.connect(D); D.connect(g); g.connect(L); ses(a, b); } if (c.state === 'suspended') c.resume(); }
export const sus = x => { if (c) x ? c.suspend() : c.resume(); };
function tus(m, t, v, d, h = efk) { for (const [q, w, u] of [[1, 1, 1], [2, .12, .45]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f(m) * q; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * w, t + .014); g.gain.exponentialRampToValueAtTime(.0004, t + d * u); o.connect(g); g.connect(h); o.start(t); o.stop(t + d * u + .05); } }
const ok = () => c && a && c.state === 'running';
// akorlar: Fa maj7, Re m7, La m7, Sol 6; efektler de o anki akordan ses alır, müzikle çakışmaz
const AK = [[41, 48, 52, 57, 60], [38, 45, 53, 57, 60], [45, 52, 55, 60, 64], [43, 50, 55, 59, 62]]; let sira = 0, ad = 0, y = 0; const akor = () => AK[sira % 4];
export const cal = {
  meyve() { if (!ok() || c.currentTime - son < .16) return; son = c.currentTime; const A = akor(); tus(A[2 + (y = (y + 1) % 3)], son, .1, .16); },
  lokma(i) { if (!ok()) return; const t = c.currentTime; if (t - son < .05) return; son = t; const A = akor(); tus(A[2 + i % 3] + (i / 3 | 0) % 3 * 12, t, .09, .22); },
  halka(n) { if (!ok()) return; const A = akor(), t = c.currentTime; tus(A[0] + 12, t, .22, .7); tus(A[2], t + .07, .14, .6); if (n > 5) tus(A[4], t + .14, .12, .7); },
  yilan() { if (ok()) { const A = akor(), t = c.currentTime; son = t + .2; tus(A[1], t, .2, .5); tus(A[3], t + .1, .15, .7); } },
  isir() { if (ok()) tus(33, c.currentTime, .3, .3); }, dugme() { if (ok()) tus(akor()[2], c.currentTime, .1, .2); }, al() { if (ok()) { const A = akor(), t = c.currentTime; tus(A[2], t, .12, .4); tus(A[4], t + .08, .1, .5); } },
  bitti() { if (ok()) [48, 55, 60, 64].forEach((n, i) => tus(n, c.currentTime + .2 + i * .2, .15, 2.2)); } };
export function vurus() { if (!c || !b || c.state !== 'running') return; if (k < c.currentTime - .5) k = c.currentTime + .4; while (k < c.currentTime + .15) { const A = akor(); if (ad === 0) A.slice(0, 3).forEach((n, i) => tus(n, k + i * .06, .13, 4.4, muz)); else if (ad === 4) tus(A[3], k, .08, 3, muz); else if (Math.random() < .22) tus(A[2 + Math.random() * 3 | 0] + 12, k, .055, 2.4, muz); k += .52; if (++ad === 8) { ad = 0; sira++; } } }
