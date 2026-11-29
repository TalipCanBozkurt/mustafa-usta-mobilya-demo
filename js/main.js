(function () {
  'use strict';

  var PHONE = '905438505859';

  // 1) WhatsApp linklerine önceden doldurulmuş mesaj ekle
  document.querySelectorAll('a[data-wa]').forEach(function (a) {
    a.href = 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(a.getAttribute('data-wa'));
  });

  // 2) Header gölgesi
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // 3) Mobil menü
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('mobile-menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
    menu.hidden = !open;
  }
  toggle.addEventListener('click', function () { setMenu(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1100px)').addEventListener('change', function (mq) { if (mq.matches) setMenu(false); });

  // 4) Scroll-reveal
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // 5) Aktif menü linki
  var links = document.querySelectorAll('.nav-links a');
  var sections = Array.prototype.map.call(links, function (l) { return document.querySelector(l.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (l) {
          l.classList.toggle('is-active', l.getAttribute('href') === '#' + entry.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) navIo.observe(s); });
  }

  // 6) Açık / kapalı durumu (Türkiye saati, her gün 08:00–00:00)
  var status = document.querySelector('[data-open-status]');
  if (status) {
    try {
      var parts = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
      }).formatToParts(new Date());
      var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
      var mins = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
      var open = mins >= 480; // 08:00 – 24:00
      status.textContent = open ? 'Şu an açık — gece 12\'ye kadar arayabilirsiniz' : 'Şu an kapalı — sabah 08:00\'de açılıyoruz, WhatsApp\'tan yazabilirsiniz';
      status.classList.add(open ? 'is-open' : 'is-closed');
    } catch (e) { /* sessizce geç */ }
  }

  // 7) Yıl
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = new Date().getFullYear();
})();
