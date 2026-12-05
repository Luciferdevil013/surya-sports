const menu = document.querySelector('#site-menu');
const menuTrigger = document.querySelector('.menu-trigger');

if (typeof menu.showModal === 'function') {
  menuTrigger.hidden = false;
  menuTrigger.addEventListener('click', () => menu.showModal());
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) menu.close();
  });
}

const brief = document.querySelector('#brief');
if (brief) {
  const status = document.querySelector('#brief-status');
  const requested = new URLSearchParams(location.search).get('service');
  const match = Array.from(brief.elements.interest).find(option =>
    option.dataset.service === requested
  );
  if (match) match.checked = true;

  brief.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(brief);
    const content = [
      'SURYA SPORTS MEDIA — PROJECT BRIEF',
      'Name or brand: ' + data.get('name').trim(),
      'Service: ' + data.get('interest'),
      'Goal: ' + data.get('goal').trim()
    ].join('\n\n');
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain;charset=utf-8' }));
    const download = document.createElement('a');
    download.href = url;
    download.download = 'surya-project-brief.txt';
    document.body.append(download);
    download.click();
    download.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Your brief is ready to share.';
  });
}

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

  for (const element of document.querySelectorAll('[data-reveal]')) {
    element.classList.add('will-reveal');
    observer.observe(element);
  }
}
