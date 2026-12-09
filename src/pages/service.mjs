import { page, chars, words, arrow, sun, marquee } from '../layout.mjs';
import { services, serviceUrl, pad } from '../content/services.mjs';
import { stack } from './shared.mjs';

export function renderService(service) {
  const index = services.indexOf(service);
  const next = services[(index + 1) % services.length];
  const briefUrl = '/contact/?service=' + service.slug + '#brief';

  const content = `
<section class="svc-hero" aria-labelledby="svc-title">
  <div class="hero-glow" aria-hidden="true"></div>
  <nav class="breadcrumb label" aria-label="Breadcrumb" data-anim><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services/">Services</a><span aria-hidden="true">/</span><span aria-current="page">${pad(index + 1)}</span></nav>
  <div class="svc-hero-grid">
    <div>
      <p class="label" data-anim><span class="dot"></span>${service.channel}</p>
      <h1 id="svc-title" class="svc-title" data-anim>${chars(service.name)}<span class="sun-dot" aria-hidden="true">.</span></h1>
      <p class="svc-tagline serif" data-anim>${words(service.title)}</p>
    </div>
    <div class="orbit" aria-hidden="true" data-tilt>
      <i></i><i></i><i></i>
      <span class="orbit-sym">${service.symbol}</span>
      <span class="orbit-ball"></span>
    </div>
  </div>
  <div class="page-hero-foot">
    <p class="hero-lede" data-anim>${words(service.intro)}</p>
    <a class="btn btn-sun" href="${briefUrl}" data-magnetic="0.3" data-anim><span>Start a brief</span>${arrow}</a>
  </div>
</section>
${marquee([service.short, service.channel, service.short, 'Surya Sports Media'], { outline: true })}
<section class="stack-section" aria-labelledby="included-title">
  <div class="section-head"><p class="label">Deliverables</p><h2 id="included-title" class="display" data-anim>${words('What’s included')}</h2></div>
  ${stack(service.items)}
</section>
<section class="light fit" aria-labelledby="fit-title">
  <div class="fit-grid">
    <div>
      <p class="label">Who it’s for</p>
      <h2 id="fit-title" class="display-sm" data-anim>${words(service.fit)}</h2>
    </div>
    <div class="fit-side">
      <details class="faq" data-reveal><summary><span>${service.faq[0]}</span><i aria-hidden="true"></i></summary><div class="faq-body"><p>${service.faq[1]}</p></div></details>
      <div class="example" data-reveal>
        <p class="label">Example project</p>
        <h3>${service.example[0]}</h3>
        <p>${service.example[1]}</p>
      </div>
      <div class="example" data-reveal>
        <p class="label">Bring to the brief</p>
        <p>${service.briefInputs}</p>
        <a class="btn btn-dark" href="${briefUrl}" data-magnetic="0.3"><span>Start your brief</span>${arrow}</a>
      </div>
    </div>
  </div>
</section>
<section class="next" aria-label="Next service">
  <a class="next-link" href="${serviceUrl(next)}" data-cursor="Next">
    <span class="label">Next service / ${pad(services.indexOf(next) + 1)}</span>
    <span class="next-name">${next.name}</span>
    <span class="next-fill" aria-hidden="true"></span>
  </a>
  <nav class="related" aria-label="Other services">${services.filter(s => s !== service).map(s => `<a href="${serviceUrl(s)}">${s.name}</a>`).join('')}</nav>
</section>`;

  return page({ title: service.name, description: service.intro, content, active: service, bodyClass: 'is-service' });
}
