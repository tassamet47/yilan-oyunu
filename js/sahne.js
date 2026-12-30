// Görüntü: mat, soluk renkler; parlama, sarsıntı, yanıp sönme yok.
import * as T from 'three'; import { Hat, PBR, mat as genis, dizinle } from './gorsel.js?v=6'; import { rng } from './dunya.js?v=6';
export const TEMA = [
  { ad: 'Arka Bahçe', ic: '#a9c08c', lk: '#9fb782', dis: '#8ba774', ca: '#6f9163', ag: 'yuvarlak', cc: '#efe3cf', m: [0, 1, 2] },
  { ad: 'Kumsal', ic: '#cfc2a4', lk: '#c4b695', dis: '#c4b088', ca: '#8fa678', ag: 'palmiye', cc: '#e9d3c4', m: [3, 0, 2] },
  { ad: 'Çam Ormanı', ic: '#8fab8a', lk: '#84a180', dis: '#718f70', ca: '#557a5c', ag: 'cam', cc: '#dfe3c6', m: [2, 1, 4] },
  { ad: 'Lavanta Tarlası', ic: '#b9b3c9', lk: '#ada6c0', dis: '#9b94b0', ca: '#80779d', ag: 'yuvarlak', cc: '#8b7fb0', m: [3, 1, 4] },
  { ad: 'İlk Kar', ic: '#c6d1d3', lk: '#bac7ca', dis: '#a5b5ba', ca: '#7f9a96', ag: 'cam', cc: '#dfe6e6', m: [1, 2, 3] },
  { ad: 'Akşamüstü', ic: '#6f7a86', lk: '#66717e', dis: '#56616f', ca: '#4a5a5e', ag: 'yuvarlak', cc: '#a89a8c', m: [3, 0, 1] }];
export const tema = no => TEMA[(no - 1) % TEMA.length];
// yılan desenleri: her biten bahçe bir tane açar
export const DESEN = [['Zeytin', '#7d9b4e', '#a9bd6e', 2], ['Toprak', '#b5764f', '#d3a077', 3], ['Deniz', '#4f8a96', '#83b3b6', 2], ['Hardal', '#c79a3b', '#7a6440', 1], ['Mürdüm', '#7d5f8c', '#a98bb0', 4], ['Kiremit', '#b4574a', '#e6c9a8', 2], ['Çay', '#3f7a5f', '#d9cfae', 3], ['Kömür', '#4b4f58', '#c9a24e', 1], ['Gül', '#bd7382', '#e3b9b6', 4], ['Buğday', '#d1b26e', '#a5793f', 2], ['Gece', '#3e5078', '#8fa3c4', 3], ['Nar', '#93394a', '#d98e6f', 1], ['Süt', '#d9cdb8', '#9c8568', 4]];
const RAKIP = [['#a98f6a', '#c2ab88'], ['#8a9a9e', '#a8b5b6'], ['#b08377', '#c9a298'], ['#8d86a5', '#aaa3bd'], ['#a39a5c', '#beb57d'], ['#6f949a', '#8fb0b3']];
export let hat; let rd, sc, cam, hemi, sun, U, seg, goz, bebek, my = [], zem, tac, dil, dpr, W, asp = 1, gen = 15, kx = 0, kz = 0, los = 0; const tel = matchMedia('(pointer:coarse)').matches, C = new T.Color(), O = new T.Object3D(), v = new T.Vector3(), TA = Math.tan(15 * Math.PI / 180), EG = 60 * Math.PI / 180;
class K { constructor() { this.p = []; this.n = []; this.c = []; } ek(g, r, x, y, z, sx = 1, sy = sx, sz = sx, ry = 0, rx = 0) { g = g.index ? g.toNonIndexed() : g.clone(); O.position.set(x, y, z); O.scale.set(sx, sy, sz); O.rotation.set(rx, ry, 0); O.updateMatrix(); g.applyMatrix4(O.matrix); C.set(r); const a = g.attributes, N = a.position.count; for (let i = 0; i < N * 3; i++) { this.p.push(a.position.array[i]); this.n.push(a.normal.array[i]); } for (let i = 0; i < N; i++) this.c.push(C.r, C.g, C.b); return this; } geo() { const g = new T.BufferGeometry(); for (const [k, a] of [['position', this.p], ['normal', this.n], ['color', this.c]]) g.setAttribute(k, new T.BufferAttribute(new Float32Array(a), 3)); return dizinle(g); } }
const top = new T.SphereGeometry(1, tel ? 10 : 14, tel ? 7 : 10), az = new T.SphereGeometry(1, 9, 7), sil = new T.CylinderGeometry(1, 1, 1, 7), koni = new T.ConeGeometry(1, 1, 9), daire = new T.CircleGeometry(1, 40).rotateX(-Math.PI / 2);
const MEY = [k => k.ek(top, '#b9564b', 0, .3, 0, .3, .28).ek(sil, '#6e5440', 0, .62, 0, .03, .16, .03).ek(az, '#6f9150', .11, .66, 0, .13, .035, .07), // elma
  k => k.ek(az, '#5c6d9a', -.14, .2, .06, .2).ek(az, '#667aa8', .15, .2, .1, .19).ek(az, '#53648f', .01, .22, -.15, .2).ek(az, '#6f9150', 0, .42, 0, .13, .035, .08), // yaban mersini
  k => k.ek(top, '#c98d3f', 0, .3, 0, .29, .27).ek(az, '#6f9150', .05, .58, 0, .15, .035, .08), // portakal
  k => k.ek(top, '#d2b451', 0, .27, 0, .34, .25, .25).ek(az, '#d2b451', .32, .27, 0, .08), // limon
  k => k.ek(koni, '#a9644f', 0, .1, 0, .001).ek(sil, '#e6d9bf', 0, .16, 0, .1, .32, .1).ek(az, '#a9644f', 0, .34, 0, .28, .19).ek(az, '#e6d0b8', .1, .5, .08, .055, .03).ek(az, '#e6d0b8', -.12, .48, -.04, .05, .03)]; // mantar
const AGAC = { yuvarlak: (k, x, z, s, c) => k.ek(sil, '#86705a', x, s * .5, z, s * .16, s, s * .16).ek(top, c, x, s * 1.5, z, s * .85, s * .8).ek(az, c, x + s * .5, s * 1.15, z + s * .3, s * .45), cam: (k, x, z, s, c) => k.ek(sil, '#7a6653', x, s * .25, z, s * .14, s * .5, s * .14).ek(koni, c, x, s * 1.1, z, s * .8, s * 1.4).ek(koni, c, x, s * 1.75, z, s * .58, s * 1.2), palmiye: (k, x, z, s, c) => { k.ek(sil, '#a3866a', x, s * .9, z, s * .11, s * 1.8, s * .11); for (let i = 0; i < 6; i++) k.ek(az, c, x + Math.sin(i * 1.047) * s * .55, s * 1.75, z + Math.cos(i * 1.047) * s * .55, s * .16, s * .07, s * .62, i * 1.047, .35); } };
// Sakin kamera: hedef 'pay' kadar uzaklaşmadan kamera kıpırdamaz, sonra yumuşak yayla izler (mide bulantısına karşı; sarsıntı ve ani zoom ekleme)
const yay = (K, e, h, pay, w, dt) => { const g = 'h' + e, v = 'v' + e, f = h - (K[g] ??= h); if (Math.abs(f) > pay) K[g] += f - Math.sign(f) * pay; K[v] = (K[v] || 0) + ((K[g] - K[e]) * w * w - 2 * w * (K[v] || 0)) * dt; K[e] += K[v] * dt; };
const KM = { x: 0, z: 0 };
export function baslat(cv) {
  rd = new T.WebGLRenderer({ canvas: cv, antialias: false }); dpr = Math.min(devicePixelRatio || 1, tel ? 1.6 : 2); rd.shadowMap.enabled = true; rd.shadowMap.type = T.PCFSoftShadowMap; sc = new T.Scene(); cam = new T.PerspectiveCamera(30, 1, 1, 300);
  hat = new Hat(rd, { isik: [.4, 1.25], a: { ao: .95, aoR: .8, bloom: .3, esik: 1.2, poz: .93, doy: .94, kon: .12, kar: .18 } });
  hemi = new T.HemisphereLight('#fffaf0', '#b9b09c', 2); sun = new T.DirectionalLight('#fff0d8', 1.5); sun.castShadow = true; sun.shadow.mapSize.setScalar(tel ? 1024 : 2048); sun.shadow.normalBias = .05; sun.shadow.intensity = .55; sc.add(hemi, sun, sun.target);
  const im = (g, n, m, golge = true) => { const q = new T.InstancedMesh(g, m || new PBR(), n); q.frustumCulled = false; q.castShadow = golge; q.receiveShadow = false; q.instanceMatrix.setUsage(T.DynamicDrawUsage); sc.add(q); return q; };
  seg = im(top, 1500, new PBR({ roughness: .36 })); seg.setColorAt(0, C); seg.instanceColor.setUsage(T.DynamicDrawUsage); goz = im(az, 40, new PBR({ color: '#f3ecdc', roughness: .12 }), false); bebek = im(az, 40, new PBR({ color: '#2f3230', roughness: .08 }), false);
  const vk = new PBR({ vertexColors: true, roughness: .3 }); my = MEY.map(f => { const k = new K(); f(k); return im(k.geo(), 200, vk); });
  const t = new K(); t.ek(sil, '#cda64c', 0, .12, 0, .42, .22, .42); for (let i = 0; i < 5; i++) t.ek(koni, '#cda64c', Math.sin(i * 1.257) * .34, .34, Math.cos(i * 1.257) * .34, .12, .3, .12); tac = new T.Mesh(t.geo(), vk); tac.castShadow = true; sc.add(tac);
  dil = new T.Mesh(new T.BoxGeometry(.07, .03, .5).translate(0, 0, .25), new PBR({ color: '#b8606a' })); sc.add(dil); boyut(); addEventListener('resize', boyut);
}
export function boyut() { asp = innerWidth / innerHeight; hat.boyut(); cam.aspect = asp; cam.updateProjectionMatrix(); }
export function isik(l) { los = l; hemi.intensity = l ? .62 : 2; sun.intensity = l ? .5 : 1.5; if (W) zemin(); }
const koyu = c => C.set(c).multiplyScalar(los ? .2 : 1);
function zemin() { const t = tema(W.no); sc.background = koyu(t.dis).clone(); sc.fog = new T.Fog(sc.background, 60, 130); hat.cevre(sc, { ust: los ? '#26304c' : '#9cc4e6', ufuk: los ? '#3a4258' : '#e6ead8', yer: '#' + koyu(t.dis).getHexString(), gun: '#ffe9c8', yon: new T.Vector3(-18, 40, 10), gece: los, g: los ? .7 : .42 }); document.querySelector('meta[name=theme-color]').content = '#' + sc.background.getHexString(); }
// çimen: tek çizimde yüzlerce tutam, rüzgârda hafifçe salınır
let cim; const RZ = { value: 0 };
function cimen(t, r, R) { if (cim) { sc.remove(cim); cim.geometry.dispose(); cim.material.dispose(); cim.dispose(); } const P = [], c = [], i5 = t.ad === 'İlk Kar' || t.ad === 'Kumsal'; for (let i = 0; i < 5; i++) { const a = i * 1.257, x = Math.sin(a) * .07, z = Math.cos(a) * .07, e = .035, ux = Math.cos(a) * e, uz = -Math.sin(a) * e, h = .2 + (i % 3) * .06; P.push(x - ux, 0, z - uz, x + ux, 0, z + uz, x * 2.4, h, z * 2.4); c.push(.72, .72, .72, .72, .72, .72, 1.12, 1.12, 1.12); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(P.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); const n = Math.round(Math.min(tel ? 900 : 2600, R * R * (tel ? 1.1 : 3)) * (i5 ? .35 : 1)); const m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }); m.onBeforeCompile = s => { s.uniforms.rz = RZ; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float rz;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.x+=position.y*.28*sin(rz*1.3+instanceMatrix[3].x*.6+instanceMatrix[3].z*.4);').replace('#include <defaultnormal_vertex>', 'vec3 transformedNormal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);'); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); }; cim = new T.InstancedMesh(g, m, n); cim.receiveShadow = true; cim.frustumCulled = false; const a1 = new T.Color(t.lk), a2 = new T.Color(t.ca); for (let i = 0; i < n; i++) { const a = r() * 6.283, d = Math.sqrt(r()) * (R - .3), s = .7 + r() * .8; O.position.set(Math.sin(a) * d, 0, Math.cos(a) * d); O.rotation.set(0, r() * 6, 0); O.scale.set(s, s, s); O.updateMatrix(); cim.setMatrixAt(i, O.matrix); cim.setColorAt(i, C.copy(a1).lerp(a2, r() * .5)); } sc.add(cim); }
export function yukle(w) {
  W = w; const t = tema(W.no), r = rng(W.no * 31 + 5), k = new K(), R = W.R; if (zem) { sc.remove(zem); zem.geometry.dispose(); } k.ek(daire, t.dis, 0, -.06, 0, 200).ek(daire, t.ic, 0, 0, 0, R + .6);
  for (let i = 0; i < 16; i++) { const a = r() * 6.28, s = 1.5 + r() * 3, d = r() * (R - s - 1); k.ek(daire, t.lk, Math.sin(a) * d, .012 + i * .0012, Math.cos(a) * d, s, 1, s * (.6 + r() * .4), r() * 3); }
  for (let i = 0; i < 46; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * (R - 1), x = Math.sin(a) * d, z = Math.cos(a) * d; if (i % 2) for (let j = 0; j < 3; j++) k.ek(koni, t.ca, x + (r() - .5) * .4, .12, z + (r() - .5) * .3, .05, .28, .05); else k.ek(az, t.cc, x, .1, z, .11, .05).ek(az, t.cc, x + .3, .08, z + .15, .08, .04); }
  const N = Math.round(R * 3.6); for (let i = 0; i < N; i++) { const a = i / N * 6.283, s = .85 + r() * .5; k.ek(az, t.ca, Math.sin(a) * (R + 1 + r() * .3), s * .35, Math.cos(a) * (R + 1 + r() * .3), s, s * .8, s, r() * 3); }
  for (let i = 0; i < 90; i++) { const a = i * 2.4 + r(), d = R + 4 + Math.sqrt(i / 90) * 26; AGAC[t.ag](k, Math.sin(a) * d, Math.cos(a) * d, 1.3 + r() * 1.1, t.ca); }
  zem = new T.Mesh(k.geo(), genis({ vertexColors: true, roughness: .92 })); cimen(t, r, R); zem.receiveShadow = zem.castShadow = true; zem.frustumCulled = false; sc.add(zem); zemin();
}
export const ekrana = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * innerWidth, (1 - v.y) / 2 * innerHeight]; };
export function kamera(mod, dt) { // mod: ev | oyun | son
  const me = W.me; let w = 16.5 * (me.r / .36) ** .75, x = me.x, z = me.z, pay = gen * .06; if (mod === 'ev') { w = 14; pay = 7; z += asp < 1 ? 2.6 : 1.4; } if (mod === 'son') { w *= 1.35; z += asp < 1 ? 5 : 2; } if (dt === 0) { gen = w; Object.assign(KM, { x, z, hx: x, hz: z, vx: 0, vz: 0 }); } gen += (w - gen) * (1 - Math.exp(-dt * .8)); const yw = mod === 'oyun' ? 5.5 : 2; yay(KM, 'x', x, pay, yw, dt); yay(KM, 'z', z, pay, yw, dt); kx = KM.x; kz = KM.z;
  const d = Math.max(gen / (2 * TA * asp), gen * 1.12 / (2 * TA)); cam.position.set(kx, Math.sin(EG) * d, kz + Math.cos(EG) * d); cam.lookAt(kx, 0, kz); cam.updateMatrixWorld(); if (sc.fog) { sc.fog.near = d + 18; sc.fog.far = d + 90; }
  const g = 1.3 ** Math.ceil(Math.log(Math.max(gen, gen * asp) * 1.05 + 3) / Math.log(1.3)), L = sun.shadow.camera, q = g * .12, sx = Math.round(kx / q) * q, sz = Math.round(kz / q) * q; L.left = -g; L.right = g; L.top = g * 1.3; L.bottom = -g * 1.3; L.near = 1; L.far = 120; L.updateProjectionMatrix(); sun.target.position.set(sx, 0, sz); sun.position.set(sx - 18, 40, sz + 10);
}
const koy = (m, i, x, y, z, a, sx, sy = sx, sz = sx) => { O.position.set(x, y, z); O.rotation.set(0, a, 0); O.scale.set(sx, sy, sz); O.updateMatrix(); m.setMatrixAt(i, O.matrix); };
const A1 = new T.Color(), A2 = new T.Color();
export function ciz(ds, z) { // ds: oyuncunun deseni
  RZ.value = z; const me = W.me, d = gen * Math.max(1, asp) * .9 + 5; let n = 0, g = 0; tac.visible = false;
  const gir = Math.min(1, W.t * 1.4); for (const s of W.ev ? [me] : [me, ...W.yl]) {
    const u = s.st ? Math.min(1, s.t / .9) : 0; if (u >= 1) continue; if (Math.hypot(s.x - kx, s.z - kz) > d + s.L) continue; const D = s.ben ? DESEN[ds] : null, [c1, c2] = D ? [D[1], D[2]] : RAKIP[s.i % 6], per = D ? D[3] : 3; A1.set(c1); A2.set(c2); if (s.kor > 0) { const q = Math.min(1, s.kor) * .45; A1.lerp(C.set('#e9e2d2'), q); A2.lerp(C, q); }
    const ar = s.r * .5, N = Math.max(4, Math.floor(s.L / ar)), mx = me.x + Math.sin(me.a) * me.r, mz = me.z + Math.cos(me.a) * me.r;
    for (let i = N; i >= 1 && n < 1499; i--) { const j = Math.min(s.p.length / 2 - 1, i * ar / .12), j0 = Math.floor(j) * 2, f = j % 1, j1 = Math.min(s.p.length - 2, j0 + 2); let x = s.p[j0] * (1 - f) + s.p[j1] * f, zz = s.p[j0 + 1] * (1 - f) + s.p[j1 + 1] * f, k = s.r * Math.min(1, .3 + (N - i) * ar / (s.r * 6)) * (s.ben ? 1 : gir); // kuyruk incelir
      if (s.ben) { for (const b of s.sis) { const q = (i * ar - b.d) / (s.r * 1.3); if (q * q < 6) k *= 1 + b.k * Math.exp(-q * q); } }
      if (u) { const q = Math.max(0, Math.min(1, u * 2 - (i / N))); const e = q * q * (3 - 2 * q); x += (mx - x) * e; zz += (mz - zz) * e; k *= 1 - e; if (k < s.r * .4) continue; }
      koy(seg, n, x, k * .82, zz, 0, k, k * .88, k); seg.setColorAt(n++, per === 1 ? (i % 8 < 2 ? A2 : A1) : per === 4 ? (i % 12 < 6 ? A2 : A1) : i % (per * 3) < per ? A2 : A1); }
    const e = 1 - u, r = s.r * 1.16 * e * (s.ben ? 1 : gir), sn = Math.sin(s.a), cs = Math.cos(s.a), hx = s.x + (mx - s.x) * u, hz = s.z + (mz - s.z) * u; koy(seg, n, hx, r * .86, hz, s.a, r, r * .86, r * 1.12); seg.setColorAt(n++, A1);
    for (const q of [-1, 1]) { const x = hx + cs * q * r * .52 + sn * r * .5, y = r * 1.32, zz = hz - sn * q * r * .52 + cs * r * .5; koy(goz, g, x, y, zz, s.a, r * .32); koy(bebek, g++, x + sn * r * .1, y + r * .13, zz + cs * r * .1, s.a, r * .21); }
    if (s.kral) { tac.visible = true; tac.position.set(hx - sn * r * .25, r * 1.55, hz - cs * r * .25); tac.scale.setScalar(r * 1.05); tac.rotation.y = s.a; }
    if (s.ben) { const q = Math.max(0, Math.sin(z * 1.3) * 3 - 2.1); dil.visible = q > 0; dil.position.set(hx + sn * r, r * .6, hz + cs * r); dil.rotation.y = s.a; dil.scale.set(r * 2, 1, q * r * 2); }
  }
  seg.count = n; seg.instanceMatrix.needsUpdate = seg.instanceColor.needsUpdate = true; goz.count = bebek.count = g; goz.instanceMatrix.needsUpdate = bebek.instanceMatrix.needsUpdate = true;
  const t = tema(W.no).m, sy = my.map(() => 0), bk = .85 + me.r * .5; for (const m of W.ev ? [] : W.my) { if (Math.abs(m.x - kx) > d || Math.abs(m.z - kz) > d) continue; const i = t[m.t]; koy(my[i], sy[i]++, m.x, 0, m.z, m.a, m.s * gir * bk * (m.b ? 1.7 : 1)); } my.forEach((q, i) => { q.count = sy[i]; q.instanceMatrix.needsUpdate = true; }); hat.ciz(sc, cam, sun);
}
export const kis = () => { };
export const tuval = () => rd.domElement;
