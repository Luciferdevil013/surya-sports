import { services } from '../services.mjs';
import { page, serviceUrl } from '../layout.mjs';

export function renderService(service) {
  const briefUrl = '/contact/?service=' + service.slug + '#brief';
  const content = `
<section class="service-hero" data-service="${service.slug}"><div class="shell">
  <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/services/">Services</a><span aria-hidden="true">/</span><span aria-current="page">${service.name}</span></nav>
  <div class="service-banner">
    <div><p class="label">${service.channel}</p><h1>${service.name}<span aria-hidden="true">.</span></h1><p class="service-tagline">${service.title}</p><p class="lede">${service.intro}</p><a class="button solid service-cta" href="${briefUrl}">Start a ${service.name} brief</a></div>
    <div class="service-art" aria-hidden="true"><i></i><i></i><i></i><span>${service.symbol}</span></div>
  </div>
</div></section>
<section class="shell section deliverables">
  <div class="section-head" data-reveal><h2>What’s included</h2></div>
  <div class="deliverable-grid">${service.items.map(([heading, text]) => `<article data-reveal><h3>${heading}</h3><p>${text}</p></article>`).join('')}</div>
</section>
<section class="tinted"><div class="shell section approach">
  <div data-reveal><h2>Who it’s for</h2><p>${service.fit}</p></div>
  <details class="faq" data-reveal><summary>${service.faq[0]}</summary><p>${service.faq[1]}</p></details>
</div></section>
<section class="shell section approach planning-section" aria-labelledby="service-example">
  <article>
    <p class="label">Example project</p>
    <h2 id="service-example">${service.example[0]}</h2>
    <p>${service.example[1]}</p>
  </article>
  <article>
    <h3>What to bring to the brief</h3>
    <p>${service.briefInputs}</p>
    <a class="button solid" href="${briefUrl}">Start your brief <span aria-hidden="true">↗</span></a>
  </article>
</section>
<section class="shell section related" data-reveal><h2>Explore other services</h2><nav aria-label="Other services">${services.filter(item => item !== service).map(item => `<a class="button outline" href="${serviceUrl(item)}">${item.name}</a>`).join('')}</nav></section>`;
  return page(service.name, service.intro, content, service);
}
