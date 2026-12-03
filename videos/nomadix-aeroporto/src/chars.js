import * as THREE from 'three';
import { rbox, sphere, capsule, cyl, at, group, mat, lerp } from './lib.js';

// Boneco estilo "brinquedo": cabeça grande arredondada, olhos enormes, corpo em blocos.
export function makeChar(o) {
  const root = new THREE.Group();
  root.name = o.nome;
  const P = {};

  const hips = at(new THREE.Group(), 0, 0.64, 0);
  root.add(hips);

  // pernas
  for (const s of [-1, 1]) {
    const pivot = at(new THREE.Group(), 0.125 * s, 0, 0);
    const leg = at(rbox(0.22, 0.52, 0.25, 0.08, o.calca), 0, -0.26, 0);
    const shoe = at(rbox(0.25, 0.12, 0.34, 0.055, o.tenis), 0, -0.56, 0.04);
    const sola = at(rbox(0.26, 0.04, 0.35, 0.02, o.sola || '#E9E9EF'), 0, -0.615, 0.04);
    pivot.add(leg, shoe, sola);
    hips.add(pivot);
    P[s < 0 ? 'legL' : 'legR'] = pivot;
  }
  // quadril
  hips.add(at(rbox(0.5, 0.16, 0.3, 0.07, o.calca), 0, 0.02, 0));

  const torso = at(new THREE.Group(), 0, 0.06, 0);
  hips.add(torso);
  P.torso = torso;
  const body = at(rbox(0.58, 0.6, 0.36, 0.13, o.camisa), 0, 0.3, 0);
  torso.add(body);
  if (o.moletom) {
    // capuz atrás + bolso canguru + cordões
    torso.add(at(rbox(0.46, 0.2, 0.16, 0.07, o.camisa), 0, 0.56, -0.17));
    torso.add(at(rbox(0.34, 0.15, 0.04, 0.04, o.moletomDet || o.camisa), 0, 0.14, 0.18));
    for (const s of [-1, 1]) torso.add(at(capsule(0.012, 0.12, '#FFFFFF'), 0.06 * s, 0.48, 0.185));
  }
  if (o.estampa) {
    const e = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22), mat('#fff', { map: o.estampa, transparent: true, rough: 0.7, nocache: true }));
    e.position.set(0, 0.36, 0.183);
    torso.add(e);
  }
  if (o.mochila) {
    const m = at(rbox(0.46, 0.52, 0.22, 0.09, o.mochila), 0, 0.3, -0.27);
    const bolso = at(rbox(0.32, 0.2, 0.06, 0.05, o.mochilaDet || o.mochila), 0, 0.17, -0.39);
    torso.add(m, bolso);
    for (const s of [-1, 1]) {
      const al = at(rbox(0.07, 0.5, 0.04, 0.02, o.mochila), 0.17 * s, 0.32, 0.18);
      torso.add(al);
    }
  }

  // braços
  for (const s of [-1, 1]) {
    const sh = at(new THREE.Group(), 0.35 * s, 0.52, 0);
    const longo = !!o.mangaLonga;
    const arm = at(capsule(0.085, 0.36, longo ? o.camisa : o.pele), 0, -0.24, 0);
    sh.add(arm);
    if (!longo) sh.add(at(cyl(0.105, 0.1, 0.2, o.camisa), 0, -0.07, 0));
    else sh.add(at(cyl(0.095, 0.095, 0.06, o.punho || o.camisa), 0, -0.43, 0));
    const hand = at(new THREE.Group(), 0, -0.5, 0);
    hand.add(sphere(0.095, o.pele));
    sh.add(hand);
    torso.add(sh);
    P[s < 0 ? 'armL' : 'armR'] = sh;
    P[s < 0 ? 'handL' : 'handR'] = hand;
  }

  // cabeça
  const head = at(new THREE.Group(), 0, 0.62, 0);
  torso.add(head);
  P.head = head;
  head.add(at(cyl(0.11, 0.12, 0.1, o.pele), 0, 0.02, 0));
  const skull = at(rbox(0.68, 0.64, 0.58, 0.2, o.pele), 0, 0.36, 0);
  head.add(skull);
  // orelhas
  for (const s of [-1, 1]) head.add(at(sphere(0.07, o.pele), 0.34 * s, 0.33, 0));

  // olhos
  const eyes = [];
  for (const s of [-1, 1]) {
    const eg = at(new THREE.Group(), 0.145 * s, 0.4, 0.25);
    eg.scale.set(1, 1.12, 0.62);
    const white = sphere(0.13, '#FBFBFB', { rough: 0.25, coat: 0.6, sheen: 0 });
    eg.add(white);
    const pp = new THREE.Group();
    eg.add(pp);
    const pupil = at(sphere(0.066, '#121212', { rough: 0.2, coat: 1, sheen: 0 }), 0, 0, 0.098);
    pupil.scale.set(1, 1, 0.6);
    pp.add(pupil);
    const hl = at(sphere(0.019, '#FFFFFF', { emissive: '#FFFFFF', emissiveIntensity: 1.2, sheen: 0 }), 0.022, 0.028, 0.135);
    pp.add(hl);
    // pálpebra (meia esfera da cor da pele)
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.137, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), mat(o.pele));
    lid.castShadow = true;
    eg.add(lid);
    head.add(eg);
    eyes.push({ eg, pp, lid });
  }
  // sobrancelhas
  const brows = [];
  for (const s of [-1, 1]) {
    const b = at(rbox(0.15, 0.04, 0.05, 0.018, o.cabelo), 0.145 * s, 0.58, 0.27);
    head.add(b);
    brows.push(b);
  }
  // nariz
  const nariz = at(sphere(0.045, o.pele), 0, 0.29, 0.3);
  nariz.scale.set(1, 0.85, 0.8);
  head.add(nariz);

  // boca: aberta (elipse escura) e sorriso fechado (arco)
  const mouth = at(new THREE.Group(), 0, 0.18, 0.282);
  head.add(mouth);
  const open = sphere(0.075, '#4A1418', { rough: 0.6, coat: 0.3, sheen: 0 });
  open.scale.set(1.2, 0.6, 0.35);
  const lingua = at(sphere(0.045, '#E2667A', { sheen: 0 }), 0, -0.03, 0.012);
  lingua.scale.set(1.3, 0.6, 0.4);
  const openG = group(open, lingua);
  mouth.add(openG);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.014, 12, 40, Math.PI), mat('#4A1418', { sheen: 0 }));
  smile.rotation.z = Math.PI;
  smile.position.y = 0.035;
  mouth.add(smile);

  // cabelo / boné
  if (o.bone) {
    const copa = new THREE.Mesh(new THREE.SphereGeometry(0.37, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), mat(o.bone));
    copa.castShadow = true;
    copa.scale.set(1, 0.6, 0.95);
    copa.position.set(0, 0.6, -0.01);
    head.add(copa);
    head.add(at(rbox(0.72, 0.07, 0.6, 0.03, o.bone), 0, 0.6, -0.01));
    const aba = at(rbox(0.5, 0.035, 0.3, 0.015, o.aba || o.bone), 0, 0.615, 0.38);
    aba.rotation.x = 0.12;
    head.add(aba);
    head.add(at(sphere(0.035, o.aba || o.bone), 0, 0.82, 0));
    if (o.boneLogo) {
      const l = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.13), mat('#fff', { map: o.boneLogo, transparent: true, nocache: true, sheen: 0 }));
      l.position.set(0, 0.72, 0.31);
      l.rotation.x = -0.45;
      head.add(l);
    }
    // costeletas
    for (const s of [-1, 1]) head.add(at(rbox(0.06, 0.16, 0.2, 0.03, o.cabelo), 0.335 * s, 0.5, -0.02));
    head.add(at(rbox(0.66, 0.2, 0.12, 0.06, o.cabelo), 0, 0.5, -0.25));
  } else {
    head.add(at(rbox(0.72, 0.2, 0.62, 0.1, o.cabelo), 0, 0.66, -0.01));
    head.add(at(rbox(0.72, 0.42, 0.2, 0.09, o.cabelo), 0, 0.48, -0.22));
    for (const s of [-1, 1]) head.add(at(rbox(0.07, 0.24, 0.3, 0.03, o.cabelo), 0.345 * s, 0.52, -0.06));
    // franja
    const fr = at(rbox(0.62, 0.11, 0.14, 0.05, o.cabelo), 0.03, 0.62, 0.25);
    fr.rotation.z = -0.08;
    head.add(fr);
    const topete = at(rbox(0.3, 0.12, 0.3, 0.06, o.cabelo), -0.12, 0.76, 0.1);
    topete.rotation.z = 0.25;
    head.add(topete);
  }
  if (o.barba) {
    const b = at(rbox(0.5, 0.14, 0.1, 0.05, o.cabelo), 0, 0.09, 0.25);
    head.add(b);
  }

  // estado padrão
  const st = {
    walk: 0, walkAmp: 0, bob: 0,
    armL: [0, 0, -0.1], armR: [0, 0, 0.1],
    headRot: [0, 0, 0], torsoRot: [0, 0, 0],
    look: [0, 0], lid: 0.12, sentado: false, brow: 0, browTilt: 0, mouthOpen: 0, smile: 1,
  };

  function pose(p = {}) {
    const s = Object.assign({}, st, p);
    const w = s.walk, A = s.walkAmp;
    P.legL.rotation.x = Math.sin(w) * 0.55 * A - (s.sentado ? 1.5 : 0);
    P.legR.rotation.x = -Math.sin(w) * 0.55 * A - (s.sentado ? 1.5 : 0);
    hips.position.y = 0.64 + Math.abs(Math.cos(w)) * 0.035 * A + s.bob;
    P.armL.rotation.set(s.armL[0] - Math.sin(w) * 0.45 * A, s.armL[1], s.armL[2]);
    P.armR.rotation.set(s.armR[0] + Math.sin(w) * 0.45 * A, s.armR[1], s.armR[2]);
    P.torso.rotation.set(s.torsoRot[0], s.torsoRot[1] + Math.sin(w) * 0.06 * A, s.torsoRot[2]);
    P.head.rotation.set(s.headRot[0], s.headRot[1], s.headRot[2]);
    for (const e of eyes) {
      e.pp.rotation.set(-s.look[1] * 0.45, s.look[0] * 0.5, 0);
      // lid: 0 = aberto, 1 = fechado
      e.lid.rotation.x = -Math.PI / 2 + Math.PI * s.lid;
      e.lid.visible = s.lid > 0.02;
    }
    brows.forEach((b, i) => {
      const sg = i === 0 ? -1 : 1;
      b.position.y = 0.58 + s.brow * 0.06;
      b.rotation.z = s.browTilt * 0.35 * sg;
    });
    const op = s.mouthOpen;
    openG.visible = op > 0.04;
    smile.visible = op <= 0.04;
    openG.scale.set(lerp(0.75, 1.05, op), lerp(0.4, 1.35, op), 1);
    openG.position.y = -0.01 - op * 0.02;
    smile.scale.set(1, lerp(0.35, 1, s.smile), 1);
  }
  pose();
  return { root, P, pose };
}

// pose do braço segurando celular na frente do peito/rosto (lado: 'R' ou 'L')
export const ARM = {
  rest: (s) => [0, 0, 0.1 * s],
  celular: (s) => [-1.25, 0.35 * s, 0.22 * s],
  celularAlto: (s) => [-1.55, 0.45 * s, 0.32 * s],
  acenar: (s, t = 0) => [0.0, 0, (2.55 + Math.sin(t * 9) * 0.25) * s],
  apontar: (s) => [-1.45, -0.15 * s, 0.05 * s],
  explicar: (s, t = 0) => [-0.95 + Math.sin(t * 4) * 0.08, 0.5 * s, 0.35 * s],
  puxarMala: (s) => [-0.15, 0, 0.32 * s],
  cabeca: (s) => [-2.4, 0.55 * s, -0.35 * s],
  mao_queixo: (s) => [-1.9, 0.7 * s, 0.1 * s],
  comemorar: (s) => [0, 0, 2.75 * s],
  aberto: (s) => [-0.6, 0.0, 0.85 * s],
};
