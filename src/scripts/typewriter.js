const ROLES = [
  'Ingeniero de Software',
  'Programador Java',
  'Programador Python',
  'Programador JavaScript',
  'Web Developer',
];

const TYPE_MS = 100;
const ERASE_MS = 50;
const HOLD_MS = 2000;
const GAP_MS = 500;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Prefijo común hasta el último espacio: "Programador Java" → "Programador JavaScript" conserva "Programador ". */
function sharedPrefix(a, b) {
  let i = 0;
  while (i < a.length && i < b.length && a[i] === b[i]) i++;
  const cut = a.slice(0, i).lastIndexOf(' ');
  return cut === -1 ? '' : a.slice(0, cut + 1);
}

/**
 * Rol animado del hero. El primer rol ya está escrito en el HTML, así que sin JS
 * o con prefers-reduced-motion el visitante ve un texto estático y legible.
 */
export function initTypewriter() {
  const element = document.getElementById('typewriter');
  if (!element) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  (async function run() {
    let index = 0;
    let text = ROLES[0];
    await sleep(HOLD_MS);

    for (;;) {
      const next = ROLES[(index + 1) % ROLES.length];
      const keep = sharedPrefix(text, next);

      while (text.length > keep.length) {
        text = text.slice(0, -1);
        element.textContent = text;
        await sleep(ERASE_MS);
      }
      await sleep(GAP_MS);

      index = (index + 1) % ROLES.length;
      while (text.length < next.length) {
        text = next.slice(0, text.length + 1);
        element.textContent = text;
        await sleep(TYPE_MS);
      }
      await sleep(HOLD_MS);
    }
  })();
}
