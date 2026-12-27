// Drawings built from a mark concept: the horizontal lockup and the social sharing card.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { concept, markOf, LIGHT, DARK, TILE, tileOf } from './marks.mjs';
import { WORDMARK } from './wordmark.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
export const NAME = 'StackAscent';
export const TAGLINE = 'Solve. Learn. Ascend.';
export const SECOND = 'More skill. Less help.';
export const DESCRIPTION = 'Adaptive Coding Interview Preparation Platform';

/** Mark and name side by side, as outlines. */
export function lockupOf(id, { ink, accent } = LIGHT, { height = 64, uid = 'l' } = {}) {
  const k = 0.34, w = Math.ceil(76 + WORDMARK.width * k);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 64" width="${Math.round((w * height) / 64)}" height="${height}" role="img" aria-label="${NAME}">${concept(id).draw({ ink, accent }, uid)}<path transform="translate(76 16) scale(${k})" fill="${ink}" d="${WORDMARK.d}"/></svg>`;
}

export const fontFace = (weight) => {
  const b = fs.readFileSync(path.join(here, '..', 'src', 'fonts', 'familjen-grotesk', `familjen-grotesk-latin-${weight}-normal.woff2`)).toString('base64');
  return `@font-face{font-family:'Familjen Grotesk';font-weight:${weight};src:url(data:font/woff2;base64,${b}) format('woff2')}`;
};

// Six ridge bands, one per help level, in the Ascend day colours.
const BANDS = ['#bfe8d2', '#c3e2ef', '#dce0fb', '#aeb8f2', '#f6c9b0', '#efd18a'];
const ridge = (w, h) => BANDS.map((c, i) => {
  const lift = i * (h * 0.14), y = (n) => Math.round(h - n * (h - lift) * 0.82);
  return `<path d="M0 ${h}L0 ${y(0.12)}L${w * 0.16} ${y(0.3)}L${w * 0.3} ${y(0.22)}L${w * 0.5} ${y(0.52)}L${w * 0.62} ${y(0.44)}L${w * 0.8} ${y(1)}L${w * 0.9} ${y(0.72)}L${w} ${y(0.8)}L${w} ${h}Z" fill="${c}"/>`;
}).join('');

/** The 1200 × 630 card shown when a link is shared. */
export function socialCard(id) {
  return `<!doctype html><meta charset="utf-8"><style>${fontFace(400)}${fontFace(600)}
  html,body{margin:0;width:1200px;height:630px;overflow:hidden}
  body{font-family:'Familjen Grotesk',sans-serif;color:#1b1d2a;background:linear-gradient(180deg,#cdd6fa 0%,#dfe4fd 34%,#f1ebf4 60%,#fbe6d8 82%,#f9ecd2 100%);position:relative}
  .r{position:absolute;left:0;bottom:0}.c{position:absolute;left:80px;top:84px}
  h1{margin:46px 0 0;font-size:66px;font-weight:400;letter-spacing:-.025em;line-height:1.05}
  p{margin:18px 0 0;font-size:30px;color:#3f4256}</style>
  <svg class="r" width="1200" height="290" viewBox="0 0 1200 290">${ridge(1200, 290)}</svg>
  <div class="c">${lockupOf(id, LIGHT, { height: 92, uid: 'card' })}<h1>${TAGLINE}</h1><p>${DESCRIPTION}</p></div>`;
}

export { markOf, tileOf, LIGHT, DARK, TILE };
