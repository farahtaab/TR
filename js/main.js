/* ============================================================
   Estambul 2026 · JavaScript
   Cuenta atrás, efecto navbar y botón "volver arriba"
   ============================================================ */
(function () {
  'use strict';

  /* ---------- Cuenta atrás hasta el viaje ---------- */
  // Salida: 25 de agosto de 2026, 15:55 (hora de Barcelona)
  const TRIP_DATE = new Date('2026-08-25T15:55:00+02:00').getTime();

  const els = {
    days: document.getElementById('cd-days'),
    hours: document.getElementById('cd-hours'),
    mins: document.getElementById('cd-mins'),
    secs: document.getElementById('cd-secs'),
  };

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateCountdown() {
    const now = Date.now();
    let diff = TRIP_DATE - now;

    if (diff <= 0) {
      // El viaje ya empezó
      if (els.days) {
        els.days.textContent = '¡Ya';
        els.hours.textContent = 'es';
        els.mins.textContent = 'el';
        els.secs.textContent = 'viaje!';
      }
      clearInterval(timer);
      return;
    }

    const day = Math.floor(diff / 86400000); diff -= day * 86400000;
    const hr = Math.floor(diff / 3600000);  diff -= hr * 3600000;
    const min = Math.floor(diff / 60000);   diff -= min * 60000;
    const sec = Math.floor(diff / 1000);

    if (els.days) {
      els.days.textContent = day;
      els.hours.textContent = pad(hr);
      els.mins.textContent = pad(min);
      els.secs.textContent = pad(sec);
    }
  }

  updateCountdown();
  const timer = setInterval(updateCountdown, 1000);

  /* ---------- Navbar: fondo al hacer scroll ---------- */
  const navbar = document.getElementById('mainNav');
  const toTop = document.getElementById('toTop');

  function onScroll() {
    const y = window.scrollY;
    if (navbar) navbar.classList.toggle('scrolled', y > 40);
    if (toTop) toTop.classList.toggle('show', y > 400);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Botón volver arriba ---------- */
  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Cerrar menú móvil al pulsar un enlace ---------- */
  const navLinks = document.querySelectorAll('#navMenu .nav-link');
  const navCollapse = document.getElementById('navMenu');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const collapse = bootstrap.Collapse.getInstance(navCollapse);
        if (collapse) collapse.hide();
      }
    });
  });

  /* ---------- Itinerario: desplegar/plegar días ---------- */
  const itinCards = document.querySelectorAll('.itin-card');
  itinCards.forEach(function (card) {
    const toggle = card.querySelector('.itin-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', function () {
      const isOpen = card.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  });

  /* ---------- Itinerario: expandir / plegar todo ---------- */
  const itinTools = document.querySelectorAll('.itin-tool');
  function setAllCards(open) {
    itinCards.forEach(function (card) {
      const toggle = card.querySelector('.itin-toggle');
      card.classList.toggle('is-open', open);
      if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  itinTools.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const expand = btn.getAttribute('data-action') === 'expand';
      setAllCards(expand);
      itinTools.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
    });
  });

  /* ---------- Itinerario: abrir solo el día de HOY durante el viaje ---------- */
  // Fechas de cada día del viaje, en orden (deben coincidir con las tarjetas).
  const TRIP_DAYS = [
    '2026-08-25', '2026-08-26', '2026-08-27', '2026-08-28', '2026-08-29',
    '2026-08-30', '2026-08-31', '2026-09-01', '2026-09-02', '2026-09-03'
  ];
  (function openTodayCard() {
    const now = new Date();
    const todayISO = now.getFullYear() + '-' +
      pad(now.getMonth() + 1) + '-' + pad(now.getDate());
    const idx = TRIP_DAYS.indexOf(todayISO);
    if (idx === -1 || idx >= itinCards.length) return; // hoy no es día de viaje

    const card = itinCards[idx];
    const toggle = card.querySelector('.itin-toggle');
    const info = card.querySelector('.itin-info');

    card.classList.add('is-open', 'is-today');
    if (toggle) toggle.setAttribute('aria-expanded', 'true');

    if (info && !info.querySelector('.itin-today-badge')) {
      const badge = document.createElement('span');
      badge.className = 'itin-today-badge';
      badge.innerHTML = '<i class="bi bi-stars"></i> Hoy';
      const dateEl = info.querySelector('.itin-date');
      if (dateEl) dateEl.appendChild(badge); else info.prepend(badge);
    }

    // Llevamos la vista al día de hoy al cargar la página.
    window.setTimeout(function () {
      card.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 400);
  })();

  /* ---------- Aparición suave al hacer scroll ---------- */
  const revealTargets = document.querySelectorAll(
    '.section-head, .stat-card, .flight-card, .stay-card, .info-card, .itin-card, .rule-card, .rules-pdf, .food-card'
  );

  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach(function (el) {
      el.classList.add('reveal-init');
    });

    const observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-in');
          // Limpiamos la clase de estado inicial para no interferir con
          // los efectos hover (transform) una vez revelado el elemento.
          entry.target.addEventListener('transitionend', function handler() {
            entry.target.classList.remove('reveal-init');
            entry.target.removeEventListener('transitionend', handler);
          });
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    revealTargets.forEach(function (el) { observer.observe(el); });
  }

  /* ---------- Consejo aleatorio del viaje ---------- */
  const TIPS = [
    'Saca la Istanbulkart nada más llegar: sirve para tranvía, metro, ferry y autobús. 🚋',
    'Regatea con simpatía en el Gran Bazar: sonríe, ofrece la mitad y sube poco a poco. 🛍️',
    'El agua del grifo no se bebe; compra garrafas grandes, salen baratísimas. 💧',
    'Lleva siempre un pañuelo en la mochila para entrar a las mezquitas. 🧕',
    'El mejor té turco es el que te ofrecen en las tiendas: acéptalo, es parte de la cultura. 🍵',
    'Los ferris del Bósforo son el mejor "tour" y cuestan como un billete normal. ⛴️',
    'Descarga los mapas de Estambul sin conexión por si te quedas sin datos. 🗺️',
    'Prueba el balık ekmek (bocata de pescado) en Eminönü, junto al puente. 🐟',
    'Madruga para ver las mezquitas casi vacías y con la mejor luz. 🌅',
    'Guarda algo de efectivo en liras para los puestos pequeños y los baños públicos. 💰',
    'El simit (rosco de sésamo) es el desayuno callejero perfecto y baratísimo. 🥯',
    'Cuidado al cruzar: en Estambul los coches no siempre paran. Mira bien. 🚦'
  ];
  const tipText = document.getElementById('tipText');
  const tipNew = document.getElementById('tipNew');
  let lastTip = -1;

  function showRandomTip() {
    if (!tipText) return;
    let i = Math.floor(Math.random() * TIPS.length);
    if (TIPS.length > 1) { while (i === lastTip) i = Math.floor(Math.random() * TIPS.length); }
    lastTip = i;
    tipText.style.opacity = '0';
    window.setTimeout(function () {
      tipText.textContent = TIPS[i];
      tipText.style.transition = 'opacity 0.3s ease';
      tipText.style.opacity = '1';
    }, 150);
  }
  showRandomTip();
  if (tipNew) tipNew.addEventListener('click', showRandomTip);

  /* ---------- Mini confetti al pulsar una regla ---------- */
  const CONFETTI = ['🎉', '✨', '🕌', '🇹🇷', '⭐', '🧿'];
  function burstConfetti(x, y) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let n = 0; n < 12; n++) {
      const p = document.createElement('span');
      p.textContent = CONFETTI[Math.floor(Math.random() * CONFETTI.length)];
      p.style.cssText =
        'position:fixed;left:' + x + 'px;top:' + y + 'px;font-size:' +
        (14 + Math.random() * 14) + 'px;pointer-events:none;z-index:2000;' +
        'transition:transform 0.9s cubic-bezier(0.16,1,0.3,1),opacity 0.9s ease;will-change:transform,opacity;';
      document.body.appendChild(p);
      const dx = (Math.random() - 0.5) * 220;
      const dy = -80 - Math.random() * 160;
      const rot = (Math.random() - 0.5) * 360;
      requestAnimationFrame(function () {
        p.style.transform = 'translate(' + dx + 'px,' + dy + 'px) rotate(' + rot + 'deg)';
        p.style.opacity = '0';
      });
      window.setTimeout(function () { p.remove(); }, 950);
    }
  }
  document.querySelectorAll('.rule-card').forEach(function (card) {
    function fire() {
      const r = card.getBoundingClientRect();
      burstConfetti(r.left + r.width / 2, r.top + r.height / 2);
    }
    card.addEventListener('click', fire);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fire(); }
    });
  });

  /* ---------- Tarjetas de comida: girar al tocar ---------- */
  document.querySelectorAll('.food-card').forEach(function (card) {
    card.addEventListener('click', function () {
      card.classList.toggle('is-flipped');
    });
  });

  /* ---------- Saludo según la hora en el hero ---------- */
  const eyebrow = document.querySelector('.hero-eyebrow');
  if (eyebrow) {
    const h = new Date().getHours();
    let saludo = '¡Buenas noches!';
    if (h >= 6 && h < 13) saludo = '¡Buenos días!';
    else if (h >= 13 && h < 20) saludo = '¡Buenas tardes!';
    eyebrow.textContent = saludo + ' 🇹🇷 Turquía · 25 ago → 3 sep 2026';
  }

  /* ---------- Guiño en la consola ---------- */
  try {
    console.log('%c🕌 Estambul 2026 ✨', 'font-size:20px;font-weight:bold;color:#d9694a;');
    console.log('%c¡Nos vemos entre bazares y mezquitas! 🇹🇷', 'color:#1f7a8c;');
  } catch (e) { /* sin consola, sin problema */ }
})();
