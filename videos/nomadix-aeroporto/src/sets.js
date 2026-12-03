import * as THREE from 'three';
import { rbox, sphere, cyl, at, mat, canvasTex, roundRect, COR, mulberry32 } from './lib.js';
import { makePlane, makePlanta, makeNuvem, makeCar, makeQuiosque } from './props.js';

function luzes(scene, o = {}) {
  const hemi = new THREE.HemisphereLight(o.ceu || '#EAF2FF', o.chao || '#E9DCCB', o.hemi ?? 1.1);
  scene.add(hemi);
  const sol = new THREE.DirectionalLight(o.sol || '#FFF4E6', o.solI ?? 2.6);
  sol.position.set(...(o.solPos || [5, 9, 7]));
  sol.castShadow = true;
  sol.shadow.mapSize.set(2048, 2048);
  const b = o.sombraBox || 8;
  Object.assign(sol.shadow.camera, { left: -b, right: b, top: b, bottom: -b, near: 0.5, far: 40 });
  sol.shadow.bias = -0.0004;
  sol.shadow.normalBias = 0.02;
  sol.shadow.radius = 6;
  scene.add(sol);
  scene.add(sol.target);
  const fill = new THREE.DirectionalLight(o.fill || '#DDE7FF', o.fillI ?? 0.7);
  fill.position.set(-6, 4, 5);
  scene.add(fill);
  return { hemi, sol, fill };
}

function ceuTex(top = '#5FA6FF', bot = '#DDF0FF') {
  return canvasTex(16, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, top);
    g.addColorStop(1, bot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
}

function placa(txt1, txt2, w = 1024, h = 256, o = {}) {
  return canvasTex(w, h, (ctx) => {
    ctx.fillStyle = o.fundo || '#14204A';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = o.cor || '#FFD43B';
    ctx.textBaseline = 'middle';
    // ícone de avião pousando (seta)
    if (o.icone !== false) {
      ctx.save();
      ctx.translate(120, h / 2);
      ctx.fillStyle = o.cor || '#FFD43B';
      roundRect(ctx, -70, -70, 140, 140, 24);
      ctx.fill();
      ctx.fillStyle = o.fundo || '#14204A';
      ctx.rotate(0.6);
      ctx.beginPath();
      ctx.moveTo(-50, -8); ctx.lineTo(30, -8); ctx.lineTo(30, -28); ctx.lineTo(60, 0); ctx.lineTo(30, 28); ctx.lineTo(30, 8); ctx.lineTo(-50, 8);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = o.cor || '#FFD43B';
    ctx.font = `800 ${o.f1 || 92}px Poppins`;
    ctx.fillText(txt1, o.icone === false ? 50 : 230, txt2 ? h * 0.36 : h / 2);
    if (txt2) {
      ctx.font = `600 ${o.f2 || 62}px Poppins`;
      ctx.fillStyle = o.cor2 || '#FFFFFF';
      ctx.fillText(txt2, o.icone === false ? 50 : 230, h * 0.72);
    }
  });
}

// ================= AEROPORTO (interior) =================
export function setAeroporto() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#F3EFE8');
  const L = luzes(scene, { solPos: [4, 10, 8], sombraBox: 9, solI: 3.0, hemi: 0.85 });

  // piso em placas
  const piso = canvasTex(1024, 1024, (ctx, w) => {
    const n = 8, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      ctx.fillStyle = (i + j) % 2 ? '#E7E3DC' : '#F4F1EB';
      ctx.fillRect(i * s, j * s, s, s);
    }
    ctx.strokeStyle = 'rgba(120,110,95,.18)';
    ctx.lineWidth = 3;
    for (let i = 0; i <= n; i++) {
      ctx.beginPath(); ctx.moveTo(i * s, 0); ctx.lineTo(i * s, w); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, i * s); ctx.lineTo(w, i * s); ctx.stroke();
    }
  });
  piso.wrapS = piso.wrapT = THREE.RepeatWrapping;
  piso.repeat.set(5, 5);
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshPhysicalMaterial({ map: piso, roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.25 }));
  chao.rotation.x = -Math.PI / 2;
  chao.receiveShadow = true;
  scene.add(chao);

  // parede do fundo com janelões
  const Z = -5;
  const parede = mat('#F6F1E7', { rough: 0.85, coat: 0 });
  scene.add(at(rbox(30, 1.0, 0.4, 0.05, parede), 0, 0.5, Z));            // mureta
  scene.add(at(rbox(30, 1.6, 0.4, 0.05, parede), 0, 6.6, Z));            // viga de cima
  // céu lá fora
  const ceu = new THREE.Mesh(new THREE.PlaneGeometry(40, 12), new THREE.MeshBasicMaterial({ map: ceuTex('#6FB0FF', '#E3F3FF'), toneMapped: false }));
  ceu.position.set(0, 4, Z - 9);
  scene.add(ceu);
  // pista lá fora
  const fora = new THREE.Mesh(new THREE.PlaneGeometry(40, 10), mat('#B9C0C9', { rough: 0.9, coat: 0 }));
  fora.rotation.x = -Math.PI / 2;
  fora.position.set(0, 0.0, Z - 5);
  scene.add(fora);
  const grama = new THREE.Mesh(new THREE.PlaneGeometry(40, 6), mat('#8CCB7A', { rough: 0.9, coat: 0 }));
  grama.rotation.x = -Math.PI / 2;
  grama.position.set(0, 0.01, Z - 9.5);
  scene.add(grama);
  // avião estacionado lá fora
  const av = makePlane();
  av.scale.setScalar(0.62);
  av.position.set(2.5, 1.0, Z - 5.5);
  av.rotation.y = 0.18;
  scene.add(av);
  [[-6, 5.6, -16, 1.1], [5, 6.4, -17, 1.4], [11, 5.2, -15, 0.9]].forEach(([x, y, z, s]) => {
    const n = makeNuvem(s);
    n.position.set(x, y, z);
    scene.add(n);
  });
  // vidro + montantes
  const vidro = new THREE.Mesh(new THREE.PlaneGeometry(30, 4.8), new THREE.MeshPhysicalMaterial({ color: '#CFE6FF', transparent: true, opacity: 0.16, roughness: 0.05, metalness: 0, clearcoat: 1 }));
  vidro.position.set(0, 3.4, Z);
  scene.add(vidro);
  for (let x = -15; x <= 15; x += 2.6) scene.add(at(rbox(0.16, 4.9, 0.22, 0.04, '#3A4256', { metal: 0.4, rough: 0.35 }), x, 3.4, Z));
  scene.add(at(rbox(30, 0.14, 0.24, 0.04, '#3A4256', { metal: 0.4, rough: 0.35 }), 0, 1.03, Z));
  scene.add(at(rbox(30, 0.14, 0.24, 0.04, '#3A4256', { metal: 0.4, rough: 0.35 }), 0, 5.8, Z));

  // placa CHEGADAS / ARRIVALS pendurada
  const pl = new THREE.Group();
  const tex = placa('CHEGADAS', 'ARRIVALS');
  const caixa = rbox(3.4, 0.86, 0.22, 0.06, '#14204A');
  pl.add(caixa);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(3.25, 0.8), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  face.position.z = 0.115;
  pl.add(face);
  for (const s of [-1, 1]) pl.add(at(cyl(0.02, 0.02, 2, '#6A7080'), 1.3 * s, 1.4, 0));
  pl.position.set(-0.6, 4.35, -2.2);
  // placa removida a pedido do cliente

  // painel de voos (direita)
  const painelTex = canvasTex(800, 520, (ctx, w, h) => {
    ctx.fillStyle = '#101A3A';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FFD43B';
    ctx.font = '800 44px Poppins';
    ctx.fillText('DESEMBARQUE', 30, 64);
    const linhas = [['14:05', 'LISBOA', 'POUSOU'], ['14:20', 'MIAMI', 'POUSOU'], ['14:35', 'SANTIAGO', 'NO HORÁRIO'], ['14:50', 'PARIS', 'NO HORÁRIO'], ['15:10', 'ORLANDO', 'ATRASADO']];
    linhas.forEach((l, i) => {
      const y = 140 + i * 76;
      ctx.fillStyle = 'rgba(255,255,255,.06)';
      ctx.fillRect(20, y - 44, w - 40, 64);
      ctx.font = '700 36px Inter';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(l[0], 36, y);
      ctx.fillText(l[1], 190, y);
      ctx.fillStyle = l[2] === 'POUSOU' ? '#3DDC97' : l[2] === 'ATRASADO' ? '#FF7A7A' : '#FFD43B';
      ctx.fillText(l[2], 520, y);
    });
  });
  const painel = new THREE.Group();
  painel.add(rbox(2.3, 1.55, 0.16, 0.05, '#0B1230'));
  const pf = new THREE.Mesh(new THREE.PlaneGeometry(2.18, 1.42), new THREE.MeshBasicMaterial({ map: painelTex, toneMapped: false }));
  pf.position.z = 0.085;
  painel.add(pf);
  painel.add(at(cyl(0.05, 0.05, 2.3, '#6A7080'), 0, -1.9, -0.02));
  painel.position.set(4.6, 2.9, -3.6);
  painel.rotation.y = -0.25;
  scene.add(painel);

  // fileira de cadeiras (esquerda)
  const cad = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const c = new THREE.Group();
    c.add(at(rbox(0.62, 0.1, 0.58, 0.05, COR.azul, { coat: 0.6 }), 0, 0.5, 0));
    const enc = at(rbox(0.62, 0.62, 0.1, 0.05, COR.azul, { coat: 0.6 }), 0, 0.82, -0.27);
    enc.rotation.x = -0.12;
    c.add(enc);
    c.position.x = i * 0.7;
    cad.add(c);
  }
  cad.add(at(rbox(2.9, 0.06, 0.2, 0.03, '#9AA3B5', { metal: 0.5 }), 1.05, 0.42, -0.1));
  for (const x of [0.1, 2.0]) cad.add(at(cyl(0.04, 0.05, 0.42, '#9AA3B5', { metal: 0.5 }), x, 0.21, -0.1));
  cad.position.set(-6.2, 0, -3.3);
  cad.rotation.y = 0.15;
  scene.add(cad);

  // plantas
  [[-3.8, -3.9], [6.6, -2.5], [-7.4, -1.2]].forEach(([x, z]) => {
    const p = makePlanta();
    p.position.set(x, 0, z);
    p.scale.setScalar(1.25);
    scene.add(p);
  });
  // portão de desembarque (porta de vidro com moldura) atrás dos personagens à esquerda
  const portal = new THREE.Group();
  portal.add(at(rbox(0.25, 3.2, 0.3, 0.05, '#DADFE8'), -1.4, 1.6, 0));
  portal.add(at(rbox(0.25, 3.2, 0.3, 0.05, '#DADFE8'), 1.4, 1.6, 0));
  portal.add(at(rbox(3.05, 0.4, 0.3, 0.05, '#DADFE8'), 0, 3.2, 0));
  const pv = new THREE.Mesh(new THREE.PlaneGeometry(2.55, 3.0), new THREE.MeshPhysicalMaterial({ color: '#BFDFFF', transparent: true, opacity: 0.25, roughness: 0.05 }));
  pv.position.set(0, 1.5, 0);
  portal.add(pv);
  const tPortao = canvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = COR.verde;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.font = '800 62px Poppins';
    ctx.textBaseline = 'middle';
    ctx.fillText('PORTÃO 7', 110, h / 2 + 4);
  });
  const tp = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.35), new THREE.MeshBasicMaterial({ map: tPortao, toneMapped: false }));
  tp.position.set(0, 3.2, 0.16);
  portal.add(tp);
  portal.position.set(-3.6, 0, -4.4);
  scene.add(portal);

  const quiosque = makeQuiosque();
  quiosque.position.set(9.5, 0, -3.3);
  scene.add(quiosque);
  return { scene, L, placa: pl };
}

// ================= PISTA (exterior com avião pousando) =================
export function setPista() {
  const scene = new THREE.Scene();
  scene.background = ceuTex('#4E9BFF', '#D9EEFF');
  const L = luzes(scene, { solPos: [8, 14, 10], sombraBox: 14, solI: 2.8, hemi: 1.2, chao: '#BFD8A8' });
  const grama = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat('#7CBE68', { rough: 0.95, coat: 0, sheen: 0 }));
  grama.rotation.x = -Math.PI / 2;
  grama.receiveShadow = true;
  scene.add(grama);
  const pistaTex = canvasTex(256, 2048, (ctx, w, h) => {
    ctx.fillStyle = '#5E6573';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#FFFFFF';
    for (let y = 0; y < h; y += 160) ctx.fillRect(w / 2 - 6, y, 12, 90);
    ctx.fillRect(10, 0, 8, h);
    ctx.fillRect(w - 18, 0, 8, h);
  });
  pistaTex.wrapT = THREE.RepeatWrapping;
  pistaTex.repeat.set(1, 4);
  const pista = new THREE.Mesh(new THREE.PlaneGeometry(10, 300), new THREE.MeshPhysicalMaterial({ map: pistaTex, roughness: 0.85 }));
  pista.rotation.x = -Math.PI / 2;
  pista.rotation.z = Math.PI / 2;
  pista.position.y = 0.01;
  pista.receiveShadow = true;
  scene.add(pista);
  // terminal ao fundo
  const term = new THREE.Group();
  term.add(at(rbox(26, 4, 5, 0.3, '#F4F1EA'), 0, 2, 0));
  const vid = at(rbox(25.6, 2.2, 5.05, 0.2, '#7FB4F0', { rough: 0.1, coat: 1 }), 0, 2.2, 0);
  term.add(vid);
  term.add(at(rbox(27, 0.4, 5.6, 0.15, '#E2DDD3'), 0, 4.1, 0));
  const torre = new THREE.Group();
  torre.add(at(cyl(0.7, 0.9, 9, '#ECE8E0'), 0, 4.5, 0));
  torre.add(at(cyl(1.9, 1.5, 1.6, '#7FB4F0', { rough: 0.1, coat: 1 }), 0, 9.6, 0));
  torre.add(at(cyl(2.1, 2.1, 0.3, '#ECE8E0'), 0, 10.5, 0));
  torre.position.set(16, 0, 0);
  term.add(torre);
  term.position.set(0, 0, -22);
  scene.add(term);
  const rnd = mulberry32(3);
  for (let i = 0; i < 14; i++) {
    const n = makeNuvem(1.4 + rnd() * 1.6);
    n.position.set(-40 + i * 7 + rnd() * 4, 12 + rnd() * 10, -45 - rnd() * 20);
    scene.add(n);
  }
  // árvores redondas
  for (let i = 0; i < 16; i++) {
    const a = new THREE.Group();
    a.add(at(cyl(0.18, 0.22, 1.2, '#8A5A36'), 0, 0.6, 0));
    a.add(at(sphere(1.1, ['#3EA35F', '#4BB86C', '#2F8F52'][i % 3], { rough: 0.8 }), 0, 1.8, 0));
    a.position.set(-36 + i * 5 + rnd() * 2, 0, -14 - rnd() * 4);
    scene.add(a);
  }
  const aviao = makePlane();
  scene.add(aviao);
  return { scene, L, aviao };
}

// ================= CALÇADA (área de embarque de carros) =================
export function setCalcada() {
  const scene = new THREE.Scene();
  scene.background = ceuTex('#5DA5FF', '#E2F2FF');
  const L = luzes(scene, { solPos: [6, 11, 9], sombraBox: 10, solI: 2.7, hemi: 1.2 });
  const rua = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), mat('#5B616D', { rough: 0.9, coat: 0, sheen: 0 }));
  rua.rotation.x = -Math.PI / 2;
  rua.receiveShadow = true;
  scene.add(rua);
  for (let x = -24; x < 24; x += 3) scene.add(at(rbox(1.6, 0.02, 0.16, 0.01, '#F2F2F2'), x, 0.01, 4.2));
  // calçada
  scene.add(at(rbox(60, 0.25, 6, 0.05, '#DCD6CC', { rough: 0.85 }), 0, 0.125, -2.5));
  scene.add(at(rbox(60, 0.27, 0.3, 0.05, '#BEB6A8', { rough: 0.85 }), 0, 0.135, 0.55));
  // fachada do terminal
  const Z = -5.4;
  scene.add(at(rbox(60, 6, 0.6, 0.1, '#F5F1E9', { rough: 0.85, coat: 0 }), 0, 3, Z - 0.3));
  for (let x = -20; x <= 20; x += 4.2) {
    scene.add(at(rbox(3.6, 3.4, 0.1, 0.1, '#8EC2F5', { rough: 0.08, coat: 1 }), x, 2.0, Z + 0.02));
  }
  // marquise
  scene.add(at(rbox(60, 0.3, 3.2, 0.1, '#E6E0D5'), 0, 4.5, -3.8));
  for (let x = -18; x <= 18; x += 6) scene.add(at(cyl(0.12, 0.12, 4.4, '#9AA3B5', { metal: 0.4 }), x, 2.35, -2.4));
  // placa embarque de carros
  const tex = placa('EMBARQUE', 'APPS DE CORRIDA · RIDE APPS', 1280, 256, { icone: false, f1: 96, f2: 48, fundo: '#14204A' });
  const pl = new THREE.Group();
  pl.add(rbox(3.6, 0.75, 0.16, 0.05, '#14204A'));
  const f = new THREE.Mesh(new THREE.PlaneGeometry(3.5, 0.7), new THREE.MeshBasicMaterial({ map: tex, toneMapped: false }));
  f.position.z = 0.085;
  pl.add(f);
  pl.position.set(-0.6, 3.75, -2.25);
  scene.add(pl);
  [[-5.5, -3.8], [5.2, -3.8]].forEach(([x, z]) => {
    const p = makePlanta();
    p.position.set(x, 0.25, z);
    p.scale.setScalar(1.3);
    scene.add(p);
  });
  const carro = makeCar('#FFFFFF');
  scene.add(carro);
  return { scene, L, carro };
}

// ================= CASA (balão de pensamento) =================
export function setCasa() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#FBE9D4');
  const L = luzes(scene, { solPos: [3, 7, 6], sombraBox: 5, solI: 2.2, hemi: 1.3, sol: '#FFE8CC' });
  const chao = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), mat('#D9A877', { rough: 0.7, coat: 0.2 }));
  chao.rotation.x = -Math.PI / 2;
  chao.receiveShadow = true;
  scene.add(chao);
  scene.add(at(rbox(20, 8, 0.3, 0.05, '#FFE4C2', { rough: 0.9, coat: 0 }), 0, 4, -2.2));
  // sofá
  const sofa = new THREE.Group();
  sofa.add(at(rbox(2.6, 0.45, 1.0, 0.15, '#3B6FE0'), 0, 0.35, 0));
  sofa.add(at(rbox(2.6, 0.8, 0.3, 0.14, '#3B6FE0'), 0, 0.8, -0.38));
  for (const s of [-1, 1]) sofa.add(at(rbox(0.3, 0.6, 1.0, 0.13, '#3B6FE0'), 1.3 * s, 0.6, 0));
  sofa.position.set(0, 0, -1.2);
  scene.add(sofa);
  // quadro com mapa-múndi estilizado
  const q = canvasTex(512, 320, (ctx, w, h) => {
    ctx.fillStyle = '#E8F3FF';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#7CC59A';
    [[90, 110, 70, 50], [150, 210, 40, 60], [270, 100, 60, 40], [290, 180, 45, 70], [400, 120, 70, 45], [430, 240, 35, 25]].forEach(([x, y, rx, ry]) => {
      ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0.3, 0, Math.PI * 2); ctx.fill();
    });
  });
  const quadro = new THREE.Group();
  quadro.add(rbox(1.5, 1.0, 0.08, 0.03, '#FFFFFF'));
  const qf = new THREE.Mesh(new THREE.PlaneGeometry(1.36, 0.86), new THREE.MeshBasicMaterial({ map: q }));
  qf.position.z = 0.045;
  quadro.add(qf);
  quadro.position.set(0.2, 2.35, -2.0);
  scene.add(quadro);
  const p = makePlanta();
  p.position.set(-1.9, 0, -1.3);
  scene.add(p);
  // mala aberta ao lado (preparando viagem)
  return { scene, L };
}

// ================= FINAL (fundo azul da marca) =================
export function setFinal() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#0A3FD6');
  const L = luzes(scene, { solPos: [3, 9, 8], sombraBox: 6, solI: 2.4, hemi: 1.0, ceu: '#DCE6FF', chao: '#3D63E0' });
  const chao = new THREE.Mesh(new THREE.CircleGeometry(30, 64), mat('#1550E8', { rough: 0.5, coat: 0.3, sheen: 0 }));
  chao.rotation.x = -Math.PI / 2;
  chao.receiveShadow = true;
  scene.add(chao);
  // pedestal redondo
  const ped = at(cyl(2.3, 2.4, 0.3, '#FFFFFF', { coat: 0.6, rough: 0.35 }), 0, 0.15, 0);
  scene.add(ped);
  return { scene, L };
}


// ================= DENTRO DO CARRO (banco de trás, cidade passando) =================
export function setInterior() {
  const scene = new THREE.Scene();
  scene.background = ceuTex('#5DA5FF', '#FFE9CF');
  const L = luzes(scene, { solPos: [2, 6, 6], sombraBox: 4, solI: 2.2, hemi: 1.0, sol: '#FFEBD2' });
  const banco = new THREE.Group();
  banco.add(at(rbox(2.6, 0.32, 0.9, 0.14, '#2C3140', { rough: 0.8 }), 0, 0.45, 0));
  banco.add(at(rbox(2.6, 1.1, 0.3, 0.14, '#2C3140', { rough: 0.8 }), 0, 1.05, -0.45));
  for (const x of [-0.6, 0.6]) banco.add(at(rbox(0.42, 0.28, 0.2, 0.08, '#363C4E'), x, 1.72, -0.48));
  scene.add(banco);
  // bancos da frente (primeiro plano, escondem as pernas)
  for (const x of [-1.1, 1.1]) {
    scene.add(at(rbox(1.0, 1.1, 0.32, 0.16, '#3A4052', { rough: 0.8 }), x, 0.6, 2.0));
    scene.add(at(rbox(0.48, 0.3, 0.22, 0.1, '#3A4052', { rough: 0.8 }), x, 1.38, 2.0));
    scene.add(at(cyl(0.025, 0.025, 0.2, '#9AA3B5', { metal: 0.6 }), x - 0.12, 1.2, 2.0));
    scene.add(at(cyl(0.025, 0.025, 0.2, '#9AA3B5', { metal: 0.6 }), x + 0.12, 1.2, 2.0));
  }
  const piso = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), mat('#1F2330', { rough: 0.9, coat: 0 }));
  piso.rotation.x = -Math.PI / 2;
  piso.position.y = 0.05;
  scene.add(piso);
  // moldura do vidro traseiro
  const cor = '#1C2030';
  scene.add(at(rbox(3.4, 0.25, 0.2, 0.06, cor), 0, 2.55, -0.9));
  scene.add(at(rbox(0.3, 1.4, 0.2, 0.06, cor), -1.6, 1.9, -0.9));
  scene.add(at(rbox(0.3, 1.4, 0.2, 0.06, cor), 1.6, 1.9, -0.9));
  scene.add(at(rbox(3.4, 0.2, 0.25, 0.06, cor), 0, 1.6, -0.75));
  scene.add(at(rbox(4, 0.3, 4, 0.06, '#232736'), 0, 2.78, 0.4));
  // cidade lá fora
  const cidade = new THREE.Group();
  const rnd = mulberry32(11);
  const cores = ['#F2C9A0', '#E8E2D6', '#BFD4EE', '#F7D37A', '#E9A88E', '#CFE6D2'];
  for (let i = 0; i < 40; i++) {
    const w = 1.5 + rnd() * 2.5, h = 3 + rnd() * 9;
    const p = new THREE.Group();
    p.add(at(rbox(w, h, 2.5, 0.15, cores[i % cores.length], { rough: 0.85 }), 0, h / 2, 0));
    for (let j = 1; j < h - 0.8; j += 1.3) for (let k = -w / 2 + 0.5; k < w / 2 - 0.3; k += 0.8) p.add(at(rbox(0.4, 0.6, 0.05, 0.05, '#5C86C9', { rough: 0.2, coat: 1 }), k, j, 1.27));
    p.position.set(-40 + i * 3.4, -1.5, -14 - rnd() * 6);
    cidade.add(p);
  }
  for (let i = 0; i < 20; i++) {
    const a = new THREE.Group();
    a.add(at(cyl(0.15, 0.18, 1.6, '#8A5A36'), 0, 0.8, 0));
    a.add(at(sphere(0.9, '#46A866', { rough: 0.8 }), 0, 2.1, 0));
    a.position.set(-40 + i * 6.5, -1.5, -8);
    cidade.add(a);
  }
  scene.add(cidade);
  return { scene, L, cidade };
}
