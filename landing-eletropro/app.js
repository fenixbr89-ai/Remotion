/* ELETROPRO — interações da landing page (substitui o JS do Lovable) */
(function () {
  'use strict';

  var CONFIG = {
    checkoutUrl: 'https://pay.cakto.com.br/i896c32_985489?affiliate=FJCqGMmE',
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
  // Bônus: até domingo 23:59:59 (no domingo, termina à meia-noite do próprio dia)
  var now = new Date();
  var daysToSun = (7 - now.getDay()) % 7;
  var bonusEnd = new Date(now);
  bonusEnd.setDate(now.getDate() + daysToSun);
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

  /* ---------- Pop-ups de compra (prova social) ---------- */
  var NAMES = 'João S.,Pedro L.,Lucas M.,Carlos A.,Ricardo T.,Rafael D.,Thiago B.,Marcos V.,Eduardo Q.,Gabriel M.,Diego F.,Bruno C.,Rodrigo P.,Felipe R.,Anderson J.,Mateus H.,Fernando C.,Gustavo B.,Leandro P.,Alexandre M.,Daniel R.,Henrique L.,Vinícius T.,Matheus A.,Paulo G.,José R.,Antônio S.,Márcio D.,Sérgio F.,Jorge K.'.split(',');
  var CITIES = ['São Paulo, SP', 'Rio de Janeiro, RJ', 'Belo Horizonte, MG', 'Curitiba, PR', 'Porto Alegre, RS', 'Salvador, BA', 'Fortaleza, CE', 'Recife, PE', 'Manaus, AM', 'Goiânia, GO', 'Brasília, DF', 'Campinas, SP', 'Florianópolis, SC', 'Natal, RN', 'Vitória, ES'];
  var VERBS = ['acabou de comprar', 'finalizou a compra', 'concluiu a compra', 'garantiu o acesso', 'adquiriu agora'];
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  var BAG = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="M16 10a4 4 0 0 1-8 0"></path><path d="M3.103 6.034h17.794"></path><path d="M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z"></path></svg>';

  if (document.querySelector('[data-timer="flash"]')) {
    var holder = document.createElement('div');
    holder.setAttribute('aria-live', 'polite');
    holder.className = 'pointer-events-none fixed bottom-24 left-3 z-40 sm:bottom-6 sm:left-6';
    document.body.appendChild(holder);

    var showPopup = function () {
      var card = document.createElement('div');
      card.className = 'pointer-events-auto flex max-w-[19rem] items-center gap-3 rounded-2xl border border-border bg-card/95 p-3 pr-4 shadow-2xl backdrop-blur animate-in slide-in-from-bottom-4 fade-in duration-500';
      card.innerHTML =
        '<div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">' + BAG + '</div>' +
        '<div class="min-w-0">' +
          '<p class="truncate text-sm font-bold text-foreground"></p>' +
          '<p class="truncate text-xs text-muted-foreground"></p>' +
          '<p class="text-[10px] font-semibold uppercase tracking-widest text-primary">há 1 seg</p>' +
        '</div>';
      var ps = card.querySelectorAll('p');
      ps[0].textContent = pick(NAMES) + ' ' + pick(VERBS);
      ps[1].textContent = 'ELETROPRO Completo · ' + pick(CITIES);
      holder.innerHTML = '';
      holder.appendChild(card);
      setTimeout(function () {
        holder.innerHTML = '';
        setTimeout(showPopup, 3000 + Math.random() * 3000);
      }, 3000);
    };
    setTimeout(showPopup, 2000);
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
