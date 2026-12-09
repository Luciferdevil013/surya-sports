import { words, arrow, chars } from '../layout.mjs';
import { pad } from '../content/services.mjs';

export const clients = [
  { name: 'Malik Mumbai', img: '/assets/malik-mumbai.webp', role: 'Cricket channel' },
  { name: 'Vipin Singh', img: '/assets/vipin-singh.webp', role: 'Cricket creator' },
];

/** Big hover list: a floating portrait follows the cursor over each row. */
export const clientRows = `
<ul class="hover-list" data-hover-reveal>
  ${clients.map((c, i) => `
  <li class="hover-row" data-img="${c.img}" data-reveal style="--d:${i}">
    <span class="hr-num">${pad(i + 1)}</span>
    <span class="hr-name">${c.name}</span>
    <img class="hr-thumb" src="${c.img}" alt="" width="640" height="640" loading="lazy">
  </li>`).join('')}
</ul>
<div class="hover-float" aria-hidden="true"><div class="hf-inner">${clients.map(c => `<img src="${c.img}" alt="" data-src="${c.img}" loading="lazy">`).join('')}</div></div>`;

const steps = [
  ['Before the toss', 'Publish a match card and a preview reel covering recent form, pitch conditions, and player matchups.'],
  ['On match day', 'Share the toss result and confirmed lineups through Stories and a Telegram update.'],
  ['After the final over', 'Post a recap, then compare views and engagement across formats to plan coverage for the next fixture.'],
];

/** A fixture, start to finish: a pitch line that fills as you scroll. */
export function fixtureTimeline(id) {
  return `
<section class="fixture" data-timeline aria-labelledby="fixture-${id}">
  <div class="fixture-head">
    <p class="label">Example campaign</p>
    <h2 id="fixture-${id}" class="display" data-anim>${words('A fixture,')}<br><em>${words('start to finish.', 2)}</em></h2>
    <a class="btn btn-ghost" href="/services/cricket-tipster/" data-magnetic="0.3"><span>Explore cricket content</span>${arrow}</a>
  </div>
  <div class="fixture-body">
  <span class="fixture-line" aria-hidden="true"><i></i></span>
  <ol class="fixture-steps">
    ${steps.map(([h, p], i) => `
    <li class="fixture-step" data-step>
      <span class="fixture-ball" aria-hidden="true"></span>
      <span class="fixture-num">${pad(i + 1)}</span>
      <h3>${h}</h3><p>${p}</p>
    </li>`).join('')}
  </ol>
  </div>
</section>`;
}

/** Interior page hero: huge split title with an optional kicker and lede. */
export function pageHero({ kicker, title, em, lede, id = 'page-title', aside = '' }) {
  return `
<section class="page-hero" aria-labelledby="${id}">
  <div class="hero-glow" aria-hidden="true"></div>
  <p class="label" data-anim><span class="dot"></span>${kicker}</p>
  <h1 class="page-title" id="${id}" data-anim>
    <span class="hl">${chars(title)}</span>${em ? `<span class="hl"><em class="serif">${chars(em, title.length)}</em></span>` : ''}
  </h1>
  <div class="page-hero-foot">${lede ? `<p class="hero-lede" data-anim>${words(lede)}</p>` : ''}${aside}</div>
</section>`;
}

/** Stacking sticky cards: each one pins and the earlier ones shrink back. */
export function stack(items, { light = false } = {}) {
  return `<div class="stack${light ? ' stack-light' : ''}" data-stack>${items.map(([h, p], i) => `
  <article class="stack-card" style="--n:${i}">
    <span class="stack-num">${pad(i + 1)}</span>
    <div><h3>${h}</h3><p>${p}</p></div>
  </article>`).join('')}</div>`;
}
