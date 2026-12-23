// Shared, decorative line illustrations for the studio.
(() => {
  const bloom = (x, y, r = 10) => `<g transform="translate(${x} ${y})">
    <path d="M0 ${-r} C ${r * .8} ${-r * 1.4} ${r * 1.25} ${-r * .4} ${r * .65} 0 C ${r * 1.3} ${r * .5} ${r * .5} ${r * 1.35} 0 ${r * .7} C ${-r * .55} ${r * 1.35} ${-r * 1.3} ${r * .5} ${-r * .65} 0 C ${-r * 1.25} ${-r * .4} ${-r * .8} ${-r * 1.4} 0 ${-r}Z"/>
    <circle r="${r * .25}"/></g>`;
  const stem = (x, y, bottom) => `<path d="M${x} ${y} Q${x - 5} ${(y + bottom) / 2} ${x} ${bottom} M${x - 2} ${bottom - 12} q-12 -1 -14 -11 q11 0 14 11 M${x - 1} ${bottom - 19} q12 -2 15 -12 q-12 1 -15 12"/>`;
  const icons = {
    mark: stem(32, 23, 58) + bloom(32, 15, 10) + '<path d="M18 54q14 6 28 0"/>',
    lover: '<path d="M32 48C19 39 10 32 10 21c0-9 13-13 22-2 9-11 22-7 22 2 0 11-9 18-22 27Z"/><path d="M17 24q0-5 5-7 M24 51q8 5 16 0"/>',
    friend: stem(22, 27, 54) + stem(42, 22, 54) + bloom(22, 19, 8) + bloom(42, 14, 8),
    family: '<path d="m8 30 24-20 24 20 M15 26v27h34V26 M26 53V36h12v17"/><path d="M20 34h5 M39 34h5"/>',
    mentor: '<path d="M9 19q13-4 23 5 10-9 23-5v30q-13-4-23 3-10-7-23-3Z M32 24v28 M15 27q8-1 13 3 M36 30q6-4 13-3 M15 35q8-1 13 3 M36 38q6-4 13-3"/>',
    rose: stem(32, 29, 57) + '<path d="M32 29q-15-1-16-15 5-2 9 1 0-9 8-9 7 0 9 8 7-2 9 2-1 13-19 13Z M23 17q7-4 13 3 8-4 11-4 M27 12q8-3 12 4"/>',
    sunflower: stem(32, 30, 58) + '<circle cx="32" cy="19" r="8"/><path d="M32 11q-7-9 0-9 7 0 0 9 M38 13q2-11 8-6 4 5-5 9 M40 20q11-5 12 1 0 6-12 3 M37 26q10 6 5 10-6 3-9-9 M26 25q-10 9-13 3-2-5 11-9 M25 13q-9-9-13-3-2 6 11 9"/>',
    tulip: stem(32, 29, 58) + '<path d="M32 30q-15-1-16-21l10 7 6-12 7 12 10-7q-1 20-17 21Z M26 16q-2 9 6 14 8-5 7-14"/>',
    mixed: stem(19, 29, 55) + stem(34, 23, 56) + stem(48, 32, 55) + bloom(19, 22, 7) + bloom(34, 14, 9) + bloom(48, 25, 7),
    lily: stem(32, 30, 58) + '<path d="M32 28Q17 29 11 18q12-3 18 4Q16 12 22 5q10 5 12 17Q39 7 50 8q0 10-12 16 11-5 17 1-9 9-23 3Z M32 26l-3-13 M35 25l5-12"/>',
    gypsophila: '<path d="M31 57 17 22 M31 57l3-42 M31 57l18-30 M26 44l-9-6 M37 40l9-3"/>' + bloom(17, 17, 5) + bloom(34, 10, 5) + bloom(49, 22, 5) + bloom(15, 34, 4) + bloom(48, 34, 4)
  };
  const illustration = name => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${icons[name] || ''}</svg>`;
  function decorate(root = document) {
    root.querySelectorAll('[data-illustration]').forEach(element => {
      element.innerHTML = illustration(element.dataset.illustration);
    });
  }
  const steps = ['送禮對象', '色系', '朵數', '花材', '完成'];
  function progress(current) {
    const list = document.querySelector('.studio-steps');
    if (!list) return;
    list.innerHTML = steps.map((label, index) => `<li class="${index < current ? 'complete' : ''} ${index === current ? 'current' : ''}" ${index === current ? 'aria-current="step"' : ''}><span class="step-number">${index < current ? '✓' : String(index + 1).padStart(2, '0')}</span><span class="step-label">${label}</span></li>`).join('');
  }
  window.FloralUI = { decorate, progress };
  decorate();
})();
