// The StackAscent mark, Summit Layers, drawn on a 64 × 64 grid. The geometry is original to this project.
// Each takes its two colours, so one drawing serves both themes, the favicon and the social card.

const solid = (d, c, w = 3) => `<path d="${d}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;

export const CONCEPTS = [
  {
    id: 1, name: 'Summit Layers',
    draw: ({ ink, accent }) => solid('M32 9L39.5 22.5H24.5Z', accent) + solid('M21.5 29H42.5L48.5 40H15.5Z', ink) + solid('M13 46.5H51L57 57H7Z', ink)
  }
];

export const concept = (id) => CONCEPTS.find((c) => c.id === Number(id)) || CONCEPTS[0];

/** An inline SVG of one mark. */
export const markOf = (id, { ink = 'currentColor', accent = 'var(--mark-accent, var(--action))', uid = 'a', attrs = 'aria-hidden="true"' } = {}) =>
  `<svg viewBox="0 0 64 64" ${attrs}>${concept(id).draw({ ink, accent }, uid)}</svg>`;

export const LIGHT = { ink: '#1b1d2a', accent: '#3b4bd8', paper: '#ffffff' };
export const DARK = { ink: '#ecedf8', accent: '#aab4ff', paper: '#121424' };
export const TILE = { bg: '#1b1d2a', ink: '#f5f6fb', accent: '#8f9bff' };

/** The square app icon: the mark on a night tile. `bleed` fills the square for platforms that round it themselves. */
export const tileOf = (id, { bleed = false, size = 64 } = {}) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="${size}" height="${size}"><rect width="64" height="64"${bleed ? '' : ' rx="14"'} fill="${TILE.bg}"/><g transform="translate(32 32) scale(${bleed ? 0.66 : 0.78}) translate(-32 -32)">${concept(id).draw(TILE, 'tile')}</g></svg>`;
