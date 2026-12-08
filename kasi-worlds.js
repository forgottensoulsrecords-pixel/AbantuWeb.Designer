// AbantuWeb page worlds: insert the six-world navigation panel after the home hero.
(() => {
  const hero = document.querySelector('#home');
  if (!hero) return;

  Promise.all([
    fetch('kasi-worlds.html').then((response) => response.ok ? response.text() : ''),
  ]).then(([html]) => {
    if (!html) return;
    const template = document.createElement('template');
    template.innerHTML = html;
    hero.insertAdjacentElement('afterend', template.content.firstElementChild);
  }).catch(() => {});

  const globe = document.querySelector('.language-select');
  if (globe) globe.setAttribute('aria-label', 'Choose your preferred language');
})();
