import { services } from './services.mjs';

export const serviceUrl = (service) => '/services/' + service.slug + '/';
const brand = '<a class="brand" href="/" aria-label="Surya Sports Media home"><img src="/assets/surya-ads-logo.svg" width="34" height="34" alt=""><span>surya<span>sports media</span></span></a>';
const serviceLinks = (active) => services.map(service => `<a href="${serviceUrl(service)}"${active === service ? ' aria-current="page"' : ''}>${service.name}</a>`).join('');
const sections = [
  ['/', 'Home'], ['/services/', 'Services'], ['/approach/', 'Approach'],
  ['/about/', 'About'], ['/clients/', 'Clients'], ['/contact/', 'Contact'],
];

function sectionLinks(links, active, arrows = false) {
  const current = active === undefined ? '/' :
    typeof active === 'string' ? '/' + active + '/' : '/services/';
  return links.map(([url, label]) => {
    const state = url === current ? (typeof active === 'object' ? ' aria-current="location"' : ' aria-current="page"') : '';
    const arrow = arrows ? ' <span aria-hidden="true">↗</span>' : '';
    return `<a href="${url}"${state}>${label}${arrow}</a>`;
  }).join('');
}

const header = (active) => `
<header class="header-wrap">
  <div class="shell header">
    ${brand}
    <nav aria-label="Main navigation">
      ${sectionLinks(sections.slice(1), active)}
      <button type="button" class="menu-trigger" aria-haspopup="dialog" aria-controls="site-menu" hidden>Menu <span aria-hidden="true">+</span></button>
    </nav>
  </div>
</header>
<dialog id="site-menu" class="site-menu" aria-label="Site menu">
  <div class="shell menu-inner">
    <div class="menu-top">${brand}<form method="dialog"><button class="button outline" autofocus>Close <span aria-hidden="true">×</span></button></form></div>
    <div class="menu-content">
      <nav class="menu-primary" aria-label="Site sections">
        ${sectionLinks(sections, active, true)}
      </nav>
      <nav class="menu-services" aria-label="Service pages">${serviceLinks(active)}</nav>
    </div>
  </div>
</dialog>`;
const footer = (active) => `
<footer>
  <div class="shell footer">
    <a class="footer-cta" href="/contact/" data-reveal>Start a project <span aria-hidden="true">↗</span></a>
    ${brand}<nav aria-label="Footer navigation">${sectionLinks(sections, active)}</nav><a href="#top">Back to top ↑</a>
  </div>
</footer>`;

export function page(title, description, content, active) {
  return `<!doctype html>
<html lang="en" id="top">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="${description}"><meta name="theme-color" content="#e3ead4">
<title>${title} | Surya Sports Media</title>
<link rel="icon" href="/assets/surya-ads-logo.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,700&family=IBM+Plex+Mono:wght@500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css"><script src="/site.js" defer></script>
</head>
<body><a class="skip" href="#main">Skip to content</a>${header(active)}<main id="main">${content}</main>${footer(active)}</body></html>`;
}

