import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { makeChar, ARM } from './chars.js';
import { makePhone, makeMala, telaRoaming, telaQR, telaConectado } from './props.js';
import { setAeroporto, setPista, setCalcada, setCasa, setFinal } from './sets.js';
import { COR, canvasTex, lerp, ease, easeOut, prog, spring, clamp } from './lib.js';

const W = 540, H = 960, DPR = 2;

async function init() {
  await Promise.all(['800 40px Poppins', '600 40px Poppins', '900 40px Poppins', '700 30px Inter', '500 30px Inter', '800 30px Inter', '600 30px Inter'].map((f) => document.fonts.load(f)));
  const logoImg = await new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = 'assets/logo-simbolo.png'; });

  const canvas = document.getElementById('gl');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(DPR);
  renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.92;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const sets = { aero: setAeroporto(), pista: setPista(), calcada: setCalcada(), casa: setCasa(), final: setFinal() };
  for (const k in sets) { sets[k].scene.environment = envTex; sets[k].scene.environmentIntensity = 0.45; }

  // ---------- personagens ----------
  const logoTex = new THREE.CanvasTexture(logoImg);
  logoTex.colorSpace = THREE.SRGBColorSpace;
  const leo = makeChar({ nome: 'leo', pele: '#B87A4C', camisa: '#19C987', calca: '#2B3A67', tenis: '#FFFFFF', sola: '#DADDE5', cabelo: '#24170F', bone: COR.azul, aba: '#0A2A8C', boneLogo: logoTex, mochila: '#1E2A55', mochilaDet: '#2E3D78' });
  const davi = makeChar({ nome: 'davi', pele: '#F2C6A0', camisa: '#FFB238', moletom: true, moletomDet: '#F4A21E', mangaLonga: true, punho: '#F4A21E', calca: '#8E97AC', tenis: '#E5484D', sola: '#FFFFFF', cabelo: '#5A3620' });
  const leoCasa = makeChar({ nome: 'leo2', pele: '#B87A4C', camisa: '#19C987', calca: '#2B3A67', tenis: '#FFFFFF', cabelo: '#24170F', bone: COR.azul, aba: '#0A2A8C', boneLogo: logoTex });
  const mala = makeMala('#FF6B5B');

  const tRoam = telaRoaming(logoImg), tQR = telaQR(logoImg), tOk = telaConectado(logoImg);
  const celLeo = makePhone(tOk), celDavi = makePhone(tRoam), celCasa = makePhone(tQR);
  leo.P.handR.add(celLeo); celLeo.userData.home = leo.P.handR;
  davi.P.handR.add(celDavi); celDavi.userData.home = davi.P.handR;
  leoCasa.P.handR.add(celCasa);
  sets.casa.scene.add(leoCasa.root);

  function segura(cel, on, rx = 0, ry = 0, rz = 0) {
    if (cel.userData.home && cel.parent !== cel.userData.home) cel.userData.home.add(cel);
    cel.visible = on;
    cel.position.set(0, 0.04, 0.09);
    cel.rotation.set(rx, ry, rz);
  }

  // ---------- render ----------
  const cam = new THREE.PerspectiveCamera(32, W / H, 0.1, 400);
  const comps = new Map();
  function composer(key, scene) {
    if (comps.has(key)) return comps.get(key);
    const c = new EffectComposer(renderer);
    c.setPixelRatio(DPR);
    c.setSize(W, H);
    c.addPass(new RenderPass(scene, cam));
    let gtao = null;
    try {
      gtao = new GTAOPass(scene, cam, W * DPR, H * DPR);
      gtao.blendIntensity = 0.75;
      gtao.updateGtaoMaterial({ radius: 0.35, distanceExponent: 1.5, thickness: 1.2, scale: 1 });
      c.addPass(gtao);
    } catch (e) { console.warn('sem GTAO', e); }
    const bokeh = new BokehPass(scene, cam, { focus: 5, aperture: 0.0, maxblur: 0.008 });
    c.addPass(bokeh);
    c.addPass(new OutputPass());
    const o = { c, bokeh };
    comps.set(key, o);
    return o;
  }
  function draw(setKey, dof) {
    const { c, bokeh } = composer(setKey, sets[setKey].scene);
    bokeh.enabled = !!dof;
    if (dof) {
      bokeh.uniforms.focus.value = dof.focus;
      bokeh.uniforms.aperture.value = dof.aperture;
      bokeh.uniforms.maxblur.value = dof.maxblur ?? 0.009;
    }
    c.render();
  }
  function olhar(pos, alvo, fov = 32) {
    cam.fov = fov;
    cam.updateProjectionMatrix();
    cam.position.set(...pos);
    cam.lookAt(new THREE.Vector3(...alvo));
  }
  // celular solto no mundo, na frente da mão, virado para a câmera
  const _p = new THREE.Vector3();
  function celMundo(cel, scene, hand, off = [0, 0.1, 0.1], s = 1) {
    scene.add(cel);
    hand.updateWorldMatrix(true, false);
    _p.setFromMatrixPosition(hand.matrixWorld);
    cel.position.set(_p.x + off[0], _p.y + off[1], _p.z + off[2]);
    cel.scale.setScalar(s);
    cel.lookAt(cam.position);
    cel.visible = true;
  }
  const lerp3 = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

  // renderer secundário (balão de pensamento)
  const bcan = document.getElementById('balao-gl');
  const r2 = new THREE.WebGLRenderer({ canvas: bcan, antialias: true, preserveDrawingBuffer: true });
  r2.setPixelRatio(DPR);
  r2.setSize(330, 250, false);
  r2.shadowMap.enabled = true;
  r2.shadowMap.type = THREE.PCFShadowMap;
  r2.toneMapping = THREE.NeutralToneMapping;
  r2.toneMappingExposure = 0.92;
  r2.outputColorSpace = THREE.SRGBColorSpace;
  const cam2 = new THREE.PerspectiveCamera(30, 330 / 250, 0.1, 100);

  // posição na tela (px do palco 540x960) de um ponto 3D
  const v = new THREE.Vector3();
  function tela(obj, dy = 0) {
    obj.updateWorldMatrix(true, false);
    v.setFromMatrixPosition(obj.matrixWorld);
    v.y += dy;
    v.project(cam);
    return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H];
  }

  function moveTo(ch, scene) {
    if (ch.root.parent !== scene) scene.add(ch.root);
  }
  function place(ch, x, z, ry = 0) {
    ch.root.position.set(x, 0, z);
    ch.root.rotation.set(0, ry, 0);
  }

  // ---------- overlay ----------
  const $ = (id) => document.getElementById(id);
  function mostra(id) {
    document.querySelectorAll('.ov').forEach((e) => (e.style.display = e.id === id ? 'block' : 'none'));
  }
  // falas: palavras com * ficam em verde; [a, b] = janela da fala dentro da cena
  const FALAS = {
    o02: { t: '*Chegamos! Bora pedir um Uber pro hotel.', a: 0.35, b: 2.9 },
    o03: { t: 'Mas se eu ligar o *roaming vai ficar caro demais...', a: 0.4, b: 3.4 },
    o04: { t: 'Uai, cara, mas como assim? Cê não conhece a *Nomadix?', a: 0.35, b: 3.4 },
    o05: { t: 'É um *eSIM: você instala *em *casa pelo *QR *code...', a: 0.35, b: 3.4 },
    o06: { t: '...e já desce do avião *conectado.', a: 0.25, b: 2.5 },
    o07: { t: 'Sem chip, sem *roaming e com plano pro país que você for.', a: 0.35, b: 3.9 },
    o08: { t: '*Sério?! Então pede esse Uber aí!', a: 0.25, b: 2.7 },
  };
  for (const k in FALAS) {
    const f = FALAS[k];
    f.w = f.t.split(' ').map((x) => ({ txt: x.replace('*', ''), hl: x.startsWith('*') }));
    // tempo de cada palavra proporcional ao tamanho
    const tot = f.w.reduce((a, w) => a + w.txt.length + 2, 0);
    let acc2 = f.a;
    f.w.forEach((w) => { w.ini = acc2; acc2 += ((w.txt.length + 2) / tot) * (f.b - f.a); w.fim = acc2; });
  }
  const falando = (id, u) => { const f = FALAS[id]; return f && u >= f.a && u <= f.b; };
  function legenda(id, u) {
    const el = $(id).querySelector('.leg');
    const f = FALAS[id];
    if (!el || !f) return;
    let w = f.w.find((x) => u >= x.ini && u < x.fim);
    if (!w) w = u >= f.b ? f.w[f.w.length - 1] : null;
    if (!w || u > f.b + 0.6) { el.style.opacity = 0; return; }
    el.textContent = w.txt;
    el.classList.toggle('v', w.hl);
    const lu = u - w.ini;
    const k = spring(lu / 0.35);
    el.style.opacity = clamp(lu / 0.08) * (u > f.b ? clamp(1 - (u - f.b) / 0.3) : 1);
    el.style.transform = `translate(-50%, ${(1 - k) * 14}px) scale(${0.8 + 0.2 * k})`;
  }
  function pill(el, xy, u, d = 0) {
    if (!el) return;
    const k = spring((u - d) / 0.6);
    el.style.left = xy[0] + 'px';
    el.style.top = xy[1] + 'px';
    el.style.opacity = clamp((u - d) / 0.2);
    el.style.transform = `translate(-50%,-100%) scale(${0.7 + 0.3 * k})`;
  }
  function pop(el, u, d = 0) {
    const k = spring((u - d) / 0.6);
    el.style.opacity = clamp((u - d) / 0.2);
    el.style.transform = `translateY(${(1 - k) * 22}px) scale(${0.85 + 0.15 * k})`;
  }

  // ---------- cenas ----------
  const DUR = [3.0, 3.3, 3.8, 3.8, 3.8, 2.9, 4.3, 3.1, 3.0, 4.2];
  const IDS = ['c01', 'c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c10'];
  const SCENES = [];
  let acc = 0;
  IDS.forEach((id, i) => { SCENES.push({ id, start: acc, end: acc + DUR[i] }); acc += DUR[i]; });

  const blink = (t, off = 0) => { const x = (t + off) % 3.1; return x < 0.12 ? Math.sin((x / 0.12) * Math.PI) : 0; };
  const fala = (t, amp = 1) => clamp(0.3 + 0.35 * Math.sin(t * 17) + 0.25 * Math.sin(t * 29 + 1), 0, 1) * amp;
  const boca = (id, u, amp = 1) => (falando(id, u) ? fala(u, amp) : 0);

  const cenas = {
    // 1. avião pousando
    c01(u, D) {
      const S = sets.pista, av = S.aviao;
      const p = ease(u / D);
      const pl = clamp(u / D);
      const x = lerp(-20, 4, pl);
      const alt = 5.2 * Math.pow(1 - pl, 1.4);
      av.position.set(x, 1.55 + alt, 0);
      av.rotation.set(0, 0, 0.02 + 0.08 * clamp(alt / 2));
      olhar([x + 1.2, lerp(1.3, 1.1, p), lerp(36, 33, p)], [x + 0.4, 3.6 + alt * 0.7, 0], 30);
      S.L.sol.target.position.set(x, 0, 0);
      S.L.sol.position.set(x + 8, 16, 10);
      draw('pista');
      mostra('o01');
    },
    // 2. saindo do desembarque
    c02(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S); moveTo({ root: mala }, S);
      const p = u / D;
      const zl = lerp(-3.2, -0.6, ease(p));
      place(leo, -0.75, zl, 0.25);
      place(davi, 0.85, zl - 0.35, -0.1);
      mala.position.set(1.5, 0, zl - 0.55);
      mala.rotation.set(-0.32, -0.1, 0);
      const fl = prog(u, 0.6, 2.6) > 0 && prog(u, 0.6, 2.6) < 1;
      leo.pose({ walk: u * 6, walkAmp: 0.8, armR: ARM.comemorar(1), armL: ARM.rest(-1), mouthOpen: boca('o02', u), brow: 0.5, headRot: [-0.05, -0.15, 0], look: [-0.3, 0.1] , lid: 0.05 + blink(u) });
      davi.pose({ walk: u * 6 + 1, walkAmp: 0.8, armR: ARM.puxarMala(1), armL: ARM.rest(-1), headRot: [0.1, 0.25, 0], look: [0.2, -0.3], lid: 0.12 + blink(u, 1) });
      segura(celLeo, false); segura(celDavi, false);
      olhar(lerp3([-0.3, 2.3, 10.8], [-0.35, 2.2, 9.9], ease(p)), [-0.35, 1.9, -1.5], 32);
      draw('aero');
      mostra('o02');
      pill($('o02').querySelector('.p-leo'), tela(leo.P.head, 1.05), u, 0.3);
      pill($('o02').querySelector('.p-davi'), tela(davi.P.head, 1.05), u, 0.5);
      legenda('o02', u);
    },
    // 3. Davi preocupado com o roaming
    c03(u, D) {
      const S = sets.aero.scene;
      moveTo(davi, S); moveTo(leo, S); moveTo({ root: mala }, S);
      place(davi, 0.4, 0, -0.25);
      place(leo, -1.6, 0.3, 0.6);
      mala.position.set(1.15, 0, -0.2);
      mala.rotation.set(0, -0.4, 0);
      davi.pose({ armR: ARM.celular(1), armL: ARM.mao_queixo(-1), headRot: [0.28, 0.08, 0.05], look: [0.05, -0.9], lid: 0.32, brow: 0.3, browTilt: -0.9, mouthOpen: boca('o03', u, 0.6), smile: 0 });
      leo.pose({ armR: ARM.rest(1), armL: ARM.rest(-1), headRot: [0, -0.4, 0], look: [0.6, 0] });
      segura(celDavi, true, 1.0, 0, 0);
      segura(celLeo, false);
      const p = ease(u / D);
      olhar(lerp3([-0.5, 1.85, 4.9], [-0.4, 1.8, 4.5], p), [0.25, 1.55, 0], 30);
      draw('aero', { focus: 4.6, aperture: 0.008, maxblur: 0.009 });
      mostra('o03');
      pill($('o03').querySelector('.p-davi'), [270, 236], u, 0.1);
      pop($('o03').querySelector('.card'), u, 0.5);
      legenda('o03', u);
    },
    // 4. Léo surpreso
    c04(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S);
      place(leo, -0.3, 0, 0.3);
      place(davi, 1.4, -0.3, -0.7);
      leo.pose({ armR: ARM.aberto(1), armL: ARM.aberto(-1), headRot: [-0.08, 0.1, -0.08], look: [0.35, 0.1], lid: 0, brow: 1, browTilt: 0.5, mouthOpen: 0.35 + boca('o04', u, 0.6), torsoRot: [-0.05, 0, 0] });
      davi.pose({ armR: ARM.celular(1), headRot: [0.1, -0.2, 0], look: [-0.4, 0] });
      segura(celLeo, false); segura(celDavi, true, 1.0, 0, 0);
      const p = ease(u / D);
      olhar(lerp3([-0.55, 1.85, 4.7], [-0.45, 1.8, 4.3], p), [-0.3, 1.55, 0], 30);
      draw('aero', { focus: 4.4, aperture: 0.008, maxblur: 0.009 });
      mostra('o04');
      pill($('o04').querySelector('.p-leo'), [270, 236], u, 0.1);
      legenda('o04', u);
    },
    // 5. Léo explica, balão com ele em casa escaneando o QR
    c05(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S);
      place(leo, -0.3, 0, 0.2);
      place(davi, 1.4, -0.3, -0.7);
      leo.pose({ armR: ARM.explicar(1, u), armL: ARM.rest(-1), headRot: [-0.18, 0.35, 0.05], look: [0.5, 0.7], brow: 0.5, mouthOpen: boca('o05', u, 0.8), lid: 0.08 + blink(u) });
      segura(celLeo, false);
      const p = ease(u / D);
      olhar(lerp3([0.55, 1.55, 7.6], [0.5, 1.52, 7.1], p), [0.55, 1.3, 0], 30);
      draw('aero', { focus: 5.0, aperture: 0.008, maxblur: 0.009 });
      // cena da casa
      place(leoCasa, 0, -0.85, 0);
      leoCasa.root.position.y = -0.05;
      leoCasa.pose({ armR: ARM.celularAlto(1), armL: ARM.rest(-1), headRot: [0.3, 0.12, 0], look: [0.2, -0.6], smile: 1, bob: -0.05 });
      segura(celCasa, true, 1.05, 0.2, 0);
      cam2.position.set(0.9, 1.8, 3.2);
      cam2.lookAt(0.1, 1.35, -0.8);
      r2.render(sets.casa.scene, cam2);
      mostra('o05');
      pill($('o05').querySelector('.p-leo'), [270, 236], u, 0);
      pop($('o05').querySelector('.balao'), u, 0.3);
      legenda('o05', u);
    },
    // 6. avião pousa e o celular já está conectado
    c06(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S);
      place(leo, 0.0, 0, 0);
      leo.pose({ armR: [-1.1, -0.1, -0.15], armL: ARM.comemorar(-1), headRot: [-0.05, -0.08, -0.06], look: [0, 0.1], smile: 1, brow: 0.7, lid: 0, mouthOpen: boca('o06', u, 0.6) });
      davi.root.visible = false;
      const p = ease(u / D);
      leo.root.updateMatrixWorld(true);
      const hp = new THREE.Vector3().setFromMatrixPosition(leo.P.handR.matrixWorld);
      const fone = hp.clone().add(new THREE.Vector3(0.0, 0.17, 0.12));
      olhar(lerp3([0.05, 1.75, 4.3], [0.07, 1.73, 3.95], p), [0.2, 1.48, 0], 26);
      celMundo(celLeo, S, leo.P.handR, [-0.04, 0.02, 0.16], 1.4);
      celLeo.userData.setTela(tOk);
      draw('aero', { focus: 3.6, aperture: 0.01, maxblur: 0.01 });
      davi.root.visible = true;
      mostra('o06');
      legenda('o06', u);
    },
    // 7. selos
    c07(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S); moveTo({ root: mala }, S);
      place(leo, -0.6, 0, 0.18);
      place(davi, 0.65, 0, -0.18);
      mala.position.set(1.45, 0, -0.3);
      mala.rotation.set(0, -0.3, 0);
      sets.aero.placa.visible = false;
      leo.pose({ armR: ARM.rest(1), armL: [-1.3, -0.6, -0.5], headRot: [0, 0.25, 0], look: [0.4, 0], mouthOpen: boca('o07', u, 0.7), brow: 0.4, lid: 0.06 + blink(u) });
      davi.pose({ armR: ARM.rest(1), armL: ARM.rest(-1), headRot: [0, -0.3, 0], look: [-0.5, 0.1], brow: 0.5, smile: 0.6, lid: 0.06 + blink(u, 1.3) });
      segura(celLeo, false); segura(celDavi, false);
      const p = ease(u / D);
      olhar(lerp3([0, 2.2, 8.4], [0, 2.15, 7.9], p), [0.05, 1.72, 0], 32);
      draw('aero', { focus: 7.2, aperture: 0.005, maxblur: 0.008 });
      sets.aero.placa.visible = true;
      mostra('o07');
      $('o07').querySelectorAll('.selo').forEach((e, i) => pop(e, u, 0.4 + i * 0.45));
      legenda('o07', u);
    },
    // 8. Davi conectado e feliz
    c08(u, D) {
      const S = sets.aero.scene;
      moveTo(davi, S); moveTo(leo, S);
      place(davi, 0.3, 0, -0.15);
      place(leo, -1.5, 0.2, 0.6);
      celDavi.userData.setTela(tOk);
      davi.pose({ armR: [-1.15, -0.1, -0.2], armL: ARM.comemorar(-1), headRot: [-0.05, 0.05, 0.06], look: [0, 0.1], brow: 0.8, mouthOpen: 0.3 + boca('o08', u, 0.6), lid: 0 });
      leo.pose({ armR: ARM.rest(1), headRot: [0, -0.35, 0], look: [0.5, 0] });
      const p = ease(u / D);
      olhar(lerp3([0.0, 1.85, 4.9], [0.05, 1.8, 4.5], p), [0.3, 1.5, 0], 30);
      celMundo(celDavi, S, davi.P.handR, [0.0, 0.16, 0.12], 1.25);
      draw('aero', { focus: 4.5, aperture: 0.008, maxblur: 0.009 });
      celDavi.userData.setTela(tRoam);
      mostra('o08');
      pill($('o08').querySelector('.p-davi'), [270, 236], u, 0.1);
      legenda('o08', u);
    },
    // 9. carro chegando na calçada
    c09(u, D) {
      const S = sets.calcada;
      moveTo(leo, S.scene); moveTo(davi, S.scene); moveTo({ root: mala }, S.scene);
      place(leo, -1.3, -0.9, 0.5);
      place(davi, -0.1, -0.6, 0.35);
      leo.root.position.y = 0.25; davi.root.position.y = 0.25;
      mala.position.set(-2.1, 0.25, -0.7);
      mala.rotation.set(0, -0.3, 0);
      leo.pose({ armR: ARM.rest(1), armL: ARM.rest(-1), headRot: [0, 0.4, 0], look: [0.5, 0], smile: 1 });
      davi.pose({ armR: ARM.acenar(1, u), armL: ARM.rest(-1), headRot: [0, 0.5, 0], look: [0.6, 0], brow: 0.5, smile: 1, lid: 0.05 });
      segura(celLeo, false); segura(celDavi, false);
      const p = ease(u / D);
      const k = easeOut(prog(u, 0, 2.4));
      S.carro.position.set(lerp(10, 1.6, k), 0, 2.2);
      olhar(lerp3([3.4, 2.3, 12.5], [3.0, 2.2, 11.6], p), [0.1, 1.55, 0], 32);
      draw('calcada');
      leo.root.position.y = 0; davi.root.position.y = 0;
      mostra('o09');
      pop($('o09').querySelector('.card'), u, 1.0);
    },
    // 10. final
    c10(u, D) {
      const S = sets.final.scene;
      moveTo(leo, S); moveTo(davi, S);
      place(leo, -0.65, 0, 0.2);
      place(davi, 0.65, 0, -0.2);
      leo.root.position.y = 0.3; davi.root.position.y = 0.3;
      leo.pose({ armR: ARM.acenar(1, u), armL: ARM.rest(-1), smile: 1, look: [0, 0], brow: 0.4 });
      davi.pose({ armR: ARM.rest(1), armL: ARM.acenar(-1, u + 0.4), smile: 1, look: [0, 0], brow: 0.4, lid: 0.05 });
      segura(celLeo, false); segura(celDavi, false);
      const p = ease(u / D);
      olhar(lerp3([0, 2.0, 16.5], [0, 1.95, 15.6], p), [0, 1.75, 0], 30);
      draw('final');
      leo.root.position.y = 0; davi.root.position.y = 0;
      mostra('o10');
      const els = $('o10').querySelectorAll('.anim');
      els.forEach((e, i) => pop(e, u, 0.2 + i * 0.3));
    },
  };

  window.VIDEO = { duration: acc, width: W, height: H };
  window.SCENES = SCENES;
  window.setTime = (t) => {
    let s = SCENES.find((x) => t >= x.start && t < x.end) || SCENES[SCENES.length - 1];
    const u = t - s.start;
    cenas[s.id](u, s.end - s.start);
  };
  window.setTimeScene = (id, u) => {
    const s = SCENES.find((x) => x.id === id);
    cenas[id](u, s.end - s.start);
  };
  window.READY = true;
}

init().catch((e) => { console.error(e); window.ERRO = String(e.stack || e); });
