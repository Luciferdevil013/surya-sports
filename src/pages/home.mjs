import { page } from '../layout.mjs';
import { serviceGrid } from './service-grid.mjs';

const homepage = `
<section class="masthead" aria-labelledby="home-title">
  <div class="shell masthead-inner">
    <div class="masthead-copy">
      <p class="label masthead-label">Cricket marketing agency</p>
      <h1 id="home-title">
        <span class="masthead-line"><span>Own the</span></span>
        <span class="masthead-line"><span><em>innings.</em></span></span>
      </h1>
      <div class="masthead-bottom">
        <p>Cricket content, matchday campaigns, and paid media for brands that want to reach fans throughout the season.</p>
        <a class="button solid masthead-link" href="/services/">Explore services <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <figure class="masthead-media">
      <img class="masthead-photo" src="/assets/cricket-batter.webp" alt="Cricket batter playing a front-foot drive under stadium lights" width="1200" height="1500" fetchpriority="high">
    </figure>
  </div>
</section>
<section class="campaign-feature" aria-labelledby="feature-title">
  <div class="shell feature-intro" data-reveal>
    <h2 id="feature-title">Built for<br>match day.</h2>
    <div>
      <p>Preview the fixture with short reels and match cards. Keep fans up to date with toss and lineup posts, then recap the match.</p>
      <a class="button outline feature-link" href="/services/cricket-tipster/">Explore cricket content <span aria-hidden="true">↗</span></a>
    </div>
  </div>
  <figure class="shell feature-frame">
    <img src="/assets/cricket-ground.webp" alt="Cricket ground under floodlights at dusk" width="1800" height="1200" loading="lazy">
  </figure>
</section>
<section class="tinted" aria-labelledby="home-projects">
  <div class="shell section planning-section">
    <h2 id="home-projects">What are you planning?</h2>
    <div class="deliverable-grid">
      <article><h3>A cricket content series</h3><p>Build a schedule for reels, fixture cards, and match updates.</p><a href="/services/cricket-tipster/">Explore cricket content ↗</a></article>
      <article><h3>A tournament launch</h3><p>Plan announcements, registration campaigns, and matchday coverage.</p><a href="/services/meta-ads/">Explore paid social ↗</a></article>
      <article><h3>A campaign review</h3><p>Find out what drove results and decide what to test next.</p><a href="/services/performance-reporting/">Explore reporting ↗</a></article>
    </div>
  </div>
</section>
<section class="shell section" id="services" aria-labelledby="home-services-title">
  <div class="section-head"><h2 id="home-services-title">Services</h2></div>
  ${serviceGrid}
</section>`;

export const renderHome = () => page('Cricket marketing and paid media', 'Cricket content, matchday campaigns, paid media, and cricket betting ad enquiries for eligible markets.', homepage);
