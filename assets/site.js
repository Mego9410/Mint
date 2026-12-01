{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const head = document.getElementById('head');
  const menu = head.querySelector('.menu');
  const nav = document.getElementById('nav');

  document.body.classList.add('is-loaded');

  /* menu */
  const setMenu = open => { head.classList.toggle('is-open', open); document.body.classList.toggle('menu-open', open); menu.setAttribute('aria-expanded', open); menu.textContent = open ? 'Close' : 'Menu'; if (open) nav.querySelector('a')?.focus({ preventScroll: true }); if (typeof lenis !== 'undefined' && lenis) open ? lenis.stop() : lenis.start(); };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && head.classList.contains('is-open')) { setMenu(false); menu.focus(); } });

  /* ================= engine: one clock, marker marks, split lines ================= */
  const G = window.gsap, motion = !!G && !reduce.matches;
  if (G) G.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
  let lenis = null;
  if (motion && window.Lenis) {
    lenis = new Lenis({ lerp: .11, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    G.ticker.add(t => lenis.raf(t * 1000));
    G.ticker.lagSmoothing(0);
    document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); const t = id.length > 1 && document.querySelector(id);
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -head.offsetHeight - 8, duration: 1.1 }); }
    }));
  }
  addEventListener('scroll', () => head.classList.toggle('is-scrolled', scrollY > 8), { passive: true });

  /* marker marks: drawn paths sized to their word; a seeded wobble so they look hand-made */
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const shapes = {
    underline(w, h, r) { const y = h + 3; return `M${-3} ${y + r() * 2} C ${w * .3} ${y + 4 - r() * 3}, ${w * .62} ${y - 3 + r() * 3}, ${w + 4} ${y + 1 - r() * 2}`; },
    circle(w, h, r) { /* a smooth, slightly off-true loop that overshoots its start, like a pen */
      const cx = w / 2, cy = h / 2, rx = w / 2 + Math.min(18, 8 + w * .03), ry = h / 2 + Math.min(14, 6 + h * .06), a0 = -2.2, n = 18, pts = [];
      for (let i = 0; i <= n + 2; i++) { const a = a0 + (i / n) * Math.PI * 2.12, j = 1 + (r() - .5) * .035; pts.push([cx + Math.cos(a) * rx * j, cy + Math.sin(a) * ry * j]); }
      let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
      for (let i = 0; i < pts.length - 1; i++) { const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
        d += ` C${(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1)} ${(p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)} ${(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1)} ${(p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; }
      return d; },
    ring(w, h, r) { const cx = w / 2, cy = h / 2, R = Math.max(w, h) / 2 + 5; let d = ''; for (let i = 0; i <= 40; i++) { const a = -1.9 + (i / 36) * Math.PI * 2, j = 1 + (r() - .5) * .08; d += (i ? ' L' : 'M') + (cx + Math.cos(a) * R * j).toFixed(1) + ' ' + (cy + Math.sin(a) * R * .92 * j).toFixed(1); } return d; },
    brace(w, h, r) { /* a curly bracket in the right margin, grouping the lines it sits beside */
      const x = w + 34, k = 9, m = h / 2 + (r() - .5) * 4;
      return `M${x - k} 2 Q${x} 2 ${x} ${h * .16} L${x} ${m - 12} Q${x} ${m} ${x + k} ${m} Q${x} ${m} ${x} ${m + 12} L${x} ${h * .84} Q${x} ${h - 2} ${x - k} ${h - 2}`; },
    tick(w, h, r) { return `M${w * .18} ${h * .55} L${w * .42} ${h * .8} L${w * 1.05} ${-h * .05}`; }
  };
  const marks = [];
  const buildMark = (el, i) => {
    el.querySelector(':scope > .mark-svg')?.remove();
    const type = el.dataset.mark, w = el.offsetWidth, h = el.offsetHeight;
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', 'mark-svg'); svg.setAttribute('aria-hidden', 'true');
    const pad = 20; svg.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`);
    Object.assign(svg.style, { left: -pad + 'px', top: -pad + 'px', width: w + pad * 2 + 'px', height: h + pad * 2 + 'px' });
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', shapes[type](w, h, rnd(97 + i * 31)));
    p.setAttribute('stroke-width', type === 'underline' ? Math.max(2.5, h * .07) : type === 'tick' ? 3.2 : 2.6);
    p.dataset.w = w; p.dataset.h = h; p.dataset.i = i;
    svg.appendChild(p); el.appendChild(svg);
    return p;
  };
  /* marks follow their text: if a word changes size after a mark is drawn (late font, reflow),
     reshape the same path in place so running tweens and drawn state survive */
  const reshape = el => {
    const svg = el.querySelector(':scope > .mark-svg'); if (!svg) return;
    const p = svg.firstChild, w = el.offsetWidth, h = el.offsetHeight;
    if (!w || (w == p.dataset.w && h == p.dataset.h)) return;
    if (motion && G.isTweening(p)) { p.dataset.pending = 1; return; }
    const pad = 20;
    svg.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`);
    Object.assign(svg.style, { width: w + pad * 2 + 'px', height: h + pad * 2 + 'px' });
    p.setAttribute('d', shapes[el.dataset.mark](w, h, rnd(97 + +p.dataset.i * 31)));
    p.dataset.w = w; p.dataset.h = h; delete p.dataset.pending;
    if (motion) G.set(p, p.dataset.drawn ? { drawSVG: '100%', opacity: 1 } : { drawSVG: '0%', opacity: 0 });
  };
  const markRO = new ResizeObserver(es => es.forEach(e => reshape(e.target)));
  const drawMark = (p, delay = 0, dur = .7) => motion ? G.fromTo(p, { drawSVG: '0%', opacity: 1 }, { drawSVG: '100%', opacity: 1, duration: dur, delay, ease: 'power2.inOut',
    onComplete: () => { p.dataset.drawn = 1; if (p.dataset.pending) reshape(p.parentNode.parentNode); } }) : null;

  /* split headings into masked lines once fonts are in */
  const splitAll = () => {
    if (!motion) return;
    document.querySelectorAll('[data-split]').forEach(el => {
      SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line', autoSplit: true, aria: 'none', onSplit(self) {
        return G.from(self.lines, { yPercent: 108, duration: 1.05, ease: 'expo.out', stagger: .085,
          scrollTrigger: { trigger: el, start: 'top 86%', once: true },
          /* once the line has risen, stop masking so descenders are never clipped */
          onComplete: () => (self.masks || []).forEach(m => { m.style.overflow = 'visible'; }) });
      } });
    });
  };

  const markAll = () => {
    document.querySelectorAll('[data-mark]').forEach((el, i) => {
      if (el.closest('.payslip')) return;
      const p = buildMark(el, i);
      if (motion) { G.set(p, { drawSVG: '0%', opacity: 0 }); ScrollTrigger.create({ trigger: el, start: 'top 78%', once: true, onEnter: () => drawMark(p, .05, .5) }); }
    });
  };

  /* hero: the pay advice prints out from under the header, then gets marked up */
  const hero = document.querySelector('.hero .payslip');
  const heroIntro = () => {
    if (!hero) return;
    const pm = [...hero.querySelectorAll('[data-mark]')].map((el, i) => [el, buildMark(el, 200 + i)]);
    const hand = hero.querySelector('[data-hand]');
    if (!motion) return;
    hero.style.rotate = '0deg'; G.set(hero, { rotation: -1.4 });
    const tl = G.timeline({ defaults: { ease: 'expo.out' } });
    tl.from(hero, { y: -110, duration: 1.05, ease: 'power3.out' })
      .from(hero.querySelectorAll('[data-print]'), { autoAlpha: 0, y: -6, duration: .32, stagger: .08, ease: 'steps(3)' }, .4)
      .add(() => {}, '>-.05');
    pm.forEach(([el, p], i) => { G.set(p, { drawSVG: '0%', opacity: 0 }); tl.add(drawMark(p, 0, el.dataset.mark === 'circle' ? .75 : .38), i ? '>-.12' : '>'); });
    if (hand) tl.fromTo(hand, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: .6, ease: 'power1.inOut', onComplete: () => { hand.style.clipPath = 'none'; } }, '<.05');
    /* idle: the slip breathes while it is on screen */
    const idle = G.to(hero, { rotation: -.9, y: 3, duration: 4.2, ease: 'sine.inOut', yoyo: true, repeat: -1, paused: true });
    tl.eventCallback('onComplete', () => ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onToggle: s => s.isActive ? idle.play() : idle.pause(), onRefresh: s => s.isActive && idle.play() }));
  };

  /* ticks on the checklist draw themselves as the sheet arrives */
  document.querySelectorAll('.ticks .box').forEach(b => b.dataset.mark = 'tick');

  const boot = () => {
    splitAll(); heroIntro(); markAll();
    if (motion) ScrollTrigger.refresh();
  };
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(boot);
  document.querySelectorAll('[data-mark]').forEach(el => markRO.observe(el));
  document.querySelectorAll('.btn').forEach(b => b.insertAdjacentHTML('beforeend',
    '<svg class="btn-mark" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M2 5.4C21 3.2 47 6.6 69 4.3S91 3.4 98 4.8"/></svg>'));

  /* blocks enter once (under reduced motion they're simply there) */
  const io = new IntersectionObserver(entries => {
    for (const en of entries) if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }, { rootMargin: '0px 0px 10% 0px' });
  document.querySelectorAll('[data-in], .bars').forEach(el => reduce.matches ? el.classList.add('is-in') : io.observe(el));
  /* the survey fills in one person at a time */
  document.querySelectorAll('.dots>i.on').forEach((d, i) => d.style.transitionDelay = (reduce.matches ? 0 : i * 4) + 'ms');

  const seq = document.getElementById('seq');
  if (seq) {
  /* ---------- one month, itemised ---------- */
  const strips = [...seq.querySelectorAll('[data-strip]')];
  const slots = [...seq.querySelectorAll('[data-slot]')];
  const caps = [...seq.querySelectorAll('[data-cap]')];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
  let deltas = [];

  /* a torn edge: a few millimetres of ragged paper, different for every line */
  const ragged = seed => {
    const r = rnd(seed), n = 34, top = [], bot = [];
    for (let k = 0; k <= n; k++) {
      const x = (k / n * 100).toFixed(2);
      top.push(`${x}% ${(r() * 3.2).toFixed(1)}px`);
      bot.unshift(`${x}% calc(100% - ${(r() * 3.2).toFixed(1)}px)`);
    }
    return `polygon(${top.concat(bot).join(',')})`;
  };
  strips.forEach((s, i) => s.parentElement.style.setProperty('--rag', ragged(400 + i * 17)));

  const measure = () => {
    stacked = matchMedia('(max-width: 899px)').matches;
    strips.forEach(s => { s.style.transform = 'none'; });
    deltas = strips.map((s, i) => {
      const a = s.getBoundingClientRect(), b = slots[i].getBoundingClientRect();
      const k = Math.min(1, (b.width * .94) / a.width);
      /* land standing in the tray: the bottom third of the strip tucked behind the tray's front */
      const y = (b.top + a.height * k * .34 - a.height * k / 2) - (a.top + a.height / 2);
      return { x: (b.left + b.width / 2) - (a.left + a.width / 2), y, s: k, h: a.height };
    });
  };

  const rest = [-1.6, 1.1, -.7];
  let stacked = false;
  const paint = p => {
    strips.forEach((s, i) => {
      const k = i;
      const t = clamp((p - (0.06 + k * 0.19)) / 0.3), d = deltas[i], dir = i % 2 ? 1 : -1;
      let x = 0, y = 0, rot = 0, sc = 1;
      if (t > 0) {
        if (t < .12) {                       /* anticipation: the pull that rips it */
          const u = t / .12; y = -4 * u; rot = dir * 1.4 * u;
        } else if (t < .84) {                /* flight: an arc, gravity in the fall, a swing */
          const v = (t - .12) / .72, e = ease(v);
          x = stacked ? d.x * e : d.x * (1 - (1 - v) ** 3);
          y = -4 + (d.y - 26 + 4) * (stacked ? e : v ** 2.4);
          rot = dir * 1.4 + Math.sin(Math.PI * v) * dir * -6 + rest[i] * v;
          sc = 1 - (1 - d.s) * e;
        } else {                             /* settle: drops the last bit into the tray */
          const w = (t - .84) / .16, e = 1 - (1 - w) ** 3;
          x = d.x; y = d.y - 26 * (1 - e); rot = rest[i]; sc = d.s;
        }
      }
      s.style.transform = t ? `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${rot.toFixed(2)}deg) scale(${sc.toFixed(3)})` : 'none';
      s.classList.toggle('flying', t > 0 && t < 1);
      s.parentElement.classList.toggle('gone', t > 0);
      slots[i].parentElement.classList.toggle('got', t > .97);
    });
    const c = p < .08 ? 0 : p < .7 ? 1 : 2;
    caps.forEach((el, i) => el.classList.toggle('on', i === c));
    seq.classList.toggle('is-done', p > .7);
  };

  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      head.classList.toggle('is-scrolled', scrollY > 8);
      if (reduce.matches) return;
      const r = seq.getBoundingClientRect();
      paint(clamp((pinTop - r.top) / Math.max(1, seq.offsetHeight - stage.offsetHeight)));
    });
  };

  /* a short pin sized to the scene: the stage is only as tall as its content,
     centres in the space under the header, and holds for 70% of a screen */
  const stage = seq.querySelector('.stage');
  let pinTop = 0;
  const sizePin = () => {
    if (reduce.matches) { seq.style.height = ''; stage.style.top = ''; return; }
    const hd = head.offsetHeight, room = innerHeight - hd, sh = stage.offsetHeight;
    pinTop = hd + Math.max(0, (room - sh) / 2);
    stage.style.top = pinTop + 'px';
    seq.style.height = (sh + innerHeight * 1.15) + 'px';
  };
  let rf;
  const setup = () => {
    sizePin();
    measure();
    /* the pin changes the page height: every scroll trigger below it must re-measure */
    if (window.ScrollTrigger) { clearTimeout(rf); rf = setTimeout(() => ScrollTrigger.refresh(), 120); }
    if (reduce.matches) { paint(1); return; }
    onScroll();
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { setup(); });
  reduce.addEventListener('change', () => { setup(); });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(setup);
  addEventListener('load', setup);
  const stageRO = new ResizeObserver(() => setup());
  stageRO.observe(seq.querySelector('.stage'));
  setup();

  /* payday plan: the reader supplies every figure; Mint only does the arithmetic */
  const $ = id => document.getElementById(id);
  const pay = $('pf-pay'), tax = $('pf-tax'), fut = $('pf-fut');
  const gbp = n => '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const gbp0 = n => '£' + Math.round(n).toLocaleString('en-GB');
  const num = el => { const v = el.value.replace(/[£,%\s]/g, ''); return v === '' ? null : Number(v); };
  const setErr = (el, msg) => {
    $(el.id + '-err').textContent = msg;
    (el.closest('.pf') || el.closest('.line')).toggleAttribute('data-bad', !!msg);
    el.setAttribute('aria-invalid', !!msg);
  };
  let plan = null;
  const calc = () => {
    const p = num(pay), t = num(tax), f = num(fut) ?? 0;
    setErr(pay, p === null ? 'Enter the payment that reached your account.' : (isNaN(p) || p <= 0 || p > 1e6) ? 'Enter an amount in pounds, like 4,180.' : '');
    setErr(tax, t !== null && (isNaN(t) || t < 0 || t > 100) ? 'Enter a percentage between 0 and 100.' : '');
    setErr(fut, isNaN(f) || f < 0 || f > 100 ? 'Enter a percentage between 0 and 100.' : (t !== null && t + f > 100) ? 'Tax and future you add up to more than 100%.' : '');
    const ok = p > 0 && p <= 1e6 && t !== null && t >= 0 && t <= 100 && f >= 0 && t + f <= 100;
    $('plan-copied').textContent = '';
    if (!ok) {
      plan = null;
      ['o-tax', 'o-left'].forEach(id => $(id).textContent = '?');
      $('o-sum').textContent = '';
      seq.querySelector('.stamp-done span').textContent = 'Sorted into pots';
      $('trays-cue').textContent = 'fill these in with your own figures, just below';
      $('o-fut').textContent = f > 0 && p > 0 ? gbp(p * f / 100) : '?';
      $('o-year').textContent = t === null ? 'Add your tax percentage to see your plan.' : 'Check the figures above.';
      strips.forEach((_, i) => { seq.querySelector(`[data-amt="${i}"]`).textContent = '?'; const pt = seq.querySelector(`[data-pot="${i}"]`); pt.textContent = ['your %', 'your %', 'what’s left'][i]; pt.classList.add('hand'); });
      return;
    }
    const a = Math.round(p * t) / 100, b = Math.round(p * f) / 100, c = Math.round((p - a - b) * 100) / 100;
    plan = { p, t, f, a, b, c };
    $('o-tax').textContent = gbp(a); $('o-fut').textContent = gbp(b); $('o-left').textContent = gbp(c);
    /* the accountant checks the sum in the margin, and the slip re-prints */
    seq.querySelector('.stamp-done span').textContent = 'All accounted for';
    $('trays-cue').textContent = 'your own figures, from the plan below';
    $('o-sum').textContent = `checks out: ${gbp0(a)} + ${gbp0(b)} + ${gbp0(c)} = ${gbp0(p)}`;
    $('plan-form').classList.remove('reprint'); void $('plan-form').offsetWidth; $('plan-form').classList.add('reprint');
    $('o-year').replaceChildren('Twelve paydays like this would put ', Object.assign(document.createElement('b'), { textContent: gbp0(a * 12) }), ' in your tax pot. That’s money set aside, not what you’ll owe.');
    [a, b, c].forEach((v, i) => { seq.querySelector(`[data-amt="${i}"]`).textContent = gbp0(v); const pt = seq.querySelector(`[data-pot="${i}"]`); pt.textContent = gbp0(v); pt.classList.remove('hand'); });
    $('split-live').textContent = `Your plan: move ${gbp(a)} to your tax pot${b ? ` and ${gbp(b)} to future you` : ''}. ${gbp(c)} is yours to spend.`;
  };
  [pay, tax, fut].forEach(el => el.addEventListener('input', calc));
  pay.addEventListener('blur', () => { const p = num(pay); if (p > 0) pay.value = p.toLocaleString('en-GB', { maximumFractionDigits: 2 }); });
  $('plan-form').addEventListener('submit', e => e.preventDefault());
  $('plan-copy').addEventListener('click', async () => {
    if (!plan) { const f = [pay, tax, fut].find(el => el.getAttribute('aria-invalid') === 'true') || (num(tax) === null ? tax : pay); f.focus(); $('plan-copied').textContent = num(tax) === null ? 'Add your tax percentage first.' : 'Check the figures above first.'; return; }
    const { p, t, f, a, b, c } = plan;
    const text = `My payday plan (illustration, from my own figures)\nPayment received: ${gbp(p)}\nMove to tax pot (${t}%): ${gbp(a)}\n` + (b ? `Move to future you (${f}%): ${gbp(b)}\n` : '') + `Yours to spend: ${gbp(c)}`;
    try { await navigator.clipboard.writeText(text); $('plan-copied').textContent = 'Copied. Paste it into a note or your banking app.'; }
    catch { $('plan-copied').textContent = 'Couldn’t copy here. Select the plan and copy it instead.'; }
  });
  calc();

  }

  const form = document.getElementById('cl-form');
  if (form) {
  /* checklist form: validates, then says plainly that nothing was sent */
  const done = document.getElementById('cl-done');
  const rules = [
    ['cl-name', v => v.trim() ? '' : 'Enter your first name.'],
    ['cl-email', v => !v.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter an email address like name@example.com.'],
    ['cl-stage', v => v ? '' : 'Choose where you are now.']
  ];
  const check = id => {
    const el = document.getElementById(id), msg = rules.find(r => r[0] === id)[1](el.value);
    const err = document.getElementById(id + '-err');
    err.textContent = msg;
    el.closest('.field').toggleAttribute('data-bad', !!msg);
    el.setAttribute('aria-invalid', !!msg);
    if (msg) el.setAttribute('aria-describedby', id + '-err'); else el.removeAttribute('aria-describedby');
    return !msg;
  };
  rules.forEach(([id]) => document.getElementById(id).addEventListener('input', () => {
    if (document.getElementById(id).closest('.field').hasAttribute('data-bad')) check(id);
  }));
  form.addEventListener('submit', e => {
    e.preventDefault();
    const bad = rules.map(([id]) => check(id) ? null : id).filter(Boolean);
    if (bad.length) { document.getElementById(bad[0]).focus(); done.hidden = true; return; }
    const name = document.getElementById('cl-name').value.trim();
    const email = document.getElementById('cl-email').value.trim();
    const mkt = document.getElementById('cl-mkt').checked;
    done.replaceChildren();
    const h = document.createElement('h3'); h.textContent = 'Nothing has been sent yet.';
    const p1 = document.createElement('p'); p1.textContent = `This is a preview, ${name}. On the live site, the checklist would be emailed to ${email} and your details saved to Mint’s records.`;
    const p2 = document.createElement('p'); p2.textContent = mkt ? 'Because you ticked the box, you’d also be added to Mint’s occasional emails.' : 'You didn’t tick the box, so you wouldn’t get any other emails from Mint.';
    done.append(h, p1, p2); done.hidden = false; done.focus();
  });
  }

  /* Ask Mint: one question, no sensitive details, and an honest preview */
  const ask = document.getElementById('ask-form');
  if (ask) {
    const q = document.getElementById('ak-q'), count = document.getElementById('ak-q-count'), soft = document.getElementById('ak-q-soft');
    const sensitive = [/\b[A-CEGHJ-PR-TW-Z]{2}\s?\d{2}\s?\d{2}\s?\d{2}\s?[A-D]\b/i, /\b\d{5}\s?\d{5}\b/, /£\s?\d[\d,]{3,}/];
    const hint = () => {
      const v = q.value; count.textContent = `${v.length} / 600`; count.classList.toggle('near', v.length > 540);
      const qs = (v.match(/\?/g) || []).length;
      soft.textContent = sensitive.some(r => r.test(v)) ? 'That looks like it might include a figure or reference number. Please take out personal tax details before sending.'
        : qs > 1 ? 'That looks like more than one question. Ask Mint takes one per submission. Pick the one that matters most.' : '';
    };
    q.addEventListener('input', hint);
    const rules = [
      ['ak-name', v => v.trim() ? '' : 'Enter your first name.'],
      ['ak-email', v => !v.trim() ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter an email address like name@example.com.'],
      ['ak-stage', v => v ? '' : 'Choose where you are now.'],
      ['ak-topic', v => v ? '' : 'Choose what your question is about.'],
      ['ak-q', v => v.trim().length >= 10 ? '' : 'Write your question. A sentence or two is plenty.'],
    ];
    const check = ([id, fn]) => {
      const el = document.getElementById(id), msg = fn(el.value);
      document.getElementById(id + '-err').textContent = msg;
      el.closest('.field').toggleAttribute('data-bad', !!msg); el.setAttribute('aria-invalid', !!msg);
      return msg ? el : null;
    };
    rules.forEach(r => document.getElementById(r[0]).addEventListener('input', () => { if (document.getElementById(r[0]).closest('.field').hasAttribute('data-bad')) check(r); }));
    const done = document.getElementById('ak-done');
    ask.addEventListener('submit', e => {
      e.preventDefault();
      const bad = rules.map(check).filter(Boolean);
      const consent = document.getElementById('ak-consent');
      document.getElementById('ak-consent-err').textContent = consent.checked ? '' : 'Tick to confirm you understand this is general guidance only.';
      if (!consent.checked) bad.push(consent);
      if (bad.length) { bad[0].focus(); done.hidden = true; return; }
      const name = document.getElementById('ak-name').value.trim(), email = document.getElementById('ak-email').value.trim();
      done.replaceChildren();
      const h = document.createElement('h3'); h.textContent = 'Nothing has been sent yet.';
      const p1 = document.createElement('p'); p1.textContent = `This is a preview, ${name}. On the live site, your question would go to Mint and be logged, and the reply would come to ${email}.`;
      const p2 = document.createElement('p'); p2.textContent = 'If it needs personal advice, the reply would say so and suggest the right support.';
      done.append(h, p1, p2); done.hidden = false; done.focus();
    });
  }
}
