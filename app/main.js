// Statistik Indonesia — boot.
// Renders the section for the current hash route and re-renders on every
// hash change. Sets window.__shotReady once the first render is done, so a
// screenshot harness knows the page is settled. A second flag,
// window.__route, names the section currently on screen (handy for tests).

import { show } from './views.js';

window.addEventListener('hashchange', () => {
  window.__shotReady = false;
  show();
  window.__route = location.hash || '#/';
});

show();
window.__route = location.hash || '#/';
