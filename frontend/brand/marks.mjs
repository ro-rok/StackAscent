// The five StackAscent mark concepts, drawn on a 64 × 64 grid. All geometry is original to this project.
// Each takes its two colours, so one drawing serves both themes, the favicon and the social card.

const solid = (d, c, w = 3) => `<path d="${d}" fill="${c}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/>`;
const line = (d, c, w = 6) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

export const CONCEPTS = [
  {
    id: 1, name: 'Summit Layers',
    idea: 'Stacked layers that form a peak. Each slab is a step of help or practice; the top one is where you are heading.',
    strength: 'The plainest reading of the name, and still clear at 16 px.',
    watch: 'Simple enough that other products could have something close.',
    draw: ({ ink, accent }) => solid('M32 9L39.5 22.5H24.5Z', accent) + solid('M21.5 29H42.5L48.5 40H15.5Z', ink) + solid('M13 46.5H51L57 57H7Z', ink)
  },
  {
    id: 2, name: 'Brace Peak',
    idea: 'A curly brace turned on its side becomes a ridge with a summit, with a code slash under it.',
    strength: 'Says programming at a glance and looks like nothing else in the current design.',
    watch: 'The brace reads less clearly below 20 px.',
    draw: ({ ink, accent }) => line('M6 49C13 49 13 44 15 38.5C17 32 19 30.5 24 28.5C29 26.5 31 21.5 32 11C33 21.5 35 26.5 40 28.5C45 30.5 47 32 49 38.5C51 44 51 49 58 49', ink) + line('M36.5 40L27.5 56', accent)
  },
  {
    id: 3, name: 'Switchback',
    idea: 'A mountain with a zig-zag trail cut into it, and the climber on the way up.',
    strength: 'Closest to the Ascend route drawings already in the app.',
    watch: 'The most detail of the five; the trail softens at favicon size.',
    draw: ({ ink, accent }, uid = 'a') => `<mask id="trail-${uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64"><rect width="64" height="64" fill="#fff"/>${line('M17 60L41 46L25 36L33 23', '#000', 5.5)}</mask><g mask="url(#trail-${uid})">${solid('M32 8L60 56H4Z', ink)}</g><circle cx="33" cy="23" r="5" fill="${accent}"/>`
  },
  {
    id: 4, name: 'SA Ridge',
    idea: 'An S and an A on one baseline. The A is the summit, and its crossbar marks the current level.',
    strength: 'A compact monogram that works where a picture would not.',
    watch: 'Says the initials, not climbing or code.',
    draw: ({ ink, accent }) => line('M26 18H13C9.5 18 8 20.5 8 24.5C8 29.5 11 32 17 32C23 32 26 34.5 26 39.5C26 43.5 24 46 20 46H8', ink, 6.5) + line('M33 46L45.5 18L58 46', ink, 6.5) + line('M40 36H51', accent, 5.5)
  },
  {
    id: 5, name: 'Rising Frames',
    idea: 'Three stack frames, each set higher and further along than the last.',
    strength: 'Abstract and calm, with a strong sense of movement.',
    watch: 'The mountain is implied rather than drawn.',
    draw: ({ ink, accent }) => solid('M11 45H39L34 55H6Z', ink) + solid('M21 28H49L44 38H16Z', ink) + solid('M31 11H59L54 21H26Z', accent)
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
