import { page, words, arrow, sun, badge, marquee } from '../layout.mjs';
import { services, serviceUrl, pad } from '../content/services.mjs';
import { clientRows, fixtureTimeline, pageHero, stack } from './shared.mjs';

const startingPoints = (title, id) => `
<section class="light planning" aria-labelledby="${id}">
  <div class="section-head"><p class="label">Start here</p><h2 id="${id}" class="display" data-anim>${words(title)}</h2></div>
  <div class="cards">
    ${[
      ['Cover a fixture', 'Build a publishing plan around a match or a full series.', '/services/cricket-tipster/', 'Cricket content'],
      ['Fill an event', 'Reach new audiences and test which messages drive registrations.', '/services/meta-ads/', 'Meta Ads'],
      ['Improve a live campaign', 'Review which placements and creative are producing the actions you need.', '/services/performance-reporting/', 'Performance reporting'],
    ].map(([h, p, url, cta], i) => `
    <a class="card" href="${url}" data-tilt data-reveal style="--d:${i}"><span class="card-num">${pad(i + 1)}</span><h3>${h}</h3><p>${p}</p><span class="card-cta">${cta} ${arrow}</span></a>`).join('')}
  </div>
</section>`;

/** Full service index: rows expand on hover, a sun disc carrying the symbol follows the cursor. */
const serviceIndex = `
<section class="svc-index" aria-label="All services">
  <ul class="svc-list" data-symbol-follow>
    ${services.map((s, i) => `
    <li data-reveal style="--d:${i % 3}">
      <a href="${serviceUrl(s)}" data-symbol="${s.symbol}" data-cursor="Open">
        <span class="sl-num">${pad(i + 1)}</span>
        <span class="sl-name"><span>${s.name}</span><span aria-hidden="true">${s.name}</span></span>
        <span class="sl-channel">${s.channel}</span>
        <span class="sl-intro">${s.intro}</span>
        <span class="sl-arrow">${arrow}</span>
      </a>
    </li>`).join('')}
  </ul>
  <div class="symbol-float" aria-hidden="true"><span></span></div>
</section>`;

export const sectionPages = [
  {
    slug: 'services', title: 'Services',
    description: 'Explore cricket content, paid media, social campaigns, and reporting.',
    content: pageHero({ kicker: `Services / ${pad(services.length)}`, title: 'Our', em: 'services.', lede: 'Find help with reaching new customers, building campaign creative, and measuring results.' })
      + serviceIndex
      + marquee(services.map(s => s.short), { outline: true })
      + startingPoints('Find your starting point', 'choose-service'),
  },
  {
    slug: 'approach', title: 'Approach',
    description: 'See how Surya Sports Media plans, tests, and improves campaigns.',
    content: pageHero({ kicker: 'How we work', title: 'Our', em: 'approach.', lede: 'Agree the target, test in market, then refine. Every fixture teaches the next one.' })
      + `<section class="stack-section" aria-label="Our three steps">${stack([
        ['Agree on the target', 'Set the audience, offer, and outcome before spending on media.'],
        ['Test in market', 'Try distinct creative angles and see which ones drive action.'],
        ['Refine the campaign', 'Use the results to decide what to improve, scale, or pause.'],
      ])}</section>`
      + marquee(['Agree', 'Test', 'Refine', 'Repeat'], { outline: true, speed: 1.2 })
      + `
<section class="light planning" aria-labelledby="decisions-title">
  <div class="section-head"><p class="label">Together</p><h2 id="decisions-title" class="display" data-anim>${words('What we decide together')}</h2></div>
  <div class="cards">
    ${[
      ['Before launch', 'Agree on fixture dates, the audience, available assets, and who signs off on creative.'],
      ['During the campaign', 'Compare performance by placement and creative. Decide what to keep running and what needs another test.'],
      ['After the review', 'Use the results to decide what to carry into the next fixture, event, or campaign.'],
    ].map(([h, p], i) => `<article class="card" data-tilt data-reveal style="--d:${i}"><span class="card-num">${pad(i + 1)}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}
  </div>
  <a class="btn btn-dark" href="/contact/" data-magnetic="0.3"><span>Build your brief</span>${arrow}</a>
</section>`,
  },
  {
    slug: 'about', title: 'About',
    description: 'Meet Surya Sports Media, an independent cricket marketing agency.',
    content: pageHero({ kicker: 'Surya Sports Media', title: 'About', em: 'us.', id: 'about-title' })
      + `
<section class="about-split" aria-label="Introduction">
  <figure class="parallax-frame" data-clip><img src="/assets/cricket-ground.webp" alt="A cricket ground under floodlights at dusk" width="1800" height="1200" data-parallax="0.12"></figure>
  <div class="about-copy">
    <p class="scrub scrub-sm" data-scrub>We’re an independent cricket marketing agency. We plan matchday content and paid campaigns for the people who cover, organise, and sponsor the game.</p>
    <a class="btn btn-sun" href="/approach/" data-magnetic="0.3"><span>See how we work</span>${arrow}</a>
  </div>
</section>
<section class="light planning" aria-labelledby="audience-title">
  <div class="section-head"><p class="label">Who we help</p><h2 id="audience-title" class="display" data-anim>${words('Built for the people in the game')}</h2></div>
  <div class="cards">
    ${[
      ['Cricket creators', 'Build a regular schedule of match previews, short reels, and posts that give followers a reason to come back for the next fixture.'],
      ['Publishers and communities', 'Plan match coverage across social channels and Telegram, from team news to post-match discussion.'],
      ['Sports brands and organisers', 'Promote a tournament, attract registrations, or plan sponsor placements around fixtures and highlights.'],
    ].map(([h, p], i) => `<article class="card" data-tilt data-reveal style="--d:${i}"><span class="card-num">${pad(i + 1)}</span><h3>${h}</h3><p>${p}</p></article>`).join('')}
  </div>
</section>`
      + fixtureTimeline('about')
      + `
<section class="duo" aria-labelledby="planning-title">
  <figure class="duo-img" data-clip><img src="/assets/track-editorial.webp" alt="Athlete sprinting in black and white" width="1800" height="1200" loading="lazy" data-parallax="0.1"></figure>
  <div class="duo-copy">
    <p class="label">Planning</p>
    <h2 id="planning-title" class="display-sm" data-anim>${words('Built around the fixture list')}</h2>
    <p data-reveal>A single match might call for one preview and a recap. A tournament needs repeatable formats, a publishing calendar, and room for late fixture or lineup changes.</p>
    <p data-reveal>Tell us what you’re covering and which assets you have. We can use that to scope the formats and channels your team can support.</p>
    <a class="btn btn-ghost" href="/clients/" data-magnetic="0.3"><span>Meet our clients</span>${arrow}</a>
  </div>
</section>`,
  },
  {
    slug: 'clients', title: 'Clients',
    description: 'See who works with Surya Sports Media.',
    content: pageHero({ kicker: 'Clients', title: 'Who we', em: 'work with.', id: 'clients-title' })
      + `<section class="clients-teaser" aria-label="Client list">${clientRows}</section>`
      + `
<section class="duo duo-rev" aria-labelledby="client-projects">
  <figure class="duo-img" data-clip><img src="/assets/blue-track.webp" alt="Athlete running on a blue track" width="1200" height="1500" loading="lazy" data-parallax="0.1"></figure>
  <div class="duo-copy">
    <p class="label">Your project</p>
    <h2 id="client-projects" class="display-sm" data-anim>${words('What we can help you build')}</h2>
    <div class="mini" data-reveal><h3>For a cricket channel</h3><p>Plan preview videos, regular match updates, and post-match discussion around a series.</p></div>
    <div class="mini" data-reveal><h3>For an event or sponsor</h3><p>Plan registration posts, creator briefs, and matchday placements around a tournament.</p></div>
    <a class="btn btn-sun" href="/contact/" data-magnetic="0.3"><span>Tell us about your project</span>${arrow}</a>
  </div>
</section>`,
  },
  {
    slug: 'contact', title: 'Contact',
    description: 'Create a downloadable project brief for Surya Sports Media.',
    bodyClass: 'is-contact',
    content: `
<section class="contact" aria-labelledby="brief-title">
  <div class="contact-intro">
    <p class="label" data-anim><span class="dot"></span>Contact</p>
    <h1 id="brief-title" class="page-title contact-title" data-anim><span class="hl">${words('Tell us your')}</span><span class="hl"><em class="serif">${words('game plan.', 3)}</em></span></h1>
    <p class="hero-lede" data-anim>${words('Pick a service and tell us what you want to achieve. You’ll get a short brief you can share with Surya Sports Media.')}</p>
    <div class="contact-badge" aria-hidden="true">${badge('MATCHDAY • CAMPAIGNS • PAID MEDIA • ', 'badge-contact')}</div>
  </div>
  <form id="brief" class="brief" novalidate>
    <fieldset class="brief-services">
      <legend><span class="brief-step">01</span> What do you need?</legend>
      <div class="chips">
        ${services.map(s => `<label class="chip"><input type="radio" name="interest" value="${s.name}" data-service="${s.slug}" required><span>${s.name}</span></label>`).join('')}
        <label class="chip"><input type="radio" name="interest" value="Multiple services"><span>Multiple services</span></label>
      </div>
    </fieldset>
    <div class="field">
      <input id="name" name="name" autocomplete="organization" required maxlength="100" placeholder=" ">
      <label for="name"><span class="brief-step">02</span> Name or brand</label><i aria-hidden="true"></i>
    </div>
    <div class="field">
      <textarea id="goal" name="goal" rows="3" required maxlength="1500" placeholder=" "></textarea>
      <label for="goal"><span class="brief-step">03</span> What’s your goal?</label><i aria-hidden="true"></i>
    </div>
    <div class="brief-submit">
      <button class="orb orb-sm" type="submit" data-magnetic="0.4"><span class="orb-inner">Download<br>brief ${arrow}</span></button>
      <p id="brief-status" class="brief-status" role="status"></p>
    </div>
  </form>
</section>
<section class="light planning checklist-section" aria-labelledby="brief-checklist">
  <div class="checklist-grid">
    <div>
      <p class="label">Checklist</p>
      <h2 id="brief-checklist" class="display-sm" data-anim>${words('What to include')}</h2>
      <ul class="checklist">${['Your next fixture, launch, or campaign dates', 'The audience and channels you want to reach', 'Links to existing profiles, creative, or landing pages', 'The result you want and your budget range, if known'].map((t, i) => `<li data-reveal style="--d:${i}"><span>${pad(i + 1)}</span>${t}</li>`).join('')}</ul>
    </div>
    <div class="faq-card" data-reveal>
      <h3>What happens when I download it?</h3>
      <p>The form saves a text file on your device that you can review and share.</p>
      <a class="btn btn-dark" href="/services/" data-magnetic="0.3"><span>Compare services</span>${arrow}</a>
    </div>
  </div>
</section>`,
  },
];

export const renderSection = ({ slug, title, description, content, bodyClass }) =>
  page({ title, description, content, active: slug, bodyClass });

export const renderNotFound = () => page({
  title: 'Page not found',
  description: 'This page could not be found.',
  content: pageHero({ kicker: 'Error 404', title: 'Out', em: 'for a duck.', lede: 'This page is not in the scorebook. Head back to the pavilion and try again.', aside: `<a class="btn btn-sun" href="/" data-magnetic="0.3"><span>Back home</span>${arrow}</a>` }),
});
