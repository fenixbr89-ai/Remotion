import * as THREE from 'three';
import { rbox, sphere, cyl, capsule, at, group, mat, canvasTex, roundRect, COR } from './lib.js';

// ---------- telas do celular (canvas 2D) ----------
function statusBar(ctx, w, sinal) {
  ctx.fillStyle = '#111';
  ctx.font = '600 30px Inter';
  ctx.textBaseline = 'middle';
  ctx.fillText('9:41', 40, 46);
  // barras de sinal
  for (let i = 0; i < 4; i++) {
    ctx.fillStyle = i < sinal ? '#111' : 'rgba(0,0,0,.18)';
    roundRect(ctx, w - 150 + i * 14, 56 - (i + 1) * 7, 10, (i + 1) * 7, 2);
    ctx.fill();
  }
  ctx.fillStyle = '#111';
  roundRect(ctx, w - 82, 34, 46, 24, 6);
  ctx.fill();
  ctx.fillStyle = '#111';
  roundRect(ctx, w - 34, 41, 4, 10, 2);
  ctx.fill();
  // ilha
  ctx.fillStyle = '#000';
  roundRect(ctx, w / 2 - 70, 22, 140, 44, 22);
  ctx.fill();
}

export function telaRoaming(logo) {
  return canvasTex(540, 1100, (ctx, w, h) => {
    ctx.fillStyle = '#F2F3F7';
    ctx.fillRect(0, 0, w, h);
    statusBar(ctx, w, 0);
    ctx.fillStyle = '#E5484D';
    ctx.font = '700 26px Inter';
    ctx.fillText('Sem serviço', w - 300, 46);
    // ícone alerta
    ctx.fillStyle = '#FFE9E9';
    ctx.beginPath();
    ctx.arc(w / 2, 330, 110, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#E5484D';
    ctx.beginPath();
    ctx.moveTo(w / 2, 255);
    ctx.lineTo(w / 2 + 78, 390);
    ctx.lineTo(w / 2 - 78, 390);
    ctx.closePath();
    ctx.lineJoin = 'round';
    ctx.lineWidth = 18;
    ctx.strokeStyle = '#E5484D';
    ctx.stroke();
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '800 80px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('!', w / 2, 352);
    ctx.fillStyle = '#111';
    ctx.font = '800 46px Inter';
    ctx.fillText('Roaming', w / 2, 530);
    ctx.fillText('internacional', w / 2, 584);
    ctx.fillStyle = '#6B7080';
    ctx.font = '500 28px Inter';
    ctx.fillText('Tarifas extras podem ser', w / 2, 660);
    ctx.fillText('cobradas na sua fatura.', w / 2, 698);
    ctx.fillStyle = '#E5484D';
    roundRect(ctx, 70, 800, w - 140, 96, 48);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '700 32px Inter';
    ctx.fillText('Ativar roaming', w / 2, 850);
    ctx.fillStyle = '#6B7080';
    ctx.font = '600 28px Inter';
    ctx.fillText('Agora não', w / 2, 950);
  });
}

function qr(ctx, x, y, s, seed = 7) {
  const n = 25, c = s / n;
  let a = seed;
  const rnd = () => ((a = (a * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  ctx.fillStyle = '#fff';
  ctx.fillRect(x, y, s, s);
  ctx.fillStyle = '#0B1230';
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (rnd() > 0.52) ctx.fillRect(x + i * c, y + j * c, c + 0.5, c + 0.5);
  for (const [i, j] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + i * c - c, y + j * c - c, 9 * c, 9 * c);
    ctx.fillStyle = '#0B1230';
    ctx.fillRect(x + i * c, y + j * c, 7 * c, 7 * c);
    ctx.fillStyle = '#fff';
    ctx.fillRect(x + (i + 1) * c, y + (j + 1) * c, 5 * c, 5 * c);
    ctx.fillStyle = '#0B1230';
    ctx.fillRect(x + (i + 2) * c, y + (j + 2) * c, 3 * c, 3 * c);
  }
}

export function telaQR(logo) {
  return canvasTex(540, 1100, (ctx, w, h) => {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, w, h);
    statusBar(ctx, w, 4);
    ctx.textAlign = 'center';
    if (logo) ctx.drawImage(logo, w / 2 - 50, 140, 100, 89);
    ctx.fillStyle = '#0B1230';
    ctx.font = '800 40px Inter';
    ctx.fillText('eSIM Nomadix', w / 2, 290);
    qr(ctx, 110, 340, 320);
    ctx.fillStyle = '#E8ECF7';
    roundRect(ctx, 90, 730, w - 180, 16, 8);
    ctx.fill();
    const g = ctx.createLinearGradient(90, 0, w - 90, 0);
    g.addColorStop(0, COR.verde);
    g.addColorStop(1, COR.azul);
    ctx.fillStyle = g;
    roundRect(ctx, 90, 730, (w - 180) * 0.72, 16, 8);
    ctx.fill();
    ctx.fillStyle = '#6B7080';
    ctx.font = '600 26px Inter';
    ctx.fillText('instalando... 72%', w / 2, 800);
  });
}

export function telaConectado(logo) {
  return canvasTex(540, 1100, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#FFFFFF');
    g.addColorStop(1, '#EEF3FF');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    statusBar(ctx, w, 4);
    ctx.fillStyle = '#111';
    ctx.font = '700 26px Inter';
    ctx.fillText('5G', w - 205, 46);
    ctx.textAlign = 'center';
    // círculo verde com check
    ctx.fillStyle = 'rgba(0,215,117,.15)';
    ctx.beginPath();
    ctx.arc(w / 2, 330, 120, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = COR.verde;
    ctx.beginPath();
    ctx.arc(w / 2, 330, 84, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(w / 2 - 38, 332);
    ctx.lineTo(w / 2 - 8, 362);
    ctx.lineTo(w / 2 + 42, 300);
    ctx.stroke();
    ctx.fillStyle = '#0B1230';
    ctx.font = '800 50px Inter';
    ctx.fillText('Conectado!', w / 2, 535);
    ctx.fillStyle = '#6B7080';
    ctx.font = '500 28px Inter';
    ctx.fillText('eSIM Nomadix ativo', w / 2, 592);
    // card do plano
    ctx.fillStyle = '#fff';
    ctx.shadowColor = 'rgba(20,40,120,.15)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 10;
    roundRect(ctx, 50, 660, w - 100, 150, 28);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    if (logo) ctx.drawImage(logo, 80, 695, 80, 71);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0B1230';
    ctx.font = '700 30px Inter';
    ctx.fillText('Internet liberada', 180, 722);
    ctx.fillStyle = COR.verde;
    ctx.font = '700 24px Inter';
    ctx.fillText('● sem roaming', 180, 764);
  });
}

export function telaApp(logo) {
  return canvasTex(540, 1100, (ctx, w, h) => {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, w, h);
    statusBar(ctx, w, 4);
    ctx.textAlign = 'center';
    if (logo) ctx.drawImage(logo, w / 2 - 70, 300, 140, 124);
    ctx.fillStyle = '#0B1230';
    ctx.font = '800 46px Inter';
    ctx.fillText('Nomadix', w / 2, 500);
  });
}

// ---------- celular ----------
export function makePhone(tex) {
  const g = new THREE.Group();
  const corpo = rbox(0.17, 0.34, 0.025, 0.012, '#1B1E27', { rough: 0.3, coat: 0.8 });
  g.add(corpo);
  const moldura = rbox(0.176, 0.346, 0.02, 0.014, '#9AA3B5', { rough: 0.25, metal: 0.6, coat: 0.5 });
  g.add(moldura);
  const scr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.155, 0.322),
    new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })
  );
  scr.position.z = 0.0135;
  g.add(scr);
  g.userData.setTela = (t) => {
    scr.material.map = t;
    scr.material.needsUpdate = true;
  };
  return g;
}

// ---------- mala de rodinha ----------
export function makeMala(cor) {
  const g = new THREE.Group();
  g.add(at(rbox(0.46, 0.66, 0.26, 0.07, cor, { coat: 0.5, rough: 0.35 }), 0, 0.41, 0));
  for (const x of [-0.12, 0, 0.12]) g.add(at(rbox(0.03, 0.6, 0.27, 0.012, cor, { coat: 0.6, rough: 0.3 }), x, 0.41, 0.003));
  for (const s of [-1, 1]) {
    g.add(at(cyl(0.012, 0.012, 0.5, '#2B2F3A', { metal: 0.6, rough: 0.3 }), 0.12 * s, 0.98, -0.09));
    for (const z of [-1, 1]) {
      const r = at(cyl(0.04, 0.04, 0.035, '#1A1C22'), 0.17 * s, 0.045, 0.08 * z);
      r.rotation.z = Math.PI / 2;
      g.add(r);
    }
  }
  g.add(at(rbox(0.3, 0.04, 0.06, 0.02, '#2B2F3A'), 0, 1.23, -0.09));
  // etiqueta
  g.add(at(rbox(0.1, 0.07, 0.01, 0.01, '#FFD84D'), 0.13, 0.62, 0.135));
  return g;
}

// ---------- avião ----------
export function makePlane() {
  const g = new THREE.Group();
  const branco = mat('#F7F8FB', { rough: 0.32, coat: 0.7 });
  const fus = new THREE.Mesh(new THREE.CapsuleGeometry(0.95, 7.2, 16, 40), branco);
  fus.rotation.z = Math.PI / 2;
  fus.castShadow = fus.receiveShadow = true;
  g.add(fus);
  // faixa da barriga
  const barriga = new THREE.Mesh(new THREE.CapsuleGeometry(0.955, 7.2, 16, 40, 1), mat('#DDE3EE', { rough: 0.4 }));
  barriga.rotation.z = Math.PI / 2;
  barriga.scale.set(1, 1, 1);
  barriga.position.y = -0.04;
  barriga.scale.y = 1;
  // janelas
  for (const s of [-1, 1]) {
    for (let i = 0; i < 16; i++) {
      const j = at(rbox(0.16, 0.24, 0.05, 0.07, '#1D3F8F', { rough: 0.15, coat: 1 }), -3.2 + i * 0.42, 0.28, 0.93 * s);
      g.add(j);
    }
    // faixa verde
    const f = at(rbox(7.4, 0.08, 0.04, 0.03, COR.verde), 0.1, -0.08, 0.94 * s);
    g.add(f);
    const f2 = at(rbox(7.4, 0.08, 0.04, 0.03, COR.azul), 0.1, -0.22, 0.925 * s);
    g.add(f2);
  }
  // cabine
  const cab = at(rbox(0.5, 0.26, 1.2, 0.1, '#1D3F8F', { rough: 0.1, coat: 1 }), 4.25, 0.38, 0);
  cab.rotation.z = -0.35;
  g.add(cab);
  // asas
  const asa = new THREE.Shape();
  asa.moveTo(0, 0);
  asa.lineTo(1.9, 0);
  asa.lineTo(0.5, 5.2);
  asa.lineTo(-0.3, 5.2);
  asa.closePath();
  const ag = new THREE.ExtrudeGeometry(asa, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06, bevelSegments: 3 });
  for (const s of [-1, 1]) {
    const w = new THREE.Mesh(ag, branco);
    w.castShadow = w.receiveShadow = true;
    w.rotation.x = s * Math.PI / 2;
    w.position.set(-0.6, -0.45, 0);
    w.rotation.order = 'XYZ';
    g.add(w);
    // ponta verde (winglet)
    const wl = at(rbox(0.6, 0.6, 0.08, 0.04, COR.verde), -0.35, -0.15, 5.25 * s);
    g.add(wl);
    // motor
    const m = at(cyl(0.36, 0.32, 1.3, '#E8EBF2', { rough: 0.3, coat: 0.6 }), 0.2, -0.85, 1.9 * s);
    m.rotation.z = Math.PI / 2;
    g.add(m);
    const boca = at(cyl(0.29, 0.29, 0.02, '#2A2E38'), 0.86, -0.85, 1.9 * s);
    boca.rotation.z = Math.PI / 2;
    g.add(boca);
    // estabilizador
    const est = new THREE.Mesh(new THREE.ExtrudeGeometry((() => {
      const sh = new THREE.Shape();
      sh.moveTo(0, 0); sh.lineTo(0.9, 0); sh.lineTo(0.3, 1.6); sh.lineTo(-0.1, 1.6); sh.closePath();
      return sh;
    })(), { depth: 0.1, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2 }), branco);
    est.rotation.x = s * Math.PI / 2;
    est.position.set(-4.3, 0.25, 0);
    est.castShadow = true;
    g.add(est);
  }
  // leme (verde)
  const leme = new THREE.Shape();
  leme.moveTo(0, 0); leme.lineTo(1.6, 0); leme.lineTo(0.2, 2.1); leme.lineTo(-0.5, 2.1); leme.closePath();
  const lg = new THREE.Mesh(new THREE.ExtrudeGeometry(leme, { depth: 0.12, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 3 }), mat(COR.verde, { coat: 0.6, rough: 0.3 }));
  lg.position.set(-4.9, 0.6, -0.06);
  lg.castShadow = true;
  g.add(lg);
  // trem de pouso
  for (const [x, z] of [[3.3, 0], [-0.4, 0.7], [-0.4, -0.7]]) {
    g.add(at(cyl(0.05, 0.05, 0.7, '#9AA3B5'), x, -1.1, z));
    const r = at(cyl(0.22, 0.22, 0.16, '#1A1C22'), x, -1.45, z);
    r.rotation.x = Math.PI / 2;
    g.add(r);
  }
  return g;
}

// ---------- carro (genérico, sem marca) ----------
export function makeCar(cor = '#FFFFFF') {
  const g = new THREE.Group();
  g.add(at(rbox(2.3, 0.55, 1.15, 0.22, cor, { coat: 0.9, rough: 0.25 }), 0, 0.52, 0));
  const cab = at(rbox(1.35, 0.5, 1.02, 0.2, cor, { coat: 0.9, rough: 0.25 }), -0.12, 0.98, 0);
  g.add(cab);
  const vidro = mat('#22314F', { rough: 0.08, coat: 1, sheen: 0 });
  g.add(at(rbox(1.25, 0.38, 1.04, 0.15, vidro), -0.12, 0.99, 0));
  // faixa verde lateral
  for (const s of [-1, 1]) g.add(at(rbox(2.0, 0.06, 0.02, 0.02, COR.verde), 0, 0.55, 0.58 * s));
  for (const [x, z] of [[0.72, 1], [0.72, -1], [-0.72, 1], [-0.72, -1]]) {
    const r = at(cyl(0.25, 0.25, 0.2, '#1A1C22', { rough: 0.8 }), x, 0.26, 0.5 * z);
    r.rotation.x = Math.PI / 2;
    g.add(r);
    const c = at(cyl(0.13, 0.13, 0.21, '#C9CED8', { metal: 0.6, rough: 0.3 }), x, 0.26, 0.5 * z);
    c.rotation.x = Math.PI / 2;
    g.add(c);
  }
  // faróis
  for (const s of [-1, 1]) {
    g.add(at(rbox(0.06, 0.12, 0.26, 0.04, '#FFF6D6', { emissive: '#FFF0B8', emissiveIntensity: 0.6 }), 1.15, 0.6, 0.35 * s));
    g.add(at(rbox(0.06, 0.1, 0.24, 0.04, '#E5484D', { emissive: '#B0151D', emissiveIntensity: 0.5 }), -1.15, 0.62, 0.36 * s));
  }
  // luz no teto do app de corrida (genérica)
  g.add(at(rbox(0.4, 0.12, 0.2, 0.05, '#0B1230'), -0.1, 1.28, 0));
  return g;
}

// ---------- planta em vaso ----------
export function makePlanta(seedRand) {
  const g = new THREE.Group();
  g.add(at(cyl(0.3, 0.24, 0.55, '#E9E2D6', { rough: 0.7 }), 0, 0.275, 0));
  g.add(at(cyl(0.27, 0.27, 0.04, '#6B4A2E'), 0, 0.54, 0));
  const folhas = ['#2F9E58', '#38B26A', '#258A4C'];
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 0.12 + (i % 3) * 0.06;
    const f = at(sphere(0.2 + (i % 2) * 0.05, folhas[i % 3], { rough: 0.6 }), Math.cos(a) * r, 0.78 + (i % 4) * 0.13, Math.sin(a) * r);
    f.scale.set(1, 1.15, 1);
    g.add(f);
  }
  return g;
}

// ---------- nuvem ----------
export function makeNuvem(s = 1) {
  const g = new THREE.Group();
  const m = mat('#FFFFFF', { rough: 0.9, coat: 0, sheen: 0.5 });
  [[0, 0, 0, 1], [0.9, -0.15, 0, 0.75], [-0.9, -0.2, 0, 0.7], [0.4, 0.45, 0, 0.7], [-0.4, 0.3, 0.1, 0.65]].forEach(([x, y, z, r]) => {
    const b = sphere(r, m);
    b.castShadow = false;
    b.position.set(x, y, z);
    g.add(b);
  });
  g.scale.setScalar(s);
  return g;
}

// ---------- tela do site (escolher destino e dias) ----------
export function telaSite(logo) {
  return canvasTex(540, 1100, (ctx, w, h) => {
    ctx.fillStyle = '#F4F6FB';
    ctx.fillRect(0, 0, w, h);
    statusBar(ctx, w, 4);
    // topo azul-escuro
    ctx.fillStyle = '#121A4A';
    roundRect(ctx, 0, 80, w, 330, 0);
    ctx.fill();
    if (logo) ctx.drawImage(logo, 36, 110, 52, 46);
    ctx.fillStyle = '#fff';
    ctx.font = '800 34px Poppins';
    ctx.fillText('Nomadix', 98, 146);
    ctx.textAlign = 'center';
    ctx.font = '700 40px Poppins';
    ctx.fillText('Para onde', w / 2, 230);
    ctx.fillText('você vai?', w / 2, 280);
    // busca
    ctx.fillStyle = '#fff';
    roundRect(ctx, 36, 318, w - 72, 70, 35);
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#0B1230';
    ctx.font = '600 28px Inter';
    ctx.fillText('Europa', 80, 362);
    ctx.fillStyle = '#0B1230';
    roundRect(ctx, w - 120, 326, 76, 54, 27);
    ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(w - 86, 350, 11, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w - 78, 358); ctx.lineTo(w - 68, 368); ctx.stroke();
    // dias
    ctx.fillStyle = '#6B7080';
    ctx.font = '700 24px Inter';
    ctx.fillText('Quantos dias?', 40, 460);
    ['5 dias', '7 dias', '15 dias'].forEach((d, i) => {
      const x = 40 + i * 156;
      ctx.fillStyle = i === 1 ? COR.verde : '#fff';
      roundRect(ctx, x, 482, 140, 60, 30);
      ctx.fill();
      ctx.fillStyle = i === 1 ? '#fff' : '#0B1230';
      ctx.font = '700 25px Inter';
      ctx.textAlign = 'center';
      ctx.fillText(d, x + 70, 521);
      ctx.textAlign = 'left';
    });
    // card do plano
    ctx.fillStyle = '#fff';
    ctx.shadowColor = 'rgba(20,40,120,.14)'; ctx.shadowBlur = 26; ctx.shadowOffsetY = 8;
    roundRect(ctx, 36, 580, w - 72, 210, 30);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#1E4FD8';
    ctx.beginPath(); ctx.arc(100, 650, 34, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFD43B';
    for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; ctx.beginPath(); ctx.arc(100 + Math.cos(a) * 20, 650 + Math.sin(a) * 20, 3.5, 0, Math.PI * 2); ctx.fill(); }
    ctx.fillStyle = '#0B1230';
    ctx.font = '700 32px Inter';
    ctx.fillText('eSIM Europa', 152, 646);
    ctx.fillStyle = COR.verde;
    ctx.font = '600 24px Inter';
    ctx.fillText('41 países cobertos', 152, 682);
    const g = ctx.createLinearGradient(60, 0, w - 60, 0);
    g.addColorStop(0, COR.verde); g.addColorStop(1, COR.azul);
    ctx.fillStyle = g;
    roundRect(ctx, 60, 712, w - 120, 58, 29);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.font = '700 26px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('Escolher plano', w / 2, 750);
  });
}

// ---------- fatura (papel) ----------
export function makeFatura() {
  const tex = canvasTex(600, 820, (ctx, w, h) => {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#0B1230';
    ctx.font = '800 56px Poppins';
    ctx.fillText('FATURA', 44, 92);
    ctx.fillStyle = '#9AA0AE';
    ctx.font = '600 24px Inter';
    ctx.fillText('Operadora · celular', 46, 132);
    const linhas = ['Roaming internacional', 'Roaming internacional', 'Roaming internacional', 'Dados no exterior', 'Ligações no exterior'];
    linhas.forEach((l, i) => {
      const y = 210 + i * 70;
      ctx.fillStyle = '#F2F3F7';
      ctx.fillRect(40, y - 40, w - 80, 56);
      ctx.fillStyle = '#0B1230';
      ctx.font = '600 26px Inter';
      ctx.fillText(l, 60, y);
      ctx.fillStyle = '#E5484D';
      ctx.font = '800 26px Inter';
      ctx.textAlign = 'right';
      ctx.fillText('R$ $$$', w - 60, y);
      ctx.textAlign = 'left';
    });
    ctx.fillStyle = '#FFE9E9';
    ctx.fillRect(40, 580, w - 80, 170);
    ctx.fillStyle = '#E5484D';
    ctx.font = '700 28px Inter';
    ctx.fillText('TOTAL A PAGAR', 66, 630);
    ctx.font = '900 86px Poppins';
    ctx.fillText('R$ $$$$!', 62, 724);
  });
  const g = new THREE.Group();
  const papel = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.82), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8, side: THREE.DoubleSide }));
  papel.castShadow = true;
  g.add(papel);
  return g;
}

// ---------- quiosque de chip (genérico) ----------
export function makeQuiosque() {
  const g = new THREE.Group();
  g.add(at(rbox(3.2, 1.1, 0.9, 0.12, '#FFFFFF', { coat: 0.5 }), 0, 0.55, 0));
  g.add(at(rbox(3.25, 0.12, 0.95, 0.05, '#E5484D'), 0, 1.12, 0));
  g.add(at(rbox(3.4, 2.4, 0.2, 0.08, '#F7F2EA'), 0, 1.6, -1.2));
  const placaTex = canvasTex(1024, 256, (ctx, w, h) => {
    ctx.fillStyle = '#E5484D';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#fff';
    ctx.font = '900 110px Poppins';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'center';
    ctx.fillText('CHIP · SIM CARD', w / 2, h / 2 + 6);
  });
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.8), new THREE.MeshBasicMaterial({ map: placaTex, toneMapped: false }));
  pl.position.set(0, 2.75, -1.08);
  g.add(pl);
  g.add(at(rbox(3.3, 0.9, 0.16, 0.06, '#E5484D'), 0, 2.75, -1.17));
  // cartelas de chip na parede
  for (let i = 0; i < 6; i++) g.add(at(rbox(0.3, 0.42, 0.04, 0.03, ['#FFD43B', '#4DA3FF', '#7ED957'][i % 3]), -1.2 + i * 0.48, 1.75, -1.08));
  return g;
}
