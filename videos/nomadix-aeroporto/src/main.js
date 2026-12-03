import * as THREE from 'three';
import TIMING from './timing.json';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { BokehPass } from 'three/examples/jsm/postprocessing/BokehPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { makeChar, ARM } from './chars.js';
import { makePhone, makeMala, telaRoaming, telaQR, telaConectado, telaSite, makeFatura } from './props.js';
import { setAeroporto, setPista, setCalcada, setCasa, setFinal, setInterior } from './sets.js';
import { COR, canvasTex, lerp, ease, easeOut, prog, spring, clamp } from './lib.js';

const W = 540, H = 960, DPR = 2;

async function init() {
  await Promise.all(['800 40px Poppins', '600 40px Poppins', '900 40px Poppins', '700 30px Inter', '500 30px Inter', '800 30px Inter', '600 30px Inter', "800 40px 'Nomadix Display'"].map((f) => document.fonts.load(f)));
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

  const sets = { aero: setAeroporto(), pista: setPista(), calcada: setCalcada(), casa: setCasa(), final: setFinal(), interior: setInterior() };
  for (const k in sets) { sets[k].scene.environment = envTex; sets[k].scene.environmentIntensity = 0.45; }

  // ---------- personagens ----------
  const logoTex = new THREE.CanvasTexture(logoImg);
  logoTex.colorSpace = THREE.SRGBColorSpace;
  const leo = makeChar({ nome: 'leo', pele: '#B87A4C', camisa: '#19C987', calca: '#2B3A67', tenis: '#FFFFFF', sola: '#DADDE5', cabelo: '#24170F', bone: COR.azul, aba: '#0A2A8C', boneLogo: logoTex, mochila: '#1E2A55', mochilaDet: '#2E3D78' });
  const davi = makeChar({ nome: 'davi', pele: '#F2C6A0', camisa: '#FFB238', moletom: true, moletomDet: '#F4A21E', mangaLonga: true, punho: '#F4A21E', calca: '#8E97AC', tenis: '#E5484D', sola: '#FFFFFF', cabelo: '#5A3620' });
  const leoCasa = makeChar({ nome: 'leo2', pele: '#B87A4C', camisa: '#19C987', calca: '#2B3A67', tenis: '#FFFFFF', cabelo: '#24170F', bone: COR.azul, aba: '#0A2A8C', boneLogo: logoTex });
  const mala = makeMala('#FF6B5B');
  // figurantes da fila do chip
  const extras = [
    { pele: '#8D5A3B', camisa: '#7A5CFA', calca: '#3A3F55', tenis: '#fff', cabelo: '#1A120C' },
    { pele: '#F0C8A8', camisa: '#FF7A9A', calca: '#5A6B8C', tenis: '#fff', cabelo: '#C98A3A' },
    { pele: '#C99067', camisa: '#4DB6FF', calca: '#2E3550', tenis: '#222', cabelo: '#2A1A10', bone: '#E5484D' },
    { pele: '#6E4630', camisa: '#FFD43B', calca: '#444A60', tenis: '#fff', cabelo: '#141010' },
    { pele: '#F5D3B5', camisa: '#9BD86B', calca: '#6A7387', tenis: '#E5484D', cabelo: '#3B2A1E' },
    { pele: '#B07A52', camisa: '#FF9F43', calca: '#2F3A5C', tenis: '#fff', cabelo: '#24170F' },
  ].map((o, i) => makeChar({ nome: 'extra' + i, ...o }));
  extras.forEach((e) => { sets.aero.scene.add(e.root); e.root.visible = false; });
  const fatura = makeFatura();
  const tSite = telaSite(logoImg);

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
  // ordem das cenas: [id, duração, chave da fala, texto (* = verde)]
  const ROTEIRO = [
    ['c01', 2.2],
    ['c02', 2.7, 'o02', '*Chegamos! Finalmente, hein?'],
    ['n01', 2.3, 'n01', 'Nem *acredito, cara!'],
    ['n02', 2.7, 'n02', 'Bora pedir um Uber pro *hotel?'],
    ['c03', 3.6, 'o03', 'Peraí... se eu ligar o *roaming, vai ficar caro demais.'],
    ['n03', 3.6, 'n03', 'Na última viagem a *fatura veio mais cara que a passagem!'],
    ['n04', 3.6, 'n04', 'E pra comprar chip aqui... olha o tamanho dessa *fila.'],
    ['c04', 3.8, 'o04', 'Uai, cara, mas como assim? Cê não conhece a *Nomadix?'],
    ['n05', 2.4, 'n05', 'Nomadi... o *quê?'],
    ['n06', 4.4, 'n06', '*Nomadix! É um *eSIM, um chip digital. Não precisa trocar o seu chip.'],
    ['n07', 4.6, 'n07', 'Antes de viajar, eu entrei no *site, escolhi o *destino e os *dias da viagem.'],
    ['c05', 3.2, 'o05', 'Recebi o *QR *code, instalei *em *casa...'],
    ['c06', 3.8, 'o06', '...e quando desembarquei, foi só ativar. Já tava *conectado.'],
    ['c07', 3.6, 'o07', 'Sem *fila, sem trocar *chip e sem susto na *fatura.'],
    ['n08', 5.0, 'n08', 'E é *5G, com mais de *190 *destinos: Europa, Estados Unidos, América Latina...'],
    ['n09', 2.8, 'n09', '*Sério?! E se der algum problema?'],
    ['n10', 2.6, 'n10', 'Tem suporte em *português.'],
    ['n11', 3.2, 'n11', 'Pronto. Na próxima viagem, eu vou de *Nomadix.'],
    ['n12', 5.0, 'n12', 'Agora pede esse Uber aí, que hoje é por minha conta... a *internet, né? Ah, *Léo!'],
    ['c09', 3.0],
    ['n13', 4.6],
  ];
  const FALAS = {};
  // durações e tempos das palavras medidos na narração (sync.py -> timing.json)
  const DURN = Object.fromEntries(TIMING.cenas);
  ROTEIRO.forEach((r) => { if (DURN[r[0]]) r[1] = DURN[r[0]]; });
  for (const [id, D, key, t] of ROTEIRO) if (key) {
    const tm = TIMING.falas[key];
    FALAS[key] = { t: tm.t, a: tm.a, b: tm.b, spans: tm.spans };
    const f = FALAS[key];
    f.w = f.t.split(' ').map((x, i) => ({ txt: x.replace(/\*/g, '').replace(/^\.\.\./, '').replace(/(\.\.\.|[,:;])$/, ''), hl: x.startsWith('*'), ini: tm.w[i][0], fim: tm.w[i][1] }));
  }
  const falando = (id, u) => { const f = FALAS[id]; return f && f.spans.some(([a, b]) => u >= a && u <= b); };
  function legenda(id, u, key = id) {
    const el = $(id).querySelector('.leg');
    const f = FALAS[key];
    if (!el || !f) return;
    let w = f.w.find((x) => u >= x.ini && u < x.fim);
    if (window.KEYFRAME) { w = f.w.find((x) => x.hl) || w; u = w.ini + 0.4; }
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
  const DUR = ROTEIRO.map((r) => r[1]);
  const IDS = ROTEIRO.map((r) => r[0]);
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
      const x = lerp(-12, 4, pl);
      const alt = 2.6 * Math.pow(clamp(1 - pl / 0.75), 1.6);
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
    c05(u, D, key = 'o05') {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S);
      place(leo, -0.3, 0, 0.2);
      place(davi, 1.4, -0.3, -0.7);
      leo.pose({ armR: ARM.explicar(1, u), armL: ARM.rest(-1), headRot: [-0.18, 0.35, 0.05], look: [0.5, 0.7], brow: 0.5, mouthOpen: boca(key, u, 0.8), lid: 0.08 + blink(u) });
      segura(celLeo, false);
      const p = ease(u / D);
      olhar(lerp3([0.55, 1.55, 7.6], [0.5, 1.52, 7.1], p), [0.55, 1.3, 0], 30);
      draw('aero', { focus: 5.0, aperture: 0.008, maxblur: 0.009 });
      // cena da casa
      place(leoCasa, 0, -0.85, 0);
      leoCasa.root.position.y = -0.05;
      leoCasa.pose({ armR: ARM.celularAlto(1), armL: ARM.rest(-1), headRot: [0.3, 0.12, 0], look: [0.2, -0.6], smile: 1, bob: -0.05 });
      segura(celCasa, true, 1.05, 0.2, 0);
      if (key === 'n07') {
        leoCasa.root.updateMatrixWorld(true);
        const hp2 = new THREE.Vector3().setFromMatrixPosition(leoCasa.P.handR.matrixWorld);
        cam2.position.set(0.55, 1.55, 2.3);
        cam2.lookAt(0.15, 1.45, -0.6);
        sets.casa.scene.add(celCasa);
        celCasa.position.set(hp2.x - 0.05, hp2.y + 0.16, hp2.z + 0.2);
        celCasa.scale.setScalar(1.7);
        celCasa.lookAt(cam2.position);
      } else {
        cam2.position.set(0.9, 1.8, 3.2);
        cam2.lookAt(0.1, 1.35, -0.8);
      }
      r2.render(sets.casa.scene, cam2);
      mostra('o05');
      pill($('o05').querySelector('.p-leo'), [270, 236], u, 0);
      pop($('o05').querySelector('.balao'), u, 0.3);
      legenda('o05', u, key);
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

    // ---- close padrão de um personagem no aeroporto ----
    // n01. Davi: "Nem acredito, cara!"
    n01(u, D) {
      const S = sets.aero.scene;
      moveTo(davi, S); moveTo(leo, S); moveTo({ root: mala }, S);
      place(davi, 0.3, 0, -0.15);
      place(leo, -1.6, 0.3, 0.6);
      mala.position.set(1.2, 0, -0.3); mala.rotation.set(0, -0.4, 0);
      const k = 0.5 + 0.5 * Math.sin(u * 3);
      davi.pose({ armR: ARM.comemorar(1), armL: ARM.comemorar(-1), headRot: [-0.15 - 0.05 * k, 0, 0.08 * Math.sin(u * 2)], torsoRot: [-0.06, 0, 0], lid: 0.0, brow: 0.9, mouthOpen: 0.35 + boca('n01', u, 0.5), smile: 1 });
      leo.pose({ headRot: [0, -0.4, 0], look: [0.6, 0] });
      segura(celDavi, false); segura(celLeo, false);
      const p = ease(u / D);
      olhar(lerp3([-0.2, 1.9, 5.6], [-0.15, 1.85, 5.1], p), [0.3, 1.6, 0], 30);
      draw('aero', { focus: 5.2, aperture: 0.008, maxblur: 0.009 });
      mostra('on01');
      pill($('on01').querySelector('.pill'), [270, 236], u, 0.1);
      legenda('on01', u, 'n01');
    },
    // n02. Léo pega o celular: "Bora pedir um Uber pro hotel?"
    n02(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S);
      place(leo, -0.3, 0, 0.25);
      place(davi, 1.5, -0.3, -0.7);
      leo.pose({ armR: ARM.celular(1), armL: ARM.rest(-1), headRot: [0.02, 0.35, 0.04], look: [0.6, 0.1], brow: 0.5, mouthOpen: boca('n02', u, 0.8), smile: 1, lid: 0.06 + blink(u) });
      davi.pose({ headRot: [0, -0.3, 0], look: [-0.4, 0] });
      segura(celLeo, true, 1.0, 0, 0); segura(celDavi, false);
      celLeo.userData.setTela(tOk);
      const p = ease(u / D);
      olhar(lerp3([-0.75, 1.85, 4.9], [-0.65, 1.8, 4.5], p), [-0.2, 1.55, 0], 30);
      draw('aero', { focus: 4.6, aperture: 0.008, maxblur: 0.009 });
      mostra('on02');
      pill($('on02').querySelector('.pill'), [270, 236], u, 0.1);
      legenda('on02', u, 'n02');
    },
    // n03. flashback: Davi em casa com a fatura
    n03(u, D) {
      const S = sets.casa.scene;
      leoCasa.root.visible = false;
      moveTo(davi, S);
      place(davi, 0.25, 0.2, 0);
      const tremor = 0;
      davi.pose({ armR: [-1.0, 0.35, 0.3], armL: [-1.0, -0.35, -0.3], headRot: [-0.05, 0, 0], lid: 0, brow: 1, browTilt: 0.6, mouthOpen: 0.7 + boca('n03', u, 0.3), smile: 0, look: [0, -0.1] });
      segura(celDavi, false);
      davi.root.updateMatrixWorld(true);
      const hp = new THREE.Vector3().setFromMatrixPosition(davi.P.handR.matrixWorld);
      const hl = new THREE.Vector3().setFromMatrixPosition(davi.P.handL.matrixWorld);
      S.add(fatura);
      fatura.position.set((hp.x + hl.x) / 2, (hp.y + hl.y) / 2 + 0.05 + tremor, hp.z + 0.08);
      fatura.scale.setScalar(0.78);
      const p = ease(u / D);
      olhar(lerp3([0.25, 1.75, 4.8], [0.25, 1.72, 4.3], p), [0.25, 1.45, 0], 30);
      fatura.lookAt(cam.position);
      draw('casa', { focus: 4.3, aperture: 0.006, maxblur: 0.008 });
      mostra('on03');
      pill($('on03').querySelector('.pill'), [270, 236], u, 0.1);
      legenda('on03', u, 'n03');
    },
    // n04. fila da loja de chip
    n04(u, D) {
      const S = sets.aero.scene;
      moveTo(davi, S); moveTo(leo, S);
      extras.forEach((e, i) => {
        e.root.visible = true;
        place(e, 9.4 + (i % 2 ? 0.12 : -0.1), -1.9 + i * 0.95, Math.PI + (i % 2 ? 0.1 : -0.12));
        e.pose({ headRot: [0.15, (i % 3 - 1) * 0.3, 0], armR: i === 2 ? ARM.celular(1) : ARM.rest(1), armL: [0, 0, -0.15], lid: 0.3, walk: 0, smile: 0.2 });
      });
      place(davi, 6.6, 3.1, 0.6);
      place(leo, 5.4, 2.6, 0.9);
      davi.pose({ armR: [-1.4, 0.9, 0.2], armL: ARM.rest(-1), headRot: [0, -0.55, 0.06], look: [-0.5, 0], lid: 0.38, brow: 0.2, browTilt: -0.9, mouthOpen: boca('n04', u, 0.6), smile: 0 });
      leo.pose({ headRot: [0, 0.6, 0], look: [0.6, 0] });
      segura(celDavi, false); segura(celLeo, false);
      const p = ease(u / D);
      olhar(lerp3([3.6, 2.7, 12.4], [3.8, 2.65, 11.6], p), [8.3, 1.6, 0.2], 32);
      draw('aero', { focus: 7.2, aperture: 0.004, maxblur: 0.007 });
      mostra('on04');
      pill($('on04').querySelector('.pill'), tela(davi.P.head, 1.05), u, 0.1);
      legenda('on04', u, 'n04');
    },
    // n05. Davi confuso: "Nomadi... o quê?"
    n05(u, D) {
      const S = sets.aero.scene;
      moveTo(davi, S); moveTo(leo, S); moveTo({ root: mala }, S);
      place(davi, 0.3, 0, -0.2);
      place(leo, -1.6, 0.3, 0.6);
      mala.position.set(1.2, 0, -0.3); mala.rotation.set(0, -0.4, 0);
      davi.pose({ armR: ARM.cabeca(1), armL: ARM.rest(-1), headRot: [0.05, -0.2, 0.18], look: [-0.5, 0.5], lid: 0.25, brow: 0.6, browTilt: -0.5, mouthOpen: boca('n05', u, 0.5), smile: 0 });
      leo.pose({ headRot: [0, -0.4, 0], look: [0.6, 0] });
      segura(celDavi, false); segura(celLeo, false);
      const p = ease(u / D);
      olhar(lerp3([-0.2, 1.85, 4.9], [-0.15, 1.8, 4.5], p), [0.3, 1.58, 0], 30);
      draw('aero', { focus: 4.6, aperture: 0.008, maxblur: 0.009 });
      mostra('on05');
      pill($('on05').querySelector('.pill'), [270, 236], u, 0.1);
      legenda('on05', u, 'n05');
    },
    // n06. Léo explica o eSIM
    n06(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S);
      place(leo, -0.3, 0, 0.2);
      place(davi, 1.4, -0.3, -0.7);
      leo.pose({ armR: ARM.explicar(1, u), armL: ARM.rest(-1), headRot: [-0.05, 0.25, 0.04], look: [0.4, 0.2], brow: 0.5, mouthOpen: boca('n06', u, 0.8), lid: 0.06 + blink(u) });
      davi.pose({ headRot: [0, -0.3, 0], look: [-0.4, 0] });
      segura(celLeo, false); segura(celDavi, false);
      const p = ease(u / D);
      olhar(lerp3([0.55, 1.55, 7.6], [0.5, 1.52, 7.1], p), [0.55, 1.3, 0], 30);
      draw('aero', { focus: 5.0, aperture: 0.008, maxblur: 0.009 });
      mostra('on06');
      pill($('on06').querySelector('.pill'), [270, 236], u, 0.1);
      pop($('on06').querySelector('.card'), u, 0.6);
      legenda('on06', u, 'n06');
    },
    // n07. balão: Léo em casa escolhendo destino no site
    n07(u, D) {
      celCasa.userData.setTela(tSite);
      cenas.c05(u, D, 'n07');
      celCasa.userData.setTela(tQR);
      leoCasa.P.handR.add(celCasa);
      celCasa.scale.setScalar(1);
    },
    // n08. destinos e 5G
    n08(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S);
      place(leo, -0.3, 0, 0.2);
      place(davi, 1.4, -0.3, -0.7);
      leo.pose({ armR: ARM.explicar(1, u * 1.2), armL: [-1.3, -0.6, -0.5], headRot: [-0.15, 0.3, 0.04], look: [0.5, 0.6], brow: 0.7, mouthOpen: boca('n08', u, 0.8), smile: 1, lid: 0.04 + blink(u) });
      davi.pose({ headRot: [0, -0.3, 0], look: [-0.4, 0] });
      segura(celLeo, false); segura(celDavi, false);
      const p = ease(u / D);
      olhar(lerp3([0.55, 1.55, 7.6], [0.5, 1.52, 7.1], p), [0.55, 1.3, 0], 30);
      draw('aero', { focus: 5.0, aperture: 0.008, maxblur: 0.009 });
      mostra('on08');
      pill($('on08').querySelector('.pill'), [270, 236], u, 0.1);
      $('on08').querySelectorAll('.dest').forEach((e, i) => pop(e, u, 0.4 + i * 0.35));
      legenda('on08', u, 'n08');
    },
    // n09. Davi pensativo: "E se der algum problema?"
    n09(u, D) {
      const S = sets.aero.scene;
      moveTo(davi, S); moveTo(leo, S); moveTo({ root: mala }, S);
      place(davi, 0.3, 0, -0.2);
      place(leo, -1.6, 0.3, 0.6);
      mala.position.set(1.2, 0, -0.3); mala.rotation.set(0, -0.4, 0);
      davi.pose({ armR: ARM.rest(1), armL: ARM.mao_queixo(-1), headRot: [-0.1, -0.25, -0.08], look: [-0.4, 0.4], lid: 0.15, brow: 0.7, browTilt: -0.6, mouthOpen: boca('n09', u, 0.6), smile: 0 });
      leo.pose({ headRot: [0, -0.4, 0], look: [0.6, 0] });
      segura(celDavi, false); segura(celLeo, false);
      const p = ease(u / D);
      olhar(lerp3([-0.2, 1.85, 4.9], [-0.15, 1.8, 4.5], p), [0.3, 1.58, 0], 30);
      draw('aero', { focus: 4.6, aperture: 0.008, maxblur: 0.009 });
      mostra('on09');
      pill($('on09').querySelector('.pill'), [270, 236], u, 0.1);
      legenda('on09', u, 'n09');
    },
    // n10. Léo: suporte em português
    n10(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S);
      place(leo, -0.3, 0, 0.25);
      place(davi, 1.5, -0.3, -0.7);
      leo.pose({ armR: ARM.celular(1), armL: ARM.rest(-1), headRot: [-0.05, 0.3, -0.05], look: [0.5, 0.1], brow: 0.6, mouthOpen: boca('n10', u, 0.8), smile: 1, lid: 0.05 });
      davi.pose({ headRot: [0, -0.3, 0], look: [-0.4, 0] });
      segura(celLeo, true, 1.0, 0, 0); segura(celDavi, false);
      const p = ease(u / D);
      olhar(lerp3([-0.75, 1.85, 4.9], [-0.65, 1.8, 4.5], p), [-0.2, 1.55, 0], 30);
      draw('aero', { focus: 4.6, aperture: 0.008, maxblur: 0.009 });
      mostra('on10');
      pill($('on10').querySelector('.pill'), [270, 236], u, 0.1);
      pop($('on10').querySelector('.card'), u, 0.4);
      legenda('on10', u, 'n10');
    },
    // n11. Davi decidido: "eu vou de Nomadix"
    n11(u, D) {
      const S = sets.aero.scene;
      moveTo(davi, S); moveTo(leo, S); moveTo({ root: mala }, S);
      place(davi, 0.3, 0, -0.15);
      place(leo, -1.6, 0.3, 0.6);
      mala.position.set(1.2, 0, -0.3); mala.rotation.set(0, -0.4, 0);
      davi.pose({ armR: [-0.3, 0, 2.5], armL: ARM.rest(-1), headRot: [-0.05, 0.1, -0.06], look: [0, 0.05], lid: 0, brow: 0.6, mouthOpen: 0.15 + boca('n11', u, 0.6), smile: 1 });
      leo.pose({ headRot: [0, -0.4, 0], look: [0.6, 0], smile: 1 });
      segura(celDavi, false); segura(celLeo, false);
      const p = ease(u / D);
      olhar(lerp3([-0.2, 1.85, 4.9], [-0.15, 1.8, 4.5], p), [0.3, 1.58, 0], 30);
      draw('aero', { focus: 4.6, aperture: 0.008, maxblur: 0.009 });
      mostra('on11');
      pill($('on11').querySelector('.pill'), [270, 236], u, 0.1);
      legenda('on11', u, 'n11');
    },
    // n12. os dois rindo
    n12(u, D) {
      const S = sets.aero.scene;
      moveTo(leo, S); moveTo(davi, S); moveTo({ root: mala }, S);
      place(leo, -0.6, 0, 0.22);
      place(davi, 0.65, 0, -0.2);
      mala.position.set(1.45, 0, -0.3); mala.rotation.set(0, -0.3, 0);
      const r = Math.sin(u * 7) * 0.04;
      leo.pose({ armR: ARM.rest(1), armL: ARM.apontar(-1), headRot: [-0.1 + r, 0.3, 0.05], look: [0.5, 0.1], lid: 0.2, brow: 0.6, mouthOpen: 0.3 + boca('n12', u, 0.6), smile: 1 });
      davi.pose({ armR: ARM.rest(1), armL: [-0.4, 0, -0.9], headRot: [-0.2 - r, -0.25, -0.05], look: [-0.4, 0.2], lid: 0.2, brow: 0.9, mouthOpen: 0.55 + Math.abs(Math.sin(u * 9)) * 0.3, smile: 1 });
      segura(celLeo, false); segura(celDavi, false);
      sets.aero.placa.visible = false;
      const p = ease(u / D);
      olhar(lerp3([0, 2.2, 8.4], [0, 2.15, 7.6], p), [0.05, 1.72, 0], 32);
      draw('aero', { focus: 7.4, aperture: 0.005, maxblur: 0.008 });
      mostra('on12');
      pill($('on12').querySelector('.p-leo'), tela(leo.P.head, 1.05), u, 0.1);
      pill($('on12').querySelector('.p-davi'), tela(davi.P.head, 1.05), u, 0.2);
      legenda('on12', u, 'n12');
    },
    // n13. final: dentro do carro
    n13(u, D) {
      const S = sets.interior;
      moveTo(leo, S.scene); moveTo(davi, S.scene);
      place(leo, -0.62, 0.05, 0); place(davi, 0.62, 0.05, 0);
      leo.root.position.y = -0.04; davi.root.position.y = -0.04;
      S.cidade.position.x = -u * 3;
      const r = Math.sin(u * 2.2) * 0.03;
      leo.pose({ sentado: true, armR: [-0.35, 0, 0.12], armL: [-0.35, 0, -0.12], headRot: [-0.05, 0.25, 0.05 + r], look: [0.4, 0], smile: 1, lid: 0.1 + blink(u), brow: 0.5 });
      davi.pose({ sentado: true, armR: ARM.celular(1), armL: [-0.35, 0, -0.12], headRot: [-0.05, -0.15, -0.04 - r], look: [-0.2, 0], smile: 1, lid: 0.15 + blink(u, 1.4), brow: 0.4 });
      for (const c of [leo, davi]) { c.P.legL.visible = c.P.legR.visible = false; }
      segura(celLeo, false); segura(celDavi, true, 1.0, 0, 0);
      celDavi.userData.setTela(tOk);
      const p = ease(u / D);
      olhar(lerp3([0, 2.0, 8.4], [0, 1.98, 7.9], p), [0, 1.5, 0], 27);
      draw('interior', { focus: 8.0, aperture: 0.01, maxblur: 0.01 });
      celDavi.userData.setTela(tRoam);
      mostra('on13');
      const L = TIMING.falas.n13;
      $('on13').querySelectorAll('.anim').forEach((e, i) => pop(e, u, [L.logo, L.frase, L.url][Math.min(i, 2)] + (i > 2 ? (i - 2) * 0.3 : 0)));
    },
    // 10. final antigo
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
  function reset() {
    extras.forEach((e) => (e.root.visible = false));
    if (fatura.parent) fatura.parent.remove(fatura);
    leoCasa.root.visible = true;
    leo.root.visible = davi.root.visible = true;
    for (const c of [leo, davi]) { c.P.legL.visible = c.P.legR.visible = true; }
    leo.root.position.y = davi.root.position.y = 0;
    sets.aero.placa.visible = true;
    celLeo.scale.setScalar(1); celDavi.scale.setScalar(1);
  }
  window.setTime = (t) => {
    reset();
    let s = SCENES.find((x) => t >= x.start && t < x.end) || SCENES[SCENES.length - 1];
    const u = t - s.start;
    cenas[s.id](u, s.end - s.start);
  };
  window.setTimeScene = (id, u) => {
    const s = SCENES.find((x) => x.id === id);
    reset();
    cenas[id](u, s.end - s.start);
  };
  window.READY = true;
}

init().catch((e) => { console.error(e); window.ERRO = String(e.stack || e); });
