/* Mint — site behaviour.
   Motion follows the house rules: only transform and opacity, custom
   ease-out curves (the built-in ones are too weak), UI under 300ms,
   exits faster than entrances, nothing ever animates from scale(0),
   and reduced motion drops movement while keeping fades. */
(function () {
  'use strict';

  var EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ---------- theme ---------- */
  var root = document.documentElement;
  function store(k, v) { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var saved = load('mint-theme');
  if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);

  function isDark() {
    var a = root.getAttribute('data-theme');
    return a ? a === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncTheme() {
    var dark = isDark();
    [].forEach.call(document.querySelectorAll('[data-theme-label]'), function (el) {
      el.textContent = dark ? 'Light' : 'Dark';
    });
    [].forEach.call(document.querySelectorAll('[data-theme]'), function (b) {
      if (b === root) return;
      b.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    });
  }
  [].forEach.call(document.querySelectorAll('button[data-theme]'), function (b) {
    b.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      store('mint-theme', next);
      syncTheme();
      if (hasGSAP) ScrollTrigger.refresh();
    });
  });
  syncTheme();

  /* ---------- menu ---------- */
  var burger = document.querySelector('[data-menu]');
  var nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.textContent = open ? 'Close' : 'Menu';
      if (hasGSAP) ScrollTrigger.refresh();
    });
  }

  /* ---------- current page in nav ---------- */
  var here = location.pathname.split('/').pop() || 'index.html';
  [].forEach.call(document.querySelectorAll('#nav a[href]'), function (a) {
    if (a.getAttribute('href').split('/').pop() === here) a.setAttribute('aria-current', 'page');
  });

  /* ---------- blocks arrive once ----------
     Entrance only: a short rise with a strong ease-out, children staggered
     by uneven intervals so it reads as a cascade rather than a metronome. */
  var blocks = [].slice.call(document.querySelectorAll('.rv'));
  if (blocks.length) {
    if (reduced || !hasGSAP) {
      blocks.forEach(function (b) { b.classList.add('in'); });
    } else {
      document.body.classList.add('anim');
      blocks.forEach(function (block) {
        var kids = [].slice.call(block.children);
        var targets = kids.length > 1 ? kids : [block];
        gsap.set(block, { opacity: 1 });
        gsap.set(targets, { opacity: 0, y: 18 });
        ScrollTrigger.create({
          trigger: block, start: 'top 82%', once: true,
          onEnter: function () {
            block.classList.add('in');
            gsap.to(targets, {
              opacity: 1, y: 0, duration: 0.5, ease: 'power3.out',
              stagger: { each: 0.07, from: 'start' },
              onComplete: function () { gsap.set(targets, { clearProps: 'transform' }); }
            });
          }
        });
      });
    }
  }

  /* ---------- survey bars: draw along their own length ---------- */
  var bars = [].slice.call(document.querySelectorAll('.bar-f[data-pct]'));
  bars.forEach(function (b) {
    var pct = Math.max(0, Math.min(100, parseFloat(b.dataset.pct)));
    if (reduced || !hasGSAP) { b.style.width = pct + '%'; return; }
    b.style.width = pct + '%';
    gsap.set(b, { scaleX: 0 });
    ScrollTrigger.create({
      trigger: b, start: 'top 88%', once: true,
      onEnter: function () { gsap.to(b, { scaleX: 1, duration: 0.85, ease: 'power3.out' }); }
    });
  });

  /* ---------- the scroll-driven segment ----------
     Protagonist: one month's payment. Pinned stage, scrubbed 1:1 with the
     scrollbar, so scrolling back plays it in reverse and a refresh halfway
     lands on the right frame. */
  var seq = document.querySelector('[data-seq]');
  if (seq) {
    var TOTAL = 4180, PCT = 30;
    var aside = seq.querySelector('[data-aside]');
    var left = seq.querySelector('[data-left]');
    var gap = seq.querySelector('[data-gap]');
    var asideV = seq.querySelector('[data-aside-v]');
    var leftV = seq.querySelector('[data-left-v]');
    var leftL = seq.querySelector('[data-left-l]');
    var lines = [].slice.call(seq.querySelectorAll('.seq-line'));
    var gbp = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

    function paint(t) {
      var p = PCT * t;
      var setAside = Math.round(TOTAL * p / 100);
      aside.style.flexBasis = p + '%';
      left.style.flexBasis = (100 - p) + '%';
      gap.style.width = (t > 0.02 ? 6 : 0) + 'px';
      asideV.textContent = gbp.format(setAside);
      leftV.textContent = gbp.format(TOTAL - setAside);
      leftL.textContent = t > 0.5 ? 'Left to use' : "One month's associate payment";
      // Only show a segment's figures once the segment is wide enough to
      // hold them, otherwise the number is sliced down the middle.
      aside.style.setProperty('--show', aside.offsetWidth > 128 ? 1 : 0);
    }

    if (reduced || !hasGSAP) {
      paint(1);
      lines.forEach(function (l, i) { l.style.opacity = i === lines.length - 1 ? 1 : 0; });
      if (lines[2]) lines[2].style.position = 'static';
      if (lines[0]) lines[0].style.display = 'none';
      if (lines[1]) lines[1].style.display = 'none';
    } else {
      paint(0);
      gsap.set(lines[0], { opacity: 1 });
      var tl = gsap.timeline({
        scrollTrigger: {
          trigger: seq, start: 'top top', end: '+=180%',
          pin: seq.querySelector('[data-stage]'), scrub: 0.6, anticipatePin: 1
        }
      });
      tl.to({ v: 0 }, {
        v: 1, duration: 1.6, ease: 'none',
        onUpdate: function () { paint(this.targets()[0].v); }
      }, 0.5);
      tl.to(lines[0], { opacity: 0, duration: 0.25 }, 0.5);
      tl.fromTo(lines[1], { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.8);
      tl.to(lines[1], { opacity: 0, duration: 0.25 }, 1.9);
      tl.fromTo(lines[2], { opacity: 0 }, { opacity: 1, duration: 0.35 }, 2.15);
      tl.to({}, { duration: 0.6 });
    }
  }

  /* ---------- forms ----------
     Design preview: validate, then say plainly what the live site would do.
     Nothing is sent, and the panel never claims otherwise. */
  [].forEach.call(document.querySelectorAll('form[data-preview]'), function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      var done = document.getElementById(form.dataset.done);
      if (!done) return;
      form.hidden = true;
      done.hidden = false;
      done.setAttribute('tabindex', '-1');
      done.focus({ preventScroll: true });
      if (!reduced && hasGSAP) gsap.from(done, { opacity: 0, y: 10, duration: 0.32, ease: 'power3.out' });
      if (hasGSAP) ScrollTrigger.refresh();
    });
  });

  var q = document.getElementById('question');
  var count = document.getElementById('q-count');
  if (q && count) {
    var max = parseInt(q.getAttribute('maxlength'), 10) || 600;
    var tick = function () {
      count.textContent = q.value.length + ' / ' + max;
      count.classList.toggle('near', q.value.length > max - 60);
    };
    q.addEventListener('input', tick);
    tick();
  }

  /* guides re-measure the pinned layout when they open */
  [].forEach.call(document.querySelectorAll('details.guide'), function (d) {
    d.addEventListener('toggle', function () { if (hasGSAP) ScrollTrigger.refresh(); });
  });

  /* links that have nowhere to go yet */
  [].forEach.call(document.querySelectorAll('a[data-todo]'), function (a) {
    a.setAttribute('aria-disabled', 'true');
    a.addEventListener('click', function (e) { e.preventDefault(); });
  });
})();
