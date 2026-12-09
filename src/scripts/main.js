/* Surya Sports Media — motion engine. No dependencies. */
(() => {
  const root = document.documentElement;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduced = root.classList.contains('reduced');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  let vh = innerHeight, vw = innerWidth;

  /* ------------------------------------------------------------------
     1. Intro: preloader on the first visit, a sun-orange curtain after.
     ------------------------------------------------------------------ */
  const ready = () => root.classList.add('is-ready');
  const fontsReady = Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise(r => setTimeout(r, 1500))]);

  if (root.classList.contains('first-visit') && !reduced) {
    const count = $('[data-count]'), bar = $('[data-bar]');
    const start = performance.now(), duration = 2300;
    const tick = (now) => {
      const t = clamp((now - start) / duration);
      const eased = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      count.textContent = String(Math.round(eased * 100)).padStart(3, '0');
      bar.style.transform = `scaleX(${eased})`;
      if (t < 1) return requestAnimationFrame(tick);
      fontsReady.then(() => {
        root.classList.add('is-loaded');
        setTimeout(ready, 350);
        setTimeout(() => root.classList.remove('first-visit'), 1300);
      });
    };
    requestAnimationFrame(tick);
    try { sessionStorage.setItem('ssm-seen', '1'); } catch (e) {}
  } else {
    root.classList.remove('first-visit');
    fontsReady.then(() => requestAnimationFrame(ready));
    try { sessionStorage.setItem('ssm-seen', '1'); } catch (e) {}
  }

  // Coming back through the browser's back/forward cache: lift the curtain again.
  addEventListener('pageshow', (e) => { if (e.persisted) root.classList.remove('is-leaving', 'is-covering'); });

  /* ------------------------------------------------------------------
     2. Page transitions: the curtain drops before an internal link loads.
     ------------------------------------------------------------------ */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin) return;

    // Same-page anchors scroll smoothly instead of navigating.
    if (url.pathname === location.pathname && url.hash) {
      const target = url.hash === '#top' ? document.body : document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (target) { e.preventDefault(); closeMenu(); scrollToEl(target); }
      return;
    }
    if (reduced) return;
    e.preventDefault();
    root.classList.add('is-leaving');
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.add('is-covering')));
    setTimeout(() => { location.href = url.href; }, 720);
  });

  /* ------------------------------------------------------------------
     3. Smooth scrolling (wheel only, fine pointers only). Native scroll
        position is kept, so sticky elements and keyboard scrolling work.
     ------------------------------------------------------------------ */
  let smoothTarget = scrollY, smoothCurrent = scrollY, smoothing = false;
  const smoothOn = finePointer && !reduced;
  const maxScroll = () => document.documentElement.scrollHeight - innerHeight;

  function scrollable(el) {
    for (; el && el !== document.body; el = el.parentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight) return true;
    }
    return false;
  }
  function smoothStep() {
    smoothCurrent = lerp(smoothCurrent, smoothTarget, .095);
    if (Math.abs(smoothTarget - smoothCurrent) < .4) { smoothCurrent = smoothTarget; smoothing = false; }
    window.scrollTo(0, smoothCurrent);
    if (smoothing) requestAnimationFrame(smoothStep);
  }
  function smoothTo(y) {
    smoothTarget = clamp(y, 0, maxScroll());
    if (!smoothing) { smoothing = true; smoothCurrent = scrollY; requestAnimationFrame(smoothStep); }
  }
  function scrollToEl(el) {
    const y = el === document.body ? 0 : el.getBoundingClientRect().top + scrollY;
    if (smoothOn) smoothTo(y); else window.scrollTo({ top: y, behavior: reduced ? 'auto' : 'smooth' });
  }
  if (smoothOn) {
    root.classList.add('has-smooth');
    addEventListener('wheel', (e) => {
      if (e.ctrlKey || root.classList.contains('menu-open') || scrollable(e.target)) return;
      e.preventDefault();
      const delta = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      if (!smoothing) smoothTarget = scrollY;
      smoothTo(smoothTarget + delta);
    }, { passive: false });
    addEventListener('scroll', () => { if (!smoothing) smoothTarget = smoothCurrent = scrollY; }, { passive: true });
  }

  /* ------------------------------------------------------------------
     4. Reveal on enter.
     ------------------------------------------------------------------ */
  // A clipped element has no visible area of its own, so [data-clip] is watched through its parent.
  const watched = new Map();
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) if (en.isIntersecting) {
      (watched.get(en.target) || []).forEach(el => el.classList.add('in'));
      io.unobserve(en.target);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
  // Everything in the opening section plays as the intro, wherever it sits on screen.
  const intro = $('main > section:first-of-type');
  $$('[data-anim], [data-reveal], [data-clip]').forEach(el => {
    if (intro && intro.contains(el)) return el.classList.add('in');
    const target = el.hasAttribute('data-clip') ? el.parentElement : el;
    watched.set(target, [...(watched.get(target) || []), el]);
    io.observe(target);
  });

  /* ------------------------------------------------------------------
     5. Scroll-scrubbed text: words light up as you read down the page.
     ------------------------------------------------------------------ */
  const scrubs = $$('[data-scrub]').map(el => {
    const walk = (node) => {
      for (const child of Array.from(node.childNodes)) {
        if (child.nodeType === 3) {
          const frag = document.createDocumentFragment();
          child.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) return frag.append(part);
            const s = document.createElement('span'); s.className = 'sw'; s.textContent = part; frag.append(s);
          });
          child.replaceWith(frag);
        } else if (child.nodeType === 1) walk(child);
      }
    };
    walk(el);
    return { el, words: $$('.sw', el) };
  });

  /* ------------------------------------------------------------------
     6. Scenes: zoom, horizontal track, timeline, stack, parallax, footer.
     ------------------------------------------------------------------ */
  const zooms = $$('[data-zoom]');
  const hscrolls = $$('[data-hscroll]').map(el => ({ el, track: $('[data-track]', el), dist: 0 }));
  const timelines = $$('[data-timeline]').map(el => ({ el, body: $('.fixture-body', el), steps: $$('[data-step]', el) }));
  const stacks = $$('[data-stack]').map(el => $$('.stack-card', el));
  const parallax = $$('[data-parallax]');
  const footer = $('[data-footer]'), mega = $('.footer-mega');
  const header = $('[data-header]');
  const progress = $('[data-progress]');

  function measure() {
    vh = innerHeight; vw = innerWidth;
    for (const h of hscrolls) {
      if (vw <= 900 || reduced) { h.el.style.height = ''; h.dist = 0; continue; }
      h.dist = Math.max(0, h.track.scrollWidth - vw);
      h.el.style.height = (h.dist + vh) + 'px';
    }
  }
  measure();
  addEventListener('resize', () => { measure(); update(true); });
  addEventListener('load', () => { measure(); update(true); });

  let lastY = scrollY, velocity = 0, headerHidden = false;

  function update(force) {
    const y = scrollY;
    const dy = y - lastY; lastY = y;
    velocity = lerp(velocity, dy, .2);

    if (progress) progress.style.transform = `scaleX(${clamp(y / Math.max(1, maxScroll()))})`;

    // Header: hide when scrolling down, show when scrolling up.
    if (header && !root.classList.contains('menu-open')) {
      const hide = y > 240 && dy > 2 ? true : dy < -2 || y < 240 ? false : headerHidden;
      if (hide !== headerHidden) { headerHidden = hide; header.classList.toggle('is-hidden', hide); }
    }
    if (reduced && !force) return;

    for (const z of zooms) {
      const r = z.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      z.style.setProperty('--p', p.toFixed(4));
    }
    for (const h of hscrolls) {
      if (!h.dist) { h.track.style.transform = ''; continue; }
      const r = h.el.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - vh));
      h.track.style.transform = `translate3d(${-p * h.dist}px,0,0)`;
    }
    for (const t of timelines) {
      const r = t.body.getBoundingClientRect();
      const p = clamp((vh * .6 - r.top) / r.height);
      t.el.style.setProperty('--p', p.toFixed(4));
      for (const s of t.steps) s.classList.toggle('on', s.getBoundingClientRect().top < vh * .62);
    }
    for (const cards of stacks) {
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return card.style.setProperty('--s', 1);
        const a = card.getBoundingClientRect(), b = next.getBoundingClientRect();
        const covered = clamp(1 - (b.top - a.top) / a.height);
        card.style.setProperty('--s', (1 - covered * .08).toFixed(4));
      });
    }
    for (const s of scrubs) {
      const r = s.el.getBoundingClientRect();
      const p = clamp((vh * .85 - r.top) / (r.height + vh * .35));
      const lit = Math.round(p * s.words.length);
      s.words.forEach((w, i) => w.classList.toggle('on', i < lit));
    }
    for (const el of parallax) {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) continue;
      const offset = (r.top + r.height / 2 - vh / 2) * parseFloat(el.dataset.parallax);
      el.style.transform = `translate3d(0,${-offset}px,0) scale(1.12)`;
    }
    if (footer && mega) {
      const r = mega.getBoundingClientRect();
      mega.style.setProperty('--fp', clamp((vh - r.top) / (r.height * 1.4)).toFixed(4));
    }
  }

  /* ------------------------------------------------------------------
     7. Marquees: constant drift plus a kick from scroll velocity.
     ------------------------------------------------------------------ */
  const marquees = $$('[data-marquee]').map(el => ({
    el, track: $('.mq-track', el), group: $('.mq-group', el), x: 0,
    dir: el.classList.contains('reverse') ? 1 : -1, speed: parseFloat(el.dataset.speed) || 1, skew: 0,
  }));
  function runMarquees(dt) {
    for (const m of marquees) {
      const w = m.group.offsetWidth; if (!w) continue;
      const boost = Math.min(Math.abs(velocity) * .6, 30);
      const flip = velocity < -0.5 ? -1 : 1;
      m.x += m.dir * flip * (m.speed * .06 * dt + boost);
      if (m.x <= -w) m.x += w; if (m.x > 0) m.x -= w;
      m.skew = lerp(m.skew, clamp(velocity * -.25, -8, 8), .1);
      m.track.style.transform = `translate3d(${m.x}px,0,0) skewX(${m.skew.toFixed(2)}deg)`;
    }
  }

  /* ------------------------------------------------------------------
     8. Cursor, magnetic buttons, tilt cards, image + symbol followers.
     ------------------------------------------------------------------ */
  const mouse = { x: vw / 2, y: vh / 2, px: vw / 2, py: vh / 2 };
  const cursor = $('.cursor');
  const dot = $('.cursor-dot'), ring = $('.cursor-ring'), label = $('[data-cursor-label]');
  const ringPos = { x: mouse.x, y: mouse.y };
  const useCursor = finePointer && !reduced;

  if (useCursor) {
    root.classList.add('has-cursor');
    addEventListener('pointermove', (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
    addEventListener('pointerdown', () => cursor.classList.add('is-down'));
    addEventListener('pointerup', () => cursor.classList.remove('is-down'));
    document.addEventListener('pointerleave', () => cursor.classList.add('is-hidden'));
    document.addEventListener('pointerenter', () => cursor.classList.remove('is-hidden'));
    document.addEventListener('pointerover', (e) => {
      const withLabel = e.target.closest('[data-cursor]');
      const link = e.target.closest('a, button, label, summary, input, textarea');
      cursor.classList.toggle('has-label', !!withLabel);
      cursor.classList.toggle('is-link', !!link && !withLabel);
      if (withLabel) label.textContent = withLabel.dataset.cursor;
    });
  }

  const magnets = useCursor ? $$('[data-magnetic]') : [];
  magnets.forEach(el => {
    const strength = parseFloat(el.dataset.magnetic) || .3;
    el.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      el.style.transition = 'transform .25s cubic-bezier(.16,1,.3,1)';
      el.style.transform = `translate(${x * strength}px, ${y * strength}px)`;
    });
    el.addEventListener('pointerleave', () => {
      el.style.transition = 'transform .9s cubic-bezier(.16,1,.3,1)';
      el.style.transform = '';
    });
  });

  if (useCursor) $$('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty('--mx', x * 100 + '%'); el.style.setProperty('--my', y * 100 + '%');
      el.style.transform = `perspective(1000px) rotateX(${(.5 - y) * 8}deg) rotateY(${(x - .5) * 10}deg)`;
    });
    el.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });

  // Floating portrait over the client list.
  const followers = [];
  const hoverList = $('[data-hover-reveal]');
  const hoverFloat = $('.hover-float');
  if (hoverList && hoverFloat && useCursor) {
    const inner = $('.hf-inner', hoverFloat);
    const imgs = $$('img', inner);
    const f = { el: hoverFloat, x: mouse.x, y: mouse.y, rotEl: inner };
    followers.push(f);
    $$('.hover-row', hoverList).forEach(row => {
      row.addEventListener('pointerenter', () => {
        hoverFloat.classList.add('on');
        imgs.forEach(img => img.classList.toggle('on', img.dataset.src === row.dataset.img));
      });
    });
    hoverList.addEventListener('pointerleave', () => hoverFloat.classList.remove('on'));
  }

  // Sun disc carrying each service symbol.
  const symList = $('[data-symbol-follow]');
  const symFloat = $('.symbol-float');
  if (symList && symFloat && useCursor) {
    const span = $('span', symFloat);
    followers.push({ el: symFloat, x: mouse.x, y: mouse.y, rotEl: span, noCenter: true });
    $$('a[data-symbol]', symList).forEach(a => a.addEventListener('pointerenter', () => {
      span.textContent = a.dataset.symbol; symFloat.classList.add('on');
    }));
    symList.addEventListener('pointerleave', () => symFloat.classList.remove('on'));
  }

  // Hero pill and orbit react gently to the pointer.
  const heroTitle = $('.hero-title');

  /* ------------------------------------------------------------------
     9. Text scramble on nav hover.
     ------------------------------------------------------------------ */
  const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+';
  $$('[data-scramble]').forEach(el => {
    const original = el.textContent; let frame = 0, raf;
    el.addEventListener('pointerenter', () => {
      cancelAnimationFrame(raf); frame = 0;
      const step = () => {
        el.textContent = [...original].map((ch, i) => (ch === ' ' || i < frame / 2) ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]).join('');
        if (frame++ < original.length * 2) raf = requestAnimationFrame(step); else el.textContent = original;
      };
      if (!reduced) step();
    });
  });

  /* ------------------------------------------------------------------
     10. Menu.
     ------------------------------------------------------------------ */
  const menu = $('#site-menu');
  const toggle = $('[data-menu-toggle]');
  let menuTimer;
  function openMenu() {
    clearTimeout(menuTimer);
    const r = toggle.getBoundingClientRect();
    menu.style.setProperty('--mx', r.left + r.width / 2 + 'px');
    menu.style.setProperty('--my', r.top + r.height / 2 + 'px');
    menu.hidden = false;
    root.classList.add('menu-open');
    toggle.setAttribute('aria-expanded', 'true');
    $$('main, footer, .skip').forEach(el => el.inert = true);
    requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
    setTimeout(() => { const first = $('.menu-primary a', menu); if (first) first.focus({ preventScroll: true }); }, 300);
  }
  function closeMenu() {
    if (!menu || menu.hidden) return;
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    $$('main, footer, .skip').forEach(el => el.inert = false);
    menuTimer = setTimeout(() => { menu.hidden = true; root.classList.remove('menu-open'); }, reduced ? 0 : 900);
  }
  if (menu && toggle) {
    toggle.addEventListener('click', () => (menu.hidden || !menu.classList.contains('is-open')) ? openMenu() : (closeMenu(), toggle.focus()));
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { closeMenu(); toggle.focus(); } });
  }

  /* ------------------------------------------------------------------
     11. Main loop.
     ------------------------------------------------------------------ */
  let last = performance.now();
  function loop(now) {
    const dt = Math.min(64, now - last); last = now;
    update();
    if (!reduced) runMarquees(dt);
    if (useCursor) {
      dot.style.transform = `translate3d(${mouse.x}px,${mouse.y}px,0)`;
      ringPos.x = lerp(ringPos.x, mouse.x, .16); ringPos.y = lerp(ringPos.y, mouse.y, .16);
      ring.style.transform = `translate3d(${ringPos.x}px,${ringPos.y}px,0)`;
      for (const f of followers) {
        const px = f.x; f.x = lerp(f.x, mouse.x, .12); f.y = lerp(f.y, mouse.y, .12);
        const rot = clamp((f.x - px) * .6, -14, 14);
        f.el.style.transform = f.noCenter ? `translate3d(${f.x}px,${f.y}px,0)` : `translate3d(${f.x}px,${f.y}px,0) translate(-50%,-50%)`;
        f.rotEl.style.setProperty('--r', rot.toFixed(2) + 'deg');
        if (f.noCenter) f.rotEl.style.rotate = rot.toFixed(2) + 'deg';
      }
      if (heroTitle && scrollY < vh) {
        const nx = mouse.x / vw - .5, ny = mouse.y / vh - .5;
        heroTitle.style.transform = `translate3d(${nx * -14}px,${ny * -10}px,0)`;
      }
    }
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  /* ------------------------------------------------------------------
     12. Project brief: builds a text file the visitor can share.
     ------------------------------------------------------------------ */
  const brief = $('#brief');
  if (brief) {
    const status = $('#brief-status');
    const requested = new URLSearchParams(location.search).get('service');
    const match = Array.from(brief.elements.interest).find(o => o.dataset.service === requested);
    if (match) match.checked = true;

    brief.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!brief.reportValidity()) return;
      const data = new FormData(brief);
      const content = [
        'SURYA SPORTS MEDIA — PROJECT BRIEF',
        'Name or brand: ' + data.get('name').trim(),
        'Service: ' + data.get('interest'),
        'Goal: ' + data.get('goal').trim(),
      ].join('\n\n');
      const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url; link.download = 'surya-project-brief.txt';
      document.body.append(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      status.textContent = 'Your brief is ready to share.';
    });
  }
})();
