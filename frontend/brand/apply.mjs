// Makes one concept the logo everywhere:   node brand/apply.mjs 3
// Rewrites brand/chosen.mjs, the favicon, the app icons, the social card, the web app manifest and the README logos.
// The PNG files are drawn with the installed Chrome, the same one the end-to-end tests use.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { CONCEPTS, concept } from './marks.mjs';
import { NAME, DESCRIPTION, LIGHT, DARK, TILE, tileOf, lockupOf, socialCard } from './assets.mjs';
import { launch } from '../e2e/chrome.mjs';

const here = path.dirname(fileURLToPath(import.meta.url)), src = path.join(here, '..', 'src'), docs = path.join(here, '..', '..', 'docs', 'brand');
const id = Number(process.argv[2]);
if (!CONCEPTS.some((c) => c.id === id)) { console.error(`Give a concept number:\n${CONCEPTS.map((c) => `  ${c.id}  ${c.name}`).join('\n')}`); process.exit(1); }

const put = (file, data) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, data); };
put(path.join(here, 'chosen.mjs'), `// Written by brand/apply.mjs. The concept in use: ${concept(id).name}.\nexport const CHOSEN = ${id};\n`);
put(path.join(src, 'icon.svg'), `${tileOf(id)}\n`);
put(path.join(docs, 'logo-light.svg'), `${lockupOf(id, LIGHT)}\n`);
put(path.join(docs, 'logo-dark.svg'), `${lockupOf(id, DARK)}\n`);
put(path.join(src, 'site.webmanifest'), `${JSON.stringify({
  name: NAME, short_name: NAME, description: DESCRIPTION, start_url: '/app/', scope: '/', display: 'standalone',
  background_color: '#ffffff', theme_color: TILE.bg,
  icons: [
    { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' }
  ]
}, null, 2)}\n`);

const browser = await launch();
try {
  const page = await browser.open('');
  const shot = async (html, width, height, file) => {
    await page.cdp('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: false });
    await page.cdp('Page.navigate', { url: `data:text/html;base64,${Buffer.from(html).toString('base64')}` });
    await page.until(`${path.basename(file)} to draw`, (w) => document.readyState === 'complete' && innerWidth === w, width);
    await page.run(async () => { await document.fonts.ready; await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); });
    const { data } = await page.cdp('Page.captureScreenshot', { format: 'png' });
    put(file, Buffer.from(data, 'base64'));
  };
  const icon = (size, file) => shot(`<!doctype html><meta charset="utf-8"><style>html,body{margin:0}svg{display:block}</style>${tileOf(id, { bleed: true, size })}`, size, size, file);
  await icon(180, path.join(src, 'apple-touch-icon.png'));
  await icon(192, path.join(src, 'icon-192.png'));
  await icon(512, path.join(src, 'icon-512.png'));
  await shot(socialCard(id), 1200, 630, path.join(src, 'og.png'));
  fs.copyFileSync(path.join(src, 'og.png'), path.join(docs, 'social-card.png'));
} finally { await browser.close(); }
console.log(`${concept(id).name} is now the logo. Rebuild to see it: npm run preview`);
