/* Mint — site behaviour. No dependencies. */
(function () {
  'use strict';

  /* ---------- theme ---------- */
  var root = document.documentElement;
  function readTheme() {
    try { return localStorage.getItem('mint-theme'); } catch (e) { return null; }
  }
  function saveTheme(v) {
    try { localStorage.setItem('mint-theme', v); } catch (e) {}
  }
  var saved = readTheme();
  if (saved === 'dark' || saved === 'light') root.setAttribute('data-theme', saved);

  function currentlyDark() {
    var attr = root.getAttribute('data-theme');
    if (attr) return attr === 'dark';
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncThemeButtons() {
    var dark = currentlyDark();
    [].forEach.call(document.querySelectorAll('[data-theme-toggle]'), function (b) {
      b.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
      b.setAttribute('title', dark ? 'Switch to light theme' : 'Switch to dark theme');
      var sun = b.querySelector('[data-icon="sun"]');
      var moon = b.querySelector('[data-icon="moon"]');
      if (sun) sun.hidden = !dark;
      if (moon) moon.hidden = dark;
    });
  }
  [].forEach.call(document.querySelectorAll('[data-theme-toggle]'), function (b) {
    b.addEventListener('click', function () {
      var next = currentlyDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      saveTheme(next);
      syncThemeButtons();
    });
  });
  syncThemeButtons();

  /* ---------- mobile nav ---------- */
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var nav = document.getElementById('site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  /* ---------- animate survey bars when they arrive ---------- */
  var bars = [].slice.call(document.querySelectorAll('.bar-fill[data-pct]'));
  function fill(el) { el.style.width = Math.max(0, Math.min(100, parseFloat(el.dataset.pct))) + '%'; }
  if (bars.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { fill(en.target); io.unobserve(en.target); }
        });
      }, { threshold: 0.25 });
      bars.forEach(function (b) { io.observe(b); });
    } else {
      bars.forEach(fill);
    }
  }

  /* ---------- "what's actually yours" illustration ---------- */
  var income = document.getElementById('split-income');
  if (income) {
    var pct = document.getElementById('split-pct');
    var elIncome = document.getElementById('v-income');
    var elPct = document.getElementById('v-pct');
    var segAside = document.getElementById('seg-aside');
    var segLeft = document.getElementById('seg-left');
    var vAside = document.getElementById('v-aside');
    var vLeft = document.getElementById('v-left');
    var gbp = new Intl.NumberFormat('en-GB', {
      style: 'currency', currency: 'GBP', maximumFractionDigits: 0
    });

    function draw() {
      var inc = parseInt(income.value, 10);
      var p = parseInt(pct.value, 10);
      var aside = Math.round(inc * p / 100);
      var left = inc - aside;
      elIncome.textContent = gbp.format(inc);
      elPct.textContent = p + '%';
      vAside.textContent = gbp.format(aside);
      vLeft.textContent = gbp.format(left);
      // keep both labels readable even at the extremes
      segAside.style.flexBasis = Math.max(p, 16) + '%';
      segLeft.style.flexBasis = Math.max(100 - p, 16) + '%';
    }
    income.addEventListener('input', draw);
    pct.addEventListener('input', draw);
    draw();
  }

  /* ---------- forms ----------
     These are design-preview forms. The published site posts to Mint's own
     handler (Gmail notification + Google Sheet row + Mailchimp on opt-in);
     here we validate, then show exactly what would happen. */
  function showPreviewResult(form) {
    var done = document.getElementById(form.dataset.result);
    if (!done) return;
    done.hidden = false;
    form.hidden = true;
    done.setAttribute('tabindex', '-1');
    done.focus();
    done.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  [].forEach.call(document.querySelectorAll('form[data-preview]'), function (form) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!form.reportValidity()) return;
      showPreviewResult(form);
    });
  });

  /* one-question counter */
  var q = document.getElementById('question');
  var counter = document.getElementById('q-count');
  if (q && counter) {
    var max = parseInt(q.getAttribute('maxlength'), 10) || 600;
    var update = function () {
      var n = q.value.length;
      counter.textContent = n + ' / ' + max + ' characters';
      counter.classList.toggle('over', n > max - 40);
    };
    q.addEventListener('input', update);
    update();
  }

  /* ---------- mark the current page in the nav ---------- */
  var here = location.pathname.split('/').pop() || 'index.html';
  [].forEach.call(document.querySelectorAll('#site-nav a[href]'), function (a) {
    var target = a.getAttribute('href').split('/').pop();
    if (target === here) a.setAttribute('aria-current', 'page');
  });
})();

/* Placeholder links (contact, privacy, terms, cookies) are not wired up yet. */
[].forEach.call(document.querySelectorAll('a[data-placeholder]'), function (a) {
  a.setAttribute('role', 'link');
  a.setAttribute('aria-disabled', 'true');
  a.addEventListener('click', function (e) { e.preventDefault(); });
});
