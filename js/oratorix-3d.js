/* ORATORIX 3D layer — cursor tilt, moving light, scroll reveal.
   Drop in before </body>. No dependencies. Works with dynamically rendered views. */
(() => {
  'use strict';

  // ---- Config: add your own card classes here --------------------------------
  const TILT_SELECTOR   = '.ptile, .ppban, [data-tilt]';
  const REVEAL_SELECTOR = '.ptile, .ppban, [data-reveal]';
  const HEADING_SELECTOR = '[data-r3d-heading]';       // optional: gradient 3D heading
  const MAX_TILT = 6;                                  // degrees (kept subtle on purpose)

  const reduce   = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePtr  = matchMedia('(hover:hover) and (pointer:fine)').matches;

  // ---- Cursor tilt + light ---------------------------------------------------
  if (finePtr && !reduce) {
    let active = null, raf = 0, last = null;

    const apply = () => {
      raf = 0;
      if (!active || !last) return;
      const r  = active.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (last.x - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (last.y - r.top)  / r.height));
      // large banners tilt less than small cards
      const k = Math.min(1, 420 / Math.max(r.width, 1)) ;
      const max = MAX_TILT * Math.max(.45, k);
      active.style.setProperty('--ry', ((px - .5) *  2 * max).toFixed(2) + 'deg');
      active.style.setProperty('--rx', ((.5 - py) *  2 * max).toFixed(2) + 'deg');
      active.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      active.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    };

    const release = (el) => {
      if (!el) return;
      el.classList.remove('is-tracking');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
    };

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const el = e.target.closest && e.target.closest(TILT_SELECTOR);
      if (el !== active) { release(active); active = el; }
      if (!active) return;
      active.classList.add('is-tracking');
      last = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });

    // cursor leaves the window entirely
    document.addEventListener('pointerleave', () => { release(active); active = null; });
    window.addEventListener('blur', () => { release(active); active = null; });
    // scrolling moves cards under a stationary cursor: reset to avoid stale tilt
    window.addEventListener('scroll', () => { release(active); active = null; }, { passive: true });
  }

  // ---- Scroll reveal (staggered) ---------------------------------------------
  const seen = new WeakSet();
  const io = ('IntersectionObserver' in window && !reduce)
    ? new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          en.target.classList.add('r3d-in');
          en.target.classList.remove('r3d-pre');
          io.unobserve(en.target);
        });
      }, { threshold: .12, rootMargin: '0px 0px -6% 0px' })
    : null;

  const prepare = (root) => {
    const scope = root && root.querySelectorAll ? root : document;
    const nodes = [...scope.querySelectorAll(REVEAL_SELECTOR)];
    if (root && root.matches && root.matches(REVEAL_SELECTOR)) nodes.unshift(root);

    nodes.forEach((el) => {
      if (seen.has(el)) return;
      if (!el.parentElement) return;
      seen.add(el);

      // stagger within the same parent, capped so long lists never feel slow
      const sibs = [...el.parentElement.children].filter((c) => c.matches(REVEAL_SELECTOR));
      const i = Math.max(0, sibs.indexOf(el));
      el.style.setProperty('--rd', Math.min(i * 70, 560) + 'ms');
      el.style.setProperty('--i3', i);

      if (!io) return;                       // reduced motion / old browsers: stay visible
      el.classList.add('r3d-pre');
      io.observe(el);
    });

    scope.querySelectorAll(HEADING_SELECTOR).forEach((h) => h.classList.add('r3d-heading'));
  };

  const start = () => {
    prepare(document);
    // views are rendered dynamically in this app, so watch for new nodes
    new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) prepare(n); }));
    }).observe(document.body, { childList: true, subtree: true });
  };

  document.readyState === 'loading'
    ? document.addEventListener('DOMContentLoaded', start)
    : start();
})();





/* ORATORIX 3D LEARNING LAYER — word cards, flashcards, quiz.
   Adds only presentation hooks (CSS variables / classes). Never touches your
   click handlers, scoring or navigation. Safe with dynamically rendered views. */
(() => {
  'use strict';

  const reduce  = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePtr = matchMedia('(hover:hover) and (pointer:fine)').matches;

  // ---- 1. Category accent colours + icons (matches the Flashcards topic tiles) ----
  const CATS = {
    noun:        ['#2563eb', '🏷️'],
    pronoun:     ['#7c3aed', '👤'],
    adjective:   ['#ea580c', '🎨'],
    adverb:      ['#db2777', '🚀'],
    preposition: ['#0891b2', '🔗'],
    phrase:      ['#4f46e5', '💬'],
    number:      ['#65a30d', '🔢'],
    mixed:       ['#0d9488', '🌈'],
    verb:        ['#9333ea', '⚡'],
  };
  const FALLBACK = ['#0d9488', '#2563eb', '#7c3aed', '#ea580c', '#db2777', '#0891b2', '#4f46e5', '#65a30d'];

  const accentFor = (text) => {
    const key = text.trim().toLowerCase();
    if (CATS[key]) return CATS[key];
    let h = 0; for (const ch of key) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return [FALLBACK[h % FALLBACK.length], '✨'];
  };

  const enrichWord = (el, index) => {
    if (el.dataset.r3d) return;
    el.dataset.r3d = '1';
    el.style.setProperty('--i', index);
    // first tag that names a known part of speech wins, otherwise the first tag
    const tags = [...el.querySelectorAll('.tag')].map((t) => t.textContent);
    const hit = tags.find((t) => CATS[t.trim().toLowerCase()]) || tags[0];
    if (!hit) return;
    const [color, icon] = accentFor(hit);
    el.style.setProperty('--acc', color);
    el.dataset.ico = icon;
  };

  const enrich = (root) => {
    const scope = root.querySelectorAll ? root : document;
    const words = [...scope.querySelectorAll('.word')];
    if (root.matches && root.matches('.word')) words.unshift(root);
    words.forEach((w) => { if (w.parentElement) enrichWord(w, [...w.parentElement.children].indexOf(w)); });  
    // confetti when the quiz completion score appears
    const bigs = [...scope.querySelectorAll('.big')];
    if (root.matches && root.matches('.big')) bigs.unshift(root);
    bigs.forEach(celebrate);
  };

  // ---- 2. Cursor tilt + light (cards, flashcards, quiz panel) ----
  if (finePtr && !reduce) {
    const SEL = '.word, .card, .panel';
    const MAX = { word: 6, card: 8, panel: 2.2 };      // big surfaces tilt less
    let active = null, raf = 0, pos = null;

    const maxFor = (el) => el.classList.contains('panel') ? MAX.panel
                         : el.classList.contains('card')  ? MAX.card : MAX.word;

    const apply = () => {
      raf = 0;
      if (!active || !pos) return;
      const r = active.getBoundingClientRect();
      const px = Math.min(1, Math.max(0, (pos.x - r.left) / r.width));
      const py = Math.min(1, Math.max(0, (pos.y - r.top) / r.height));
      const m = maxFor(active);
      active.style.setProperty('--ry', ((px - .5) * 2 * m).toFixed(2) + 'deg');
      active.style.setProperty('--rx', ((.5 - py) * 2 * m).toFixed(2) + 'deg');
      active.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      active.style.setProperty('--my', (py * 100).toFixed(1) + '%');
      active.style.setProperty('--glow', '1');
    };
    const release = (el) => {
      if (!el) return;
      el.classList.remove('is-tracking');
      ['--rx', '--ry'].forEach((p) => el.style.setProperty(p, '0deg'));
      el.style.setProperty('--glow', '0');
    };

    document.addEventListener('pointermove', (e) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const el = e.target.closest && e.target.closest(SEL);
      if (el !== active) { release(active); active = el; }
      if (!active) return;
      active.classList.add('is-tracking');
      pos = { x: e.clientX, y: e.clientY };
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });

    const reset = () => { release(active); active = null; };
    document.addEventListener('pointerleave', reset);
    window.addEventListener('blur', reset);
    window.addEventListener('scroll', reset, { passive: true });
  }

  // ---- 3. Flashcard flip pop + known / review ring ----
  document.addEventListener('click', (e) => {
    const card = e.target.closest && e.target.closest('.card');
    if (card && !reduce) {
      card.classList.add('flipping');
      clearTimeout(card._r3dT);
      card._r3dT = setTimeout(() => card.classList.remove('flipping'), 650);
    }
    // Feedback for "known" / "review" style buttons. Matches by label, so it works
    // without knowing your button classes; tweak the regexes if your wording differs.
    const btn = e.target.closest && e.target.closest('button');
    if (!btn || btn.closest('.card') === btn) return;
    const label = (btn.textContent || '').trim().toLowerCase();
    const ok = /^(i know|known|got it|know it|correct|easy|✓)/.test(label);
    const review = /^(review|practice|again|don.?t know|not yet|hard|needs? review|✕)/.test(label);
    if (!ok && !review) return;
    const target = document.querySelector('.card');
    if (!target) return;
    target.classList.remove('ping-ok', 'ping-review');
    void target.offsetWidth;                         // restart the animation
    target.classList.add(ok ? 'ping-ok' : 'ping-review');
    setTimeout(() => target.classList.remove('ping-ok', 'ping-review'), 800);
  });

  // keyboard flips (Space/Enter on the focused card) get the same pop
  document.addEventListener('keydown', (e) => {
    if (reduce || (e.key !== ' ' && e.key !== 'Enter')) return;
    const card = e.target.closest && e.target.closest('.card');
    if (!card) return;
    card.classList.add('flipping');
    setTimeout(() => card.classList.remove('flipping'), 650);
  });

  // ---- 4. Quiz completion confetti (lightweight: ~28 spans, removed after 2.2s) ----
  const celebrate = (big) => {
    if (reduce || big._r3d) return;
    big._r3d = true;
    const host = big.closest('.panel') || big.parentElement;
    if (!host) return;
    const colors = ['#7c5cff', '#1fd6a0', '#ffb84a', '#ff7a6b', '#7cf0ff'];
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 28; i++) {
      const s = document.createElement('span');
      s.className = 'r3d-confetti';
      s.style.left = (30 + Math.random() * 40) + '%';
      s.style.top = '28%';
      s.style.setProperty('--c', colors[i % colors.length]);
      s.style.setProperty('--x', ((Math.random() - .5) * 460).toFixed(0) + 'px');
      s.style.setProperty('--y', (60 + Math.random() * 280).toFixed(0) + 'px');
      s.style.setProperty('--r', ((Math.random() - .5) * 720).toFixed(0) + 'deg');
      s.style.setProperty('--d', (Math.random() * .25).toFixed(2) + 's');
      frag.appendChild(s);
    }
    host.appendChild(frag);
    setTimeout(() => host.querySelectorAll('.r3d-confetti').forEach((n) => n.remove()), 2200);
  };

  // ---- boot + watch for re-rendered views ----
  const start = () => {
    enrich(document);
    new MutationObserver((muts) => {
      muts.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) enrich(n); }));
    }).observe(document.body, { childList: true, subtree: true });
  };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();