// The five logo concepts side by side and in place:   node brand/preview.mjs [port]
// Writes dist-brand/index.html, a single file that also opens straight from disk, then serves it.
import fs from 'node:fs'; import http from 'node:http'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { CONCEPTS } from './marks.mjs';
import { CHOSEN } from './chosen.mjs';
import { NAME, TAGLINE, SECOND, DESCRIPTION, LIGHT, DARK, tileOf, lockupOf, markOf, fontFace, socialCard } from './assets.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), out = path.join(here, '..', 'dist-brand');
const url = (svg) => `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
const mark = (id, uid) => markOf(id, { ink: 'currentColor', accent: 'var(--action)', uid });

const overview = CONCEPTS.map((c) => `<li><a href="#c${c.id}">
  <span class="pair"><span class="day">${lockupOf(c.id, LIGHT, { height: 34, uid: `o${c.id}` })}</span><span class="nightbox">${lockupOf(c.id, DARK, { height: 34, uid: `n${c.id}` })}</span></span>
  <b>${c.id}. ${c.name}</b>${c.id === CHOSEN ? '<em>In the app now</em>' : ''}</a></li>`).join('');

const detail = (c) => {
  const icon = (s) => `<img alt="" width="${s}" height="${s}" src="${url(tileOf(c.id, { size: s }))}">`;
  const nav = (theme) => `<div class="mock bar" data-theme="${theme}"><span class="logo">${mark(c.id, `b${theme}${c.id}`)}${NAME}</span><span class="links"><span>Your route</span><span class="on">Questions</span><span>Review</span><span>Progress</span></span><span class="pill">Practise</span></div>`;
  const phone = (theme) => `<div class="mock phone" data-theme="${theme}"><div class="ph-top"><span class="logo">${mark(c.id, `p${theme}${c.id}`)}${NAME}</span><span class="burger">Menu</span></div><h4>${TAGLINE}</h4><p>${SECOND}</p><span class="pill">Start practising</span></div>`;
  return `<section id="c${c.id}">
  <header><h2>${c.id}. ${c.name}</h2><p>${c.idea}</p><dl><dt>Works because</dt><dd>${c.strength}</dd><dt>Watch for</dt><dd>${c.watch}</dd></dl></header>
  <div class="two"><figure class="hero" data-theme="light">${lockupOf(c.id, LIGHT, { height: 72, uid: `hl${c.id}` })}<figcaption>Day</figcaption></figure><figure class="hero" data-theme="dark">${lockupOf(c.id, DARK, { height: 72, uid: `hd${c.id}` })}<figcaption>Night</figcaption></figure></div>
  <h3>Navigation</h3><div class="stack">${nav('light')}${nav('dark')}</div>
  <h3>Phone</h3><div class="phones">${phone('light')}${phone('dark')}</div>
  <h3>Browser tab and app icon</h3><div class="icons"><span class="tab">${icon(16)}${NAME}</span>${[16, 32, 48, 96].map((s) => `<figure>${icon(s)}<figcaption>${s}px</figcaption></figure>`).join('')}<figure class="bare">${mark(c.id, `m${c.id}`)}<figcaption>One colour of ink</figcaption></figure></div>
  <h3>GitHub README and shared link</h3><div class="two"><div class="readme">${lockupOf(c.id, LIGHT, { height: 40, uid: `r${c.id}` })}<p><b>${NAME}</b> — ${DESCRIPTION}</p><p class="mono">## Start</p></div><iframe title="Social card for concept ${c.id}" class="card" srcdoc="${socialCard(c.id).replaceAll(/@font-face\{[^}]*\}/g, '').replace(/&/g, '&amp;').replace(/"/g, '&quot;')}"></iframe></div>
  <p class="use">To use this one: <code>node brand/apply.mjs ${c.id}</code></p>
</section>`;
};

const html = `<!doctype html>
<html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Choose the ${NAME} logo</title>
<style>${fontFace(400)}${fontFace(500)}${fontFace(600)}
[data-theme=light]{--paper:#fff;--chalk:#f5f6fb;--ink:#1b1d2a;--muted:#585b70;--hair:rgba(27,29,42,.13);--action:#3b4bd8;--on-action:#fff;--wash:#e8ebfd;--sky:linear-gradient(180deg,#cdd6fa,#f1ebf4 62%,#f9ecd2)}
[data-theme=dark]{--paper:#121424;--chalk:#191c31;--ink:#ecedf8;--muted:#a8acc6;--hair:rgba(236,237,248,.14);--action:#aab4ff;--on-action:#11132a;--wash:#20244a;--sky:linear-gradient(180deg,#090b18,#191b3b 70%,#292446)}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font:400 16px/1.5 'Familjen Grotesk',system-ui,sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:0 clamp(18px,4vw,48px) 96px}
h1{font-weight:400;font-size:clamp(2rem,5vw,3.25rem);letter-spacing:-.025em;line-height:1.08;margin:48px 0 8px}h2{font-weight:400;font-size:2rem;margin:0}h3{font-size:.9375rem;font-weight:600;margin:32px 0 10px}p{margin:0}
.muted,figcaption,dt{color:var(--muted)}figcaption{font-size:.8125rem}figure{margin:0}
.top{display:flex;justify-content:space-between;gap:16px;align-items:end;flex-wrap:wrap}
button{font:inherit;font-weight:500;color:var(--ink);background:none;border:1px solid var(--hair);border-radius:999px;padding:9px 18px;cursor:pointer}
ul.all{list-style:none;padding:0;margin:32px 0 0;display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(min(330px,100%),1fr))}
ul.all a{display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;border:1px solid var(--hair);border-radius:20px;padding:12px;color:inherit;text-decoration:none}ul.all a:hover{border-color:var(--action)}
.pair{display:flex;flex-direction:column;gap:8px;width:100%}.pair>span{display:grid;place-items:center;padding:20px;border-radius:12px}.day{background:#f5f6fb}.nightbox{background:#121424}
em{font-style:normal;font-size:.8125rem;background:var(--wash);border-radius:999px;padding:2px 10px}
section{margin-top:72px;padding-top:40px;border-top:1px solid var(--hair)}
section header p{max-width:60ch;margin-top:6px}dl{display:grid;grid-template-columns:auto 1fr;gap:2px 16px;margin:14px 0 24px}dd{margin:0}
.two{display:grid;gap:14px;grid-template-columns:repeat(auto-fit,minmax(min(420px,100%),1fr))}
.hero{background:var(--sky);color:var(--ink);border-radius:20px;padding:44px 24px;display:grid;place-items:center;gap:18px}.hero svg{max-width:100%;height:auto}
.stack{display:grid;gap:10px}
.mock{background:var(--paper);color:var(--ink);border:1px solid var(--hair);border-radius:16px}
.logo{display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:1.0625rem}.logo svg{width:28px;height:28px}
.bar{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:12px 18px}.links{display:flex;gap:6px;color:var(--muted);font-size:.9375rem}.links span{padding:4px 12px;border-radius:999px}.links .on{background:var(--wash);color:var(--ink)}
.pill{display:inline-block;background:var(--action);color:var(--on-action);border-radius:999px;padding:8px 18px;font-weight:500;font-size:.9375rem;white-space:nowrap}
.phones{display:flex;gap:14px;flex-wrap:wrap}.phone{width:320px;max-width:100%;background:var(--sky);padding:16px;border-radius:28px}.ph-top{display:flex;justify-content:space-between;align-items:center}.burger{font-size:.875rem;border:1px solid var(--hair);border-radius:999px;padding:4px 12px}.phone h4{font-weight:400;font-size:1.75rem;margin:36px 0 4px;letter-spacing:-.02em}.phone p{color:var(--muted);margin-bottom:18px}
.icons{display:flex;gap:24px;align-items:end;flex-wrap:wrap}.icons figure{display:grid;gap:6px;justify-items:center}.bare svg{width:72px;height:72px}
.tab{display:inline-flex;gap:8px;align-items:center;background:var(--chalk);border:1px solid var(--hair);border-bottom:0;border-radius:10px 10px 0 0;padding:8px 36px 8px 12px;font-size:.8125rem}
.readme{background:#fff;color:#1f2328;border:1px solid #d1d9e0;border-radius:8px;padding:24px;display:grid;gap:14px;align-content:start}.readme svg{max-width:100%;height:auto}.mono{font-family:ui-monospace,Menlo,monospace}
.card{width:100%;aspect-ratio:1200/630;border:1px solid var(--hair);border-radius:12px;background:#dfe4fd;container-type:inline-size}
.use{margin-top:24px}code{font-family:ui-monospace,Menlo,monospace;background:var(--chalk);padding:3px 8px;border-radius:6px}
@media(max-width:700px){.links{display:none}}
</style></head><body><div class="wrap">
<div class="top"><div><h1>Choose the ${NAME} logo</h1><p class="muted">${TAGLINE} ${SECOND} Five original marks, each shown where it will live.</p></div><button type="button" id="t">Switch day / night</button></div>
<ul class="all">${overview}</ul>
${CONCEPTS.map(detail).join('\n')}
</div>
<script>document.getElementById('t').onclick=function(){var d=document.documentElement;d.dataset.theme=d.dataset.theme==='light'?'dark':'light'};
function fit(){document.querySelectorAll('iframe.card').forEach(function(f){var d=f.contentDocument;if(d&&d.body){d.documentElement.style.cssText='width:100%;height:100%;overflow:hidden';d.body.style.transformOrigin='0 0';d.body.style.transform='scale('+f.clientWidth/1200+')'}})}
addEventListener('load',fit);addEventListener('resize',fit)</script>
</body></html>
`;
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'index.html'), html);
console.log(`Wrote ${path.join(out, 'index.html')}`);
if (process.argv[2] !== '--no-serve') {
  const port = Number(process.argv[2] || process.env.PORT || 4700);
  http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(fs.readFileSync(path.join(out, 'index.html'))); })
    .listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`));
}
