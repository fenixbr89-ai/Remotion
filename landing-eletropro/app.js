/* ELETROPRO — interações da landing page (substitui o JS do Lovable) */
(function () {
  'use strict';

  var CONFIG = {
    checkoutUrl: 'https://pay.cakto.com.br/i896c32_985489',
    pixelId: '1559200649192158',
    flashHours: 48 // contador do topo: 48h por visitante
  };

  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { return null; }
  }
  function pad(n) { return String(n).padStart(2, '0'); }
  function split(ms) {
    ms = Math.max(0, ms);
    return {
      d: Math.floor(ms / 864e5),
      h: Math.floor((ms % 864e5) / 36e5),
      m: Math.floor((ms % 36e5) / 6e4),
      s: Math.floor((ms % 6e4) / 1e3)
    };
  }

  /* ---------- Contadores ---------- */
  // Topo: prazo de 48h salvo no navegador do visitante (igual ao original)
  var flashKey = 'eletropro_flash_deadline';
  var flashEnd = Number(store(flashKey) || 0);
  if (!flashEnd || flashEnd < Date.now()) {
    flashEnd = Date.now() + CONFIG.flashHours * 3600e3;
    store(flashKey, String(flashEnd));
  }
  // Bônus: até o próximo sábado 23:59:59
  var now = new Date();
  var daysToSat = (6 - now.getDay() + 7) % 7 || 7;
  var bonusEnd = new Date(now);
  bonusEnd.setDate(now.getDate() + daysToSat);
  bonusEnd.setHours(23, 59, 59, 0);

  var flashEl = document.querySelector('[data-timer="flash"]');
  var bonusEl = document.querySelector('[data-timer="bonus"]');

  function tick() {
    var t = Date.now();
    if (flashEl) {
      var f = split(flashEnd - t);
      flashEl.textContent = pad(f.d) + 'D ' + pad(f.h) + 'H ' + pad(f.m) + 'M ' + pad(f.s) + 'S';
    }
    if (bonusEl) {
      var b = split(bonusEnd.getTime() - t);
      ['d', 'h', 'm', 's'].forEach(function (k) {
        var el = bonusEl.querySelector('[data-part="' + k + '"]');
        if (el) el.textContent = pad(b[k]) + k;
      });
    }
  }
  tick();
  setInterval(tick, 1000);

  /* ---------- FAQ (acordeão) ---------- */
  document.querySelectorAll('[data-faq]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('h3').parentElement;
      var ans = item.querySelector('.faq-answer');
      var open = btn.getAttribute('aria-expanded') === 'true';
      // fecha os outros
      document.querySelectorAll('[data-faq][aria-expanded="true"]').forEach(function (o) {
        if (o === btn) return;
        o.setAttribute('aria-expanded', 'false');
        o.setAttribute('data-state', 'closed');
        o.closest('h3').parentElement.querySelector('.faq-answer').hidden = true;
      });
      btn.setAttribute('aria-expanded', String(!open));
      btn.setAttribute('data-state', open ? 'closed' : 'open');
      ans.hidden = open;
    });
  });

  /* ---------- UTMs / fbclid repassados ao checkout ---------- */
  var UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var params = new URLSearchParams(location.search);
  var saved = {};
  try { saved = JSON.parse(store('eletropro_utms') || '{}') || {}; } catch (e) { saved = {}; }
  var got = false;
  UTM_KEYS.forEach(function (k) { if (params.get(k)) { saved[k] = params.get(k); got = true; } });
  if (got) store('eletropro_utms', JSON.stringify(saved));
  if (params.get('fbclid')) store('eletropro_fbclid', params.get('fbclid'));

  function checkoutHref() {
    var u = new URL(CONFIG.checkoutUrl);
    Object.keys(saved).forEach(function (k) { u.searchParams.set(k, saved[k]); });
    var fbclid = store('eletropro_fbclid');
    if (fbclid) u.searchParams.set('fbclid', fbclid);
    return u.toString();
  }

  var checkoutLinks = document.querySelectorAll('a[href^="https://pay.cakto.com.br"]');
  checkoutLinks.forEach(function (a) {
    a.href = checkoutHref();
    a.addEventListener('click', function () { track('InitiateCheckout'); });
  });

  /* ---------- Meta Pixel (liga só após o aceite de cookies) ---------- */
  var pixelLoaded = false;
  function loadPixel() {
    if (pixelLoaded || !CONFIG.pixelId) return;
    pixelLoaded = true;
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/pt_BR/fbevents.js');
    /* eslint-enable */
    window.fbq('init', CONFIG.pixelId);
    window.fbq('track', 'PageView');
    if (document.querySelector('[data-timer="flash"]')) window.fbq('track', 'ViewContent');
  }
  function track(ev) {
    if (pixelLoaded && typeof window.fbq === 'function') window.fbq('track', ev);
  }

  /* ---------- Banner de cookies ---------- */
  var banner = document.getElementById('cookie-banner');
  var accepted = store('eletropro_cookie_consent') === '1';
  if (accepted) {
    loadPixel();
  } else if (banner) {
    banner.hidden = false;
    document.getElementById('cookie-accept').addEventListener('click', function () {
      store('eletropro_cookie_consent', '1');
      banner.hidden = true;
      loadPixel();
    });
  }
})();
