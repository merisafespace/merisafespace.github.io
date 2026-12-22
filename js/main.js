/* Meri Safe Space 2.0 — small behaviours. No dependencies, no tracking. */
(function () {
  var root = document.documentElement;
  root.classList.add('js');

  /* Language toggle (English / Urdu) */
  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ur' ? 'rtl' : 'ltr');
    var btn = document.getElementById('langBtn');
    if (btn) btn.setAttribute('aria-label', lang === 'ur' ? 'Switch to English' : 'اردو میں تبدیل کریں');
    try { localStorage.setItem('mss-lang', lang); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem('mss-lang'); } catch (e) {}
  setLang(saved === 'ur' ? 'ur' : 'en');
  var langBtn = document.getElementById('langBtn');
  if (langBtn) langBtn.addEventListener('click', function () {
    setLang(root.getAttribute('data-lang') === 'ur' ? 'en' : 'ur');
  });

  /* Mobile menu */
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  if (menuBtn && nav) menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  /* Quick exit: button, or press Escape twice */
  function leave() { window.location.replace('https://www.google.com/'); }
  var qe = document.getElementById('quickExit');
  if (qe) qe.addEventListener('click', leave);
  var lastEsc = 0;
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var now = Date.now();
    if (now - lastEsc < 700) leave();
    lastEsc = now;
  });

  /* Scroll reveal + count-up */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  var counters = document.querySelectorAll('[data-count]');

  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    var start = null, dur = 1400;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + Math.round(target * eased).toLocaleString('en-US') + suffix;
      if (p < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  if (!('IntersectionObserver' in window) || reduce) {
    items.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        if (en.target.hasAttribute('data-count')) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* Video slots: when a slot has data-video="assets/videos/name.mp4", it becomes a real player */
  document.querySelectorAll('.video-slot[data-video]').forEach(function (slot) {
    var src = slot.getAttribute('data-video');
    if (!src) return;
    var frame = slot.querySelector('.video-frame');
    var v = document.createElement('video');
    v.controls = true;
    v.preload = 'metadata';
    v.playsInline = true;
    v.src = src;
    var poster = slot.getAttribute('data-poster');
    if (poster) v.poster = poster;
    frame.innerHTML = '';
    frame.appendChild(v);
  });

  /* Checklist progress */
  var boxes = document.querySelectorAll('.checklist input');
  var out = document.getElementById('progressText');
  var bar = document.getElementById('progressBar');
  function update() {
    var done = 0;
    boxes.forEach(function (b) { if (b.checked) done++; });
    if (out) out.textContent = done + ' / ' + boxes.length;
    if (bar) bar.style.width = (boxes.length ? (done / boxes.length) * 100 : 0) + '%';
  }
  boxes.forEach(function (b) { b.addEventListener('change', update); });
  update();

  /* Print button */
  var pb = document.getElementById('printBtn');
  if (pb) pb.addEventListener('click', function () { window.print(); });
})();
