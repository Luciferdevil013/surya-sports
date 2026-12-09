import { page, chars, words, arrow, sun, badge, marquee } from '../layout.mjs';
import { services, serviceUrl, pad } from '../content/services.mjs';
import { clientRows, fixtureTimeline } from './shared.mjs';

const hero = `
<section class="hero" aria-labelledby="home-title">
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="hero-meta">
    <p class="label" data-anim><span class="dot"></span>Cricket marketing agency</p>
    <p class="label hide-sm" data-anim>Content / Campaigns / Paid media</p>
    <p class="label hide-sm" data-anim>Season-long coverage</p>
  </div>
  <h1 class="hero-title" id="home-title" data-anim>
    <span class="hl">${chars('Own')}<span class="hero-pill" data-tilt><img src="/assets/cricket-batter.webp" alt="" width="1200" height="1500" fetchpriority="high"></span>${chars('the', 3)}</span>
    <span class="hl hl-2"><span class="hero-sunpill" aria-hidden="true">${sun()}</span><em class="serif">${chars('innings.', 5)}</em></span>
  </h1>
  <div class="hero-foot">
    <p class="hero-lede" data-anim>${words('Cricket content, matchday campaigns, and paid media for brands that want to reach fans throughout the season.')}</p>
    <a class="btn btn-sun" href="/services/" data-magnetic="0.3" data-anim><span>Explore services</span>${arrow}</a>
    <a class="scroll-badge" href="#feature" aria-label="Scroll to content" data-anim>${badge('SCROLL TO EXPLORE • OWN THE INNINGS • ', 'badge-hero')}</a>
  </div>
</section>`;

const zoom = `
<section class="zoom" id="feature" data-zoom aria-labelledby="feature-title">
  <div class="zoom-sticky">
    <figure class="zoom-frame"><img src="/assets/cricket-ground.webp" alt="Cricket ground under floodlights at dusk" width="1800" height="1200" loading="lazy"></figure>
    <div class="zoom-copy">
      <p class="label">Matchday coverage</p>
      <h2 id="feature-title" class="display">Built for<br><em>match day.</em></h2>
      <p class="zoom-text">Preview the fixture with short reels and match cards. Keep fans up to date with toss and lineup posts, then recap the match.</p>
      <a class="btn btn-ghost" href="/services/cricket-tipster/" data-magnetic="0.3"><span>Explore cricket content</span>${arrow}</a>
    </div>
  </div>
</section>`;

const marquees = `
<section class="mq-section" aria-label="What we cover">
  ${marquee(['Cricket content', 'Matchday campaigns', 'Paid media', 'Esports', 'Telegram growth', 'Social creative'], { outline: true })}
  ${marquee(['Previews', 'Toss & lineups', 'Recaps', 'Meta Ads', 'Paid Search', 'Reporting'], { reverse: true, speed: 0.8 })}
</section>`;

const manifesto = `
<section class="manifesto" aria-label="About Surya Sports Media">
  <p class="label"><span class="dot"></span>Who we are</p>
  <p class="scrub" data-scrub>We’re an independent cricket marketing agency. We plan matchday content and paid campaigns for the people who <em>cover</em>, <em>organise</em>, and <em>sponsor</em> the game.</p>
  <a class="link-line" href="/about/">More about us ${arrow}</a>
</section>`;

const planning = `
<section class="light planning" aria-labelledby="home-projects">
  <div class="section-head">
    <p class="label">Start here</p>
    <h2 id="home-projects" class="display" data-anim>${words('What are you planning?')}</h2>
  </div>
  <div class="cards">
    ${[
      ['A cricket content series', 'Build a schedule for reels, fixture cards, and match updates.', '/services/cricket-tipster/', 'Explore cricket content'],
      ['A tournament launch', 'Plan announcements, registration campaigns, and matchday coverage.', '/services/meta-ads/', 'Explore paid social'],
      ['A campaign review', 'Find out what drove results and decide what to test next.', '/services/performance-reporting/', 'Explore reporting'],
    ].map(([h, p, url, cta], i) => `
    <a class="card" href="${url}" data-tilt data-reveal style="--d:${i}">
      <span class="card-num">${pad(i + 1)}</span>
      <h3>${h}</h3><p>${p}</p>
      <span class="card-cta">${cta} ${arrow}</span>
    </a>`).join('')}
  </div>
</section>`;

const servicesTrack = `
<section class="hscroll" data-hscroll aria-labelledby="home-services-title">
  <div class="hscroll-sticky">
   <div class="hscroll-row" data-track>
    <div class="hscroll-head">
      <p class="label">Services / ${pad(services.length)}</p>
      <h2 id="home-services-title" class="display">Every<br><em>format.</em></h2>
      <p class="hscroll-hint hide-sm">Keep scrolling ${arrow}</p>
    </div>
    <ul class="hscroll-track">
      ${services.map((s, i) => `
      <li><a class="svc-card" href="${serviceUrl(s)}" data-cursor="Open">
        <span class="svc-top"><span class="svc-num">${pad(i + 1)}</span><span class="svc-sym" aria-hidden="true">${s.symbol}</span></span>
        <span class="svc-channel">${s.channel}</span>
        <span class="svc-name">${s.name}</span>
        <span class="svc-intro">${s.intro}</span>
        <span class="svc-arrow">${arrow}</span>
      </a></li>`).join('')}
      <li><a class="svc-card svc-all" href="/services/" data-cursor="All">
        <span class="svc-name">All<br>services</span><span class="svc-arrow">${arrow}</span>
      </a></li>
    </ul>
   </div>
  </div>
</section>`;

const clients = `
<section class="clients-teaser" aria-labelledby="clients-title">
  <div class="section-head">
    <p class="label">Clients</p>
    <h2 id="clients-title" class="display" data-anim>${words('Who we work with')}</h2>
  </div>
  ${clientRows}
  <a class="link-line" href="/clients/">See all clients ${arrow}</a>
</section>`;

const content = hero + zoom + marquees + manifesto + planning + servicesTrack + fixtureTimeline('home') + clients;

export const renderHome = () => page({
  title: 'Cricket marketing and paid media',
  description: 'Cricket content, matchday campaigns, paid media, and cricket betting ad enquiries for eligible markets.',
  content,
  bodyClass: 'is-home',
});
