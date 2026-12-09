import { services, serviceUrl, pad } from './content/services.mjs';

/* ---------- Text helpers (split server-side so there is no flash before JS runs) ---------- */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Each character rises out of a mask. Screen readers get the plain text. */
export function chars(text, start = 0) {
  let i = start;
  const inner = [...text].map(ch => ch === ' '
    ? '<span class="c sp"> </span>'
    : `<span class="c" style="--i:${i++}">${esc(ch)}</span>`).join('');
  return `<span class="sr-only">${esc(text)}</span><span class="chars" aria-hidden="true">${inner}</span>`;
}

/** Each word rises out of a mask. Real text, so it stays readable to assistive tech. */
export function words(text, start = 0) {
  return text.split(' ').map((word, n) =>
    `<span class="w"><span class="wi" style="--i:${start + n}">${word}</span></span>`).join(' ');
}

export const arrow = '<svg class="ico-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 18 18 6M8 6h10v10" fill="none" stroke="currentColor" stroke-width="2"/></svg>';

/** The Surya sun, drawn from the logo's eight blades. */
export const sun = (cls = '') => `<svg class="sun ${cls}" viewBox="-32 -32 64 64" aria-hidden="true"><circle r="5.6" fill="none" stroke="currentColor" stroke-width="3"/>${
  [0, 45, 90, 135, 180, 225, 270, 315].map(r => `<path transform="rotate(${r})" d="M-2.9-9.2 1.5-9.6 5.6-19.8-0.4-21.4z" fill="currentColor"/>`).join('')}</svg>`;

/** Circular rotating text badge. */
export function badge(text, id, center = sun('badge-sun')) {
  return `<span class="badge" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="${id}" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"/></defs><text><textPath href="#${id}">${text}</textPath></text></svg>${center}</span>`;
}

export function marquee(items, { reverse = false, outline = false, speed = 1 } = {}) {
  const run = items.map((t, i) => `<span class="mq-item${outline && i % 2 ? ' outline' : ''}">${t}</span>${sun('mq-sun')}`).join('');
  return `<div class="marquee${reverse ? ' reverse' : ''}" data-marquee data-speed="${speed}" aria-hidden="true"><div class="mq-track"><div class="mq-group">${run}</div><div class="mq-group">${run}</div></div></div>`;
}

/* ---------- Chrome ---------- */

const sections = [
  ['/', 'Home'], ['/services/', 'Services'], ['/approach/', 'Approach'],
  ['/about/', 'About'], ['/clients/', 'Clients'], ['/contact/', 'Contact'],
];

const brand = `<a class="brand" href="/" aria-label="Surya Sports Media home" data-magnetic="0.25">
  <span class="brand-mark">${sun()}</span><span class="brand-word">Surya<small>Sports Media</small></span></a>`;

function currentUrl(active) {
  if (active === undefined) return '/';
  return typeof active === 'string' ? '/' + active + '/' : '/services/';
}

const header = (active) => `
<header class="site-header" data-header>
  ${brand}
  <nav class="nav" aria-label="Main navigation">
    ${sections.slice(1, 5).map(([url, label]) => `<a href="${url}"${url === currentUrl(active) ? ' aria-current="page"' : ''} data-scramble>${label}</a>`).join('')}
  </nav>
  <div class="header-actions">
    <a class="pill-link" href="/contact/" data-magnetic="0.3"><span>Start a project</span></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-menu" data-menu-toggle data-magnetic="0.35">
      <span class="menu-btn-label"><span>Menu</span><span>Close</span></span><span class="menu-btn-lines" aria-hidden="true"><i></i><i></i></span>
    </button>
  </div>
</header>
<div class="menu" id="site-menu" aria-label="Site menu" hidden>
  <div class="menu-bg" aria-hidden="true"></div>
  <div class="menu-inner">
    <nav class="menu-primary" aria-label="Site sections">
      ${sections.map(([url, label], i) => `<a href="${url}" style="--i:${i}"${url === currentUrl(active) ? ' aria-current="page"' : ''}><span class="menu-num">${pad(i + 1)}</span><span class="menu-word"><span>${label}</span><span aria-hidden="true">${label}</span></span></a>`).join('')}
    </nav>
    <div class="menu-side">
      <p class="label">Services</p>
      <nav class="menu-services" aria-label="Service pages">${services.map((s, i) => `<a href="${serviceUrl(s)}" style="--i:${i}"${active === s ? ' aria-current="page"' : ''}>${s.name}</a>`).join('')}</nav>
      <a class="menu-cta" href="/contact/">Tell us your game plan ${arrow}</a>
    </div>
  </div>
</div>`;

const footer = (active) => `
<footer class="footer" data-footer>
  <div class="footer-cta">
    <p class="label">Next fixture?</p>
    <h2 class="footer-title" data-anim>${words("Let's own")}<br><em>${words('the season.', 2)}</em></h2>
    <a class="orb" href="/contact/" data-magnetic="0.45" data-cursor="Let's go"><span class="orb-inner">Start a<br>project ${arrow}</span></a>
  </div>
  <div class="footer-grid">
    <div><p class="label">Sitemap</p><nav aria-label="Footer navigation">${sections.map(([url, label]) => `<a href="${url}" data-scramble>${label}</a>`).join('')}</nav></div>
    <div><p class="label">Services</p><nav aria-label="Footer services">${services.map(s => `<a href="${serviceUrl(s)}">${s.name}</a>`).join('')}</nav></div>
    <div class="footer-note"><p class="label">Surya Sports Media</p><p>Independent cricket marketing agency. Matchday content and paid campaigns for the people who cover, organise, and sponsor the game.</p><a class="to-top" href="#top" data-magnetic="0.3">Back to top ↑</a></div>
  </div>
  <div class="footer-mega" aria-hidden="true">${[...'SURYA'].map((c, i) => `<span style="--i:${i}">${c}</span>`).join('')}</div>
  <div class="footer-base"><span>© ${new Date().getFullYear()} Surya Sports Media</span><span>Built for match day</span></div>
</footer>`;

export function page({ title, description, content, active, bodyClass = '' }) {
  return `<!doctype html>
<html lang="en" id="top">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} | Surya Sports Media</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0b0f0c">
<meta property="og:title" content="${esc(title)} | Surya Sports Media"><meta property="og:description" content="${esc(description)}"><meta property="og:image" content="/assets/cricket-batter.webp">
<link rel="icon" href="/assets/surya-ads-logo.svg" type="image/svg+xml">
<script>(function(d){d.classList.add('js');if(matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('reduced');return}try{if(!sessionStorage.getItem('ssm-seen'))d.classList.add('first-visit')}catch(e){}})(document.documentElement)</script>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;800;900&family=Instrument+Serif:ital@0;1&family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/main.css">
<script src="/main.js" defer></script>
</head>
<body class="${bodyClass}">
<a class="skip" href="#main">Skip to content</a>
<div class="preloader" aria-hidden="true">
  <div class="pl-sun">${sun()}</div>
  <div class="pl-count"><span data-count>000</span></div>
  <div class="pl-words"><span>Previews</span><span>Matchday</span><span>Paid media</span><span>Own the innings</span></div>
  <div class="pl-bar"><i data-bar></i></div>
</div>
<div class="curtain" aria-hidden="true"><div class="curtain-sun">${sun()}</div></div>
<div class="grain" aria-hidden="true"></div>
<div class="progress" aria-hidden="true"><i data-progress></i></div>
<div class="cursor" aria-hidden="true"><div class="cursor-dot"></div><div class="cursor-ring"><span data-cursor-label></span></div></div>
${header(active)}
<main id="main">${content}</main>
${footer(active)}
</body></html>`;
}
