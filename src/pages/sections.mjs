import { services } from '../services.mjs';
import { page } from '../layout.mjs';
import { serviceGrid } from './service-grid.mjs';

export const sectionPages = [
  { slug: 'services', title: 'Services', description: 'Explore cricket content, paid media, social campaigns, and reporting.', content: `
<section class="shell section" id="services">
  <div class="section-head" data-reveal>
    <h1>Services</h1>
    <p>Find help with reaching new customers, building campaign creative, and measuring results.</p>
  </div>
  ${serviceGrid}
</section>
<section class="tinted" aria-labelledby="choose-service">
  <div class="shell section planning-section">
    <h2 id="choose-service">Find your starting point</h2>
    <div class="deliverable-grid">
      <article><h3>Cover a fixture</h3><p>Build a publishing plan around a match or a full series.</p><a href="/services/cricket-tipster/">Cricket content ↗</a></article>
      <article><h3>Fill an event</h3><p>Reach new audiences and test which messages drive registrations.</p><a href="/services/meta-ads/">Meta Ads ↗</a></article>
      <article><h3>Improve a live campaign</h3><p>Review which placements and creative are producing the actions you need.</p><a href="/services/performance-reporting/">Performance reporting ↗</a></article>
    </div>
  </div>
</section>` },
  { slug: 'approach', title: 'Approach', description: 'See how Surya Sports Media plans, tests, and improves campaigns.', content: `
<section class="approach-band" id="approach">
  <div class="shell section approach editorial">
    <div class="editorial-copy" data-reveal>
      <h1>Our approach</h1>
    </div>
      <ol class="steps" data-reveal><li><h3>Agree on the target</h3><p>Set the audience, offer, and outcome before spending on media.</p></li><li><h3>Test in market</h3><p>Try distinct creative angles and see which ones drive action.</p></li><li><h3>Refine the campaign</h3><p>Use the results to decide what to improve, scale, or pause.</p></li></ol>
  </div>
</section>
<section class="shell section planning-section" aria-labelledby="decisions-title">
  <h2 id="decisions-title">What we decide together</h2>
  <div class="deliverable-grid">
    <article><h3>Before launch</h3><p>Agree on fixture dates, the audience, available assets, and who signs off on creative.</p></article>
    <article><h3>During the campaign</h3><p>Compare performance by placement and creative. Decide what to keep running and what needs another test.</p></article>
    <article><h3>After the review</h3><p>Use the results to decide what to carry into the next fixture, event, or campaign.</p></article>
  </div>
  <a class="button outline" href="/contact/">Build your brief <span aria-hidden="true">↗</span></a>
</section>` },
  { slug: 'about', title: 'About', description: 'Meet Surya Sports Media, an independent cricket marketing agency.', content: `
<section class="shell section about-hero" aria-labelledby="about-title">
  <div class="about-copy">
    <p class="label">Surya Sports Media</p>
    <h1 id="about-title">About us</h1>
    <p class="about-lede">We’re an independent cricket marketing agency. We plan matchday content and paid campaigns for the people who cover, organise, and sponsor the game.</p>
    <a class="button solid" href="/approach/">See how we work <span aria-hidden="true">↗</span></a>
  </div>
  <img src="/assets/cricket-ground.webp" alt="A cricket ground under floodlights at dusk" width="1800" height="1200" fetchpriority="high">
</section>
<section class="tinted" aria-labelledby="audience-title">
  <div class="shell section">
    <div class="section-head"><h2 id="audience-title">Who we help</h2></div>
    <div class="deliverable-grid">
      <article><h3>Cricket creators</h3><p>Build a regular schedule of match previews, short reels, and posts that give followers a reason to come back for the next fixture.</p></article>
      <article><h3>Publishers and communities</h3><p>Plan match coverage across social channels and Telegram, from team news to post-match discussion.</p></article>
      <article><h3>Sports brands and organisers</h3><p>Promote a tournament, attract registrations, or plan sponsor placements around fixtures and highlights.</p></article>
    </div>
  </div>
</section>
<section class="shell section approach about-example" aria-labelledby="campaign-title">
  <div class="about-copy">
    <p class="label">Example campaign</p>
    <h2 id="campaign-title">A fixture, start to finish</h2>
    <a class="button outline" href="/services/cricket-tipster/">Explore cricket content <span aria-hidden="true">↗</span></a>
  </div>
  <ol class="steps">
    <li><h3>Before the toss</h3><p>Publish a match card and a preview reel covering recent form, pitch conditions, and player matchups.</p></li>
    <li><h3>On match day</h3><p>Share the toss result and confirmed lineups through Stories and a Telegram update.</p></li>
    <li><h3>After the final over</h3><p>Post a recap, then compare views and engagement across formats to plan coverage for the next fixture.</p></li>
  </ol>
</section>
<section class="tinted" aria-labelledby="clients-link-title">
  <div class="shell section about-client-link">
    <h2 id="clients-link-title">Meet our clients</h2>
    <a class="button outline" href="/clients/">View clients <span aria-hidden="true">↗</span></a>
  </div>
</section>
<section class="shell section approach planning-section" aria-labelledby="planning-title">
  <h2 id="planning-title">Built around the fixture list</h2>
  <div><p>A single match might call for one preview and a recap. A tournament needs repeatable formats, a publishing calendar, and room for late fixture or lineup changes.</p><p>Tell us what you’re covering and which assets you have. We can use that to scope the formats and channels your team can support.</p></div>
</section>` },
  { slug: 'clients', title: 'Clients', description: 'See who works with Surya Sports Media.', content: `
<section class="clients-band" id="clients" aria-labelledby="clients-title">
  <div class="shell section">
    <div class="section-head" data-reveal><h1 id="clients-title">Who we work with</h1></div>
    <ul class="client-list" data-reveal>
      <li>
        <img src="/assets/malik-mumbai.webp" alt="" width="640" height="640" loading="lazy">
        <span>Malik Mumbai</span>
      </li>
      <li>
        <img src="/assets/vipin-singh.webp" alt="" width="640" height="640" loading="lazy">
        <span>Vipin Singh</span>
      </li>
    </ul>
  </div>
</section>
<section class="shell section approach planning-section" aria-labelledby="client-projects">
  <h2 id="client-projects">What we can help you build</h2>
  <div>
    <p><strong>For a cricket channel</strong> Plan preview videos, regular match updates, and post-match discussion around a series.</p>
    <p><strong>For an event or sponsor</strong> Plan registration posts, creator briefs, and matchday placements around a tournament.</p>
    <a class="button outline" href="/contact/">Tell us about your project <span aria-hidden="true">↗</span></a>
  </div>
</section>` },
  { slug: 'contact', title: 'Contact', description: 'Create a downloadable project brief for Surya Sports Media.', content: `
<section class="shell section contact" id="contact" aria-labelledby="brief-title">
  <div class="brief-panel">
    <div class="brief-intro">
      <p class="label">Contact</p>
      <h1 id="brief-title">Tell us your<br><em>game plan.</em></h1>
      <p>Pick a service and tell us what you want to achieve. You’ll get a short brief you can share with Surya Sports Media.</p>
    </div>
    <form id="brief" class="brief-form">
      <fieldset class="brief-services">
        <legend>What do you need?</legend>
        <div class="brief-options">
          ${services.map(service => `<label class="brief-choice"><input type="radio" name="interest" value="${service.name}" data-service="${service.slug}" required><span>${service.name}</span></label>`).join('')}
          <label class="brief-choice"><input type="radio" name="interest" value="Multiple services"><span>Multiple services</span></label>
        </div>
      </fieldset>
      <div class="brief-field">
        <label for="name">Name or brand</label>
        <input id="name" name="name" autocomplete="organization" required maxlength="100">
      </div>
      <div class="brief-field">
        <label for="goal">What’s your goal?</label>
        <textarea id="goal" name="goal" rows="3" required maxlength="1500"></textarea>
      </div>
      <button class="button solid" type="submit">Download project brief</button>
      <p id="brief-status" role="status"></p>
    </form>
  </div>
</section>
<section class="tinted" aria-labelledby="brief-checklist">
  <div class="shell section approach planning-section">
    <div>
      <h2 id="brief-checklist">What to include</h2>
      <ul class="brief-checklist"><li>Your next fixture, launch, or campaign dates</li><li>The audience and channels you want to reach</li><li>Links to existing profiles, creative, or landing pages</li><li>The result you want and your budget range, if known</li></ul>
    </div>
    <div>
      <h3>What happens when I download it?</h3>
      <p>The form saves a text file on your device that you can review and share.</p>
      <a class="button outline" href="/services/">Compare services <span aria-hidden="true">↗</span></a>
    </div>
  </div>
</section>` },
];

export const renderSection = ({ slug, title, description, content }) =>
  page(title, description, content, slug);
