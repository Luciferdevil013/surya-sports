import { services } from '../services.mjs';
import { page, serviceUrl } from '../layout.mjs';

const roster = services.map(service => `
  <li class="service-row" data-reveal>
    <a href="${serviceUrl(service)}">
      <span class="service-symbol" aria-hidden="true">${service.symbol}</span>
      <span class="service-channel">${service.channel}</span>
      <span class="service-name">${service.name}</span>
      <span class="service-summary">${service.intro}</span>
      <span class="service-arrow" aria-hidden="true">↗</span>
    </a>
  </li>`).join('');

const homepage = `
<section class="masthead" aria-labelledby="home-title">
  <div class="shell masthead-inner">
    <div class="masthead-copy">
      <p class="label masthead-label">Independent digital marketing agency</p>
      <h1 id="home-title">
        <span class="masthead-line"><span>Make the</span></span>
        <span class="masthead-line"><span>game <em>move.</em></span></span>
      </h1>
      <div class="masthead-bottom">
        <p>Paid media, cricket content, and social campaigns for sports, fitness, and gaming brands.</p>
        <a class="button solid masthead-link" href="#services">Explore services <span aria-hidden="true">↓</span></a>
      </div>
    </div>
    <figure class="masthead-media">
      <img class="masthead-photo" src="/assets/blue-track.webp" alt="Athlete sprinting on a blue track" width="1200" height="1500" fetchpriority="high">
    </figure>
  </div>
</section>
<section class="campaign-feature" aria-labelledby="feature-title">
  <div class="shell feature-intro" data-reveal>
    <h2 id="feature-title">Built for<br>match day.</h2>
    <p>From preseason planning to the final whistle, we help brands show up where fans are already paying attention.</p>
  </div>
  <figure class="shell feature-frame">
    <img src="/assets/track-editorial.webp" alt="" width="1800" height="1200" loading="lazy">
  </figure>
</section>
<section class="shell section" id="services">
  <div class="section-head" data-reveal>
    <div><p class="label">Capabilities</p><h2>What we do.</h2></div>
    <p>Find help with reaching new customers, building campaign creative, and measuring results.</p>
  </div>
  <ul class="service-roster">${roster}</ul>
</section>
<section class="approach-band" id="approach">
  <div class="shell section approach editorial">
    <div class="editorial-copy" data-reveal>
      <p class="label">Our approach</p><h2>How we work.</h2>
    </div>
      <ol class="steps" data-reveal><li><h3>Agree on the target</h3><p>Set the audience, offer, and outcome before spending on media.</p></li><li><h3>Test in market</h3><p>Try distinct creative angles and see which ones drive action.</p></li><li><h3>Refine the campaign</h3><p>Use the results to decide what to improve, scale, or pause.</p></li></ol>
  </div>
</section>
<section class="shell section contact" id="contact" aria-labelledby="brief-title">
  <div class="brief-panel">
    <div class="brief-intro">
      <p class="label">Project brief</p>
      <h2 id="brief-title">Tell us your<br><em>game plan.</em></h2>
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
</section>`;

export const renderHome = () => page('Digital marketing for competitive brands', 'Paid media, cricket tipster content, gaming platform promotion, and esports campaigns.', homepage);
