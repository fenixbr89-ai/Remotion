import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

export const COR = {
  azul: '#0A4FF0',
  azulEsc: '#0A2A8C',
  verde: '#00D775',
  verdeAgua: '#17C9A0',
  navy: '#121A3A',
};

const cacheMat = new Map();
// material "brinquedo": plástico/argila fosco com leve brilho
export function mat(color, o = {}) {
  const semCache = o.nocache || o.map || o.emissiveMap;
  const k = semCache ? null : color + JSON.stringify(o);
  if (k && cacheMat.has(k)) return cacheMat.get(k);
  const m = new THREE.MeshPhysicalMaterial({
    color,
    roughness: o.rough ?? 0.58,
    metalness: o.metal ?? 0,
    clearcoat: o.coat ?? 0.18,
    clearcoatRoughness: 0.45,
    sheen: o.sheen ?? 0.25,
    sheenRoughness: 0.6,
    sheenColor: new THREE.Color('#ffffff'),
    emissive: o.emissive ?? '#000000',
    emissiveIntensity: o.emissiveIntensity ?? 1,
    map: o.map ?? null,
    emissiveMap: o.emissiveMap ?? null,
    transparent: o.transparent ?? false,
    opacity: o.opacity ?? 1,
    side: o.side ?? THREE.FrontSide,
  });
  if (k) cacheMat.set(k, m);
  return m;
}

export function rbox(w, h, d, r, color, o) {
  const g = new RoundedBoxGeometry(w, h, d, 5, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
  const m = new THREE.Mesh(g, typeof color === 'string' ? mat(color, o) : color);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function sphere(r, color, o, seg = 40) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.round(seg * 0.7)), typeof color === 'string' ? mat(color, o) : color);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function cyl(rt, rb, h, color, o, seg = 40) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), typeof color === 'string' ? mat(color, o) : color);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function capsule(r, len, color, o) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 12, 28), typeof color === 'string' ? mat(color, o) : color);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function at(obj, x = 0, y = 0, z = 0) {
  obj.position.set(x, y, z);
  return obj;
}

export function group(...kids) {
  const g = new THREE.Group();
  kids.forEach((k) => k && g.add(k));
  return g;
}

// textura de canvas 2D
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
export const prog = (t, a, b) => clamp((t - a) / (b - a));
// mola amortecida (pouco overshoot)
export function spring(t, k = 1) {
  if (t <= 0) return 0;
  const x = t * k;
  return 1 - Math.exp(-6.5 * x) * Math.cos(9 * x);
}
