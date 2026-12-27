// Motion that needs a script. Every function does nothing when reduced motion is on, and what it moves is already in place without it.
import { $, $$, reduced } from '../../lib/ui.js';
const OUT = 'cubic-bezier(.2,.7,.1,1)', SPRING = 'cubic-bezier(.34,1.56,.64,1)';
const below = (el) => el.getBoundingClientRect().top > innerHeight * 0.92;

/** Run fn once, when el is first seen. */
export function seen(el, fn, margin = '0px 0px -8% 0px') {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting || e.boundingClientRect.bottom < 0) { io.disconnect(); fn(); } }), { rootMargin: margin });
  io.observe(el);
}

const RISE = '.mo h2,.mo-p,.mo-ask .mo-ui,.mo-begin .mo-ui>*,.win,.evening,.find>div:first-child>*,.qr>a,.nots>h2,.nots dl>div,.pg h2,.pg .sub,.steps li,.modes li,.faq details,.doors li,.ticks li,.shapes,.keyd>*,.list-g .co li,.foot-g>*,.next3>*';
const SLIDE = '.strata li,.section6 li';
const PLAY = '.win,.diffv,.tl5';
/** Things below the screen wait there and settle as they come up. */
export function reveals(root = document) {
  if (reduced() || !('IntersectionObserver' in window)) return;
  const done = (el) => { el.classList.remove('mv', 'mv-x', 'mv-in'); el.style.removeProperty('--d'); };
  const io = new IntersectionObserver((es) => {
    const row = new Map();
    es.filter((e) => e.isIntersecting || e.boundingClientRect.bottom < 0).forEach(({ target: el }) => {
      io.unobserve(el); const n = row.get(el.parentElement) || 0; row.set(el.parentElement, n + 1);
      const d = Math.min(n, 7) * 75; el.style.setProperty('--d', `${d}ms`); el.classList.add('mv-in'); el.classList.remove('mv', 'mv-x');
      setTimeout(() => done(el), d + 850);
    });
    // a jump past something never makes it cross the screen: show it, so nothing is missing on the way back up
    $$('.mv', root).forEach((el) => { if (el.getBoundingClientRect().bottom < 0) { io.unobserve(el); done(el); } });
  }, { rootMargin: '0px 0px -7% 0px' });
  const wait = (sel, ...cls) => $$(sel, root).filter((el) => !el.closest('.crop') && below(el)).forEach((el) => { el.classList.add('mv', ...cls); io.observe(el); });
  wait(RISE); wait(SLIDE, 'mv-x');
  $$(PLAY, root).filter((el) => !el.closest('.crop') && below(el)).forEach((el) => {
    $$('li', el).forEach((li, i) => li.style.setProperty('--i', Math.min(i, 14)));
    el.classList.add('is-wait'); seen(el, () => { el.classList.remove('is-wait'); el.classList.add('is-seen'); }, '0px 0px -18% 0px');
  });
  // keyboard users can reach something before it has scrolled in
  root.addEventListener('focusin', (e) => { for (let el = e.target; el && el !== document; el = el.parentElement) if (el.classList?.contains('mv')) { io.unobserve(el); done(el); } });
}

/** The scene leans a little towards the pointer. It stops asking for frames once it is still. */
export function lean(hero) {
  if (reduced() || !matchMedia('(hover:hover) and (pointer:fine) and (min-width:861px)').matches) return;
  const m = $('.hero-mtn', hero), c = $('.clds', hero), g = $('.sky', hero); let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
  const tick = () => {
    x += (tx - x) * 0.07; y += (ty - y) * 0.07; const still = Math.abs(tx - x) + Math.abs(ty - y) < 0.002; if (still) { x = tx; y = ty; }
    m.style.transform = x || y ? `perspective(1300px) rotateY(${(x * 5).toFixed(3)}deg) rotateX(${(-y * 3.5).toFixed(3)}deg)` : '';
    c.style.translate = `${(-x * 22).toFixed(2)}px ${(-y * 10).toFixed(2)}px`; g.style.translate = `${(-x * 7).toFixed(2)}px ${(-y * 4).toFixed(2)}px`;
    raf = still ? 0 : requestAnimationFrame(tick);
  };
  const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
  hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); tx = ((e.clientX - r.left) / r.width - 0.5) * 2; ty = ((e.clientY - r.top) / r.height - 0.5) * 2; go(); }, { passive: true });
  hero.addEventListener('pointerleave', () => { tx = ty = 0; go(); });
}

/** First draw of an app screen. The class goes away again, so filtering or saving never replays it. */
export function enter(root) {
  if (reduced()) return;
  clearTimeout(enter.t); root.classList.add('enter'); enter.t = setTimeout(() => root.classList.remove('enter'), 1300);
}

let last = null;
/** Slide the marker from the section that was open to the one that is. */
export function slideNav() {
  const now = $('.bar nav a[aria-current]'), box = now?.getBoundingClientRect(), from = last; last = box ? { el: now, x: box.x, w: box.width } : null;
  if (!now || !from || from.el === now || !box.width || reduced()) return;
  const wide = innerWidth > 860, dx = from.x - box.x;
  now.animate([{ transform: `translateX(${dx}px)${wide ? ` scaleX(${from.w / box.width})` : ''}` }, { transform: 'none' }], { duration: 480, easing: OUT, pseudoElement: '::before' });
}

/** Logged as solved: a flag at the top of the trail and a few chips of the six strata. */
export function flag(wrap) {
  const me = $('.pf-me', wrap); if (!me || reduced()) return;
  const el = document.createElement('span'); el.className = 'won'; el.style.left = me.style.left; el.style.top = me.style.top;
  el.innerHTML = '<svg viewBox="0 0 26 34" aria-hidden="true"><path d="M1 34V1" stroke="var(--ink)" stroke-width="2"/><path d="M2 1L24 8L2 15Z" fill="var(--action)"/></svg>';
  wrap.append(el); el.firstChild.animate([{ transform: 'scaleY(0)' }, { transform: 'none' }], { duration: 600, easing: SPRING });
  for (let k = 0; k < 22; k++) {
    const i = document.createElement('i'), a = -Math.PI * (0.12 + 0.76 * Math.random()), r = 50 + Math.random() * 75, x = Math.cos(a) * r, y = Math.sin(a) * r * 0.8;
    i.style.setProperty('--c', `var(--b${(k % 6) + 1})`); el.append(i);
    i.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${x}px,${y}px) rotate(${r * 3}deg)`, opacity: 1, offset: 0.45, easing: 'ease-in' }, { transform: `translate(${x * 1.25}px,${y + 95}px) rotate(${r * 7}deg)`, opacity: 0 }], { duration: 1300 + Math.random() * 500, easing: OUT, fill: 'forwards' }).finished.then(() => i.remove(), () => i.remove());
  }
}
