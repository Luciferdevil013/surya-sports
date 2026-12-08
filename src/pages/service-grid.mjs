import { services } from '../services.mjs';
import { serviceUrl } from '../layout.mjs';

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

export const serviceGrid = `<ul class="service-roster">${roster}</ul>`;
