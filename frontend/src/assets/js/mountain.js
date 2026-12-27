import { $, $$ } from '../../lib/ui.js';
const top = (root, n) => { const r = n && $(`.rope[data-rope="${n}"]`, root); return r ? r.getPointAtLength(r.getTotalLength()) : null; };
const stand = (c, p) => c.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
// Colour, gold rope, labels and the climber follow the number of levels opened in this session.
export function paint(root, n) {
  $$('.layer', root).forEach((g) => g.classList.toggle('is-lit', +g.dataset.band <= n));
  $$('.band-label', root).forEach((g) => { const b = +g.dataset.label; g.classList.toggle('is-lit', b <= n); g.classList.toggle('is-next', b === n + 1); });
  $$('.rope', root).forEach((r) => r.classList.toggle('is-on', +r.dataset.rope <= n));
  const c = $('.climber', root); if (!c) return;
  c.dataset.base ||= c.getAttribute('transform'); const p = top(root, n); if (p) stand(c, p); else c.setAttribute('transform', c.dataset.base);
}
/** The level just opened: its slabs lift in turn, the rope runs out and the climber walks up it. */
export function climb(root, n) {
  const ease = 'cubic-bezier(.2,.7,.1,1)', rope = $(`.rope[data-rope="${n}"]`, root), L = rope.getTotalLength(), c = $('.climber', root);
  rope.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: 1100, easing: 'ease-in-out' });
  $$(`.layer[data-band="${n}"]`, root).forEach((g, i) => g.animate([{ translate: '0 0' }, { translate: '0 -13px', offset: 0.4 }, { translate: '0 0' }], { duration: 620, delay: i * 80, easing: ease }));
  if (c) {
    const t0 = performance.now(), id = (climb.id = (climb.id || 0) + 1);
    const step = (t) => { if (id !== climb.id) return; const k = Math.min(1, Math.max(0, (t - t0) / 1100)), e = k * k * (3 - 2 * k); stand(c, rope.getPointAtLength(L * e)); if (k < 1) requestAnimationFrame(step); };
    step(t0);
  }
}
