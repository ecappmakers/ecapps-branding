// Builds one page that opens without a server: the tab and home-screen icons, the pictures in place on real screens, then every picture by product.
// Run: npm run gallery -- <output.html> [folder with Plus Jakarta Sans woff2 files]
import fs from 'node:fs';
import path from 'node:path';
import { list, mock, picture, read, screens, symbol } from './screens.mjs';

const root = path.join(import.meta.dirname, '..');
const [target = path.join(root, 'gallery.html'), fonts] = process.argv.slice(2);
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const font = (file, range) => fonts ? `@font-face{font-family:'Plus Jakarta Sans';font-weight:200 800;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fonts, file)).toString('base64')}) format('woff2');unicode-range:${range}}` : '';

const sprite = list.flatMap(p => [symbol(p.name), symbol(p.name, true)]).join('\n');

/* ---------- Icons: the finished files, as they come out of npm run icons ---------- */

const icons = JSON.parse(read('icons', 'list.json'));
const file = (...p) => `data:image/${p.at(-1).endsWith('svg') ? 'svg+xml' : 'png'};base64,${fs.readFileSync(path.join(root, ...p)).toString('base64')}`;
const img = (src, size, kind = '') => `<img src="${src}" width="${size}" height="${size}" alt=""${kind && ` class="${kind}"`}>`;
const both = body => ['', ' dark'].map(d => `<div class="ground${d}">${body}</div>`).join('');
const tabs = `<div class="tabs">${icons.map(p => `<span>${img(file('icons', p.product, 'icon-16.png'), 16)}<i>${p.short}</i></span>`).join('')}</div>`;
const iconCard = p => {
  const f = name => file('icons', p.product, name);
  return `<article class="card" id="i-${p.product}"><div class="grounds">${both(`<div class="icons">${img(f('icon-192.png'), 96)}${img(f('icon-maskable-192.png'), 64, 'round')}${img(f('apple-touch-icon.png'), 64, 'phone-cut')}${img(f('icon-32.png'), 32)}${img(f('icon-16.png'), 16)}</div>`)}</div>
<div class="about"><h3>${escape(p.name)}</h3><code>icons/${p.product}/</code></div></article>`;
};
const proposal = (folder, title, text, body) => `<article class="card"><div class="grounds">${both(`<div class="icons">${body}</div>`)}</div><div class="about"><h3>${title}</h3><p>${text}</p><code>${folder}</code></div></article>`;
const cap = name => file('logos', 'masterflow-proposal', name);
// An SVG shown as an image can't load a second file, so the logo goes inside it; the page holds it once, as a background
const studio = 'data:image/svg+xml;base64,' + Buffer.from(read('icons', 'source', 'madhu-manish-studio-small.svg').replace('madhu-manish-studio.png', file('icons', 'source', 'madhu-manish-studio.png'))).toString('base64');
const iconPart = `<section id="icons"><div class="title"><div><h2>Icons</h2><p>One set for each product, made from the mark it already has. First a row of browser tabs, then each icon: large, cut round as on an Android home screen, with the corners of an iPhone, and in 32 and 16 px.</p></div></div>
<div class="card strip">${both(tabs)}</div>
<div class="cards">${icons.map(iconCard).join('\n')}</div>
<h3 class="next">Not in use: two proposals that need the owner's yes</h3>
<div class="cards">${proposal('logos/masterflow-proposal/', 'MasterFlow: a cap without the M', 'Plain blue, easier to read when very small. Until then the web and the Android app share the cap of the Android app, above.', `${img(cap('icon-192.png'), 96)}${img(cap('icon-full-192.png'), 64, 'round')}${img(cap('icon-180.png'), 64, 'phone-cut')}${img(cap('icon-32.png'), 32)}${img(cap('icon-16.png'), 16)}`)}
${proposal('icons/source/madhu-manish-studio-small.svg', 'Studio: only the middle of the logo in browser tabs', 'The words and the person can\'t be made out at 16 px. The full logo stays everywhere else.', [96, 32, 16].map(s => `<i class="studio" style="width:${s}px;height:${s}px"></i>`).join(''))}</div></section>`;

/* ---------- Every picture, by product ---------- */

const groups = [
  ['shared', 'For every app', null, 'In indigo here. In an app they take its colour.'],
  ['hr', 'eCapps HR', 'hr'], ['store', 'eCapps Store', 'store'], ['pos', 'eCapps POS', 'pos'], ['masterflow', 'MasterFlow', 'masterflow'],
  ['inv8', 'Inv8', 'inv8'], ['pixos', 'PixOS', 'pixos', 'For the pages inside the app. The landing page keeps its own design.'], ['shlk', 'SHLK', 'shlk'],
  ['devsuite', 'DevSuite', 'devsuite'], ['service-delivery', 'Service Delivery', 'service-delivery'], ['ecapps', 'Company site', 'ecapps'],
  ['friends-electricals', 'Friends Electricals', 'friends-electricals', 'One for each group of goods on its website.'],
].map(([id, name, product, note]) => ({ id, name, note, pictures: list.filter(p => p.product === product) })).filter(g => g.pictures.length);
const missing = list.filter(p => !groups.some(g => g.pictures.includes(p)));
if (missing.length) throw new Error('Not in any group: ' + missing.map(p => p.name).join(', '));
const card = p => `<article class="card${p.wide ? ' across' : ''}" id="p-${p.name}"><div class="grounds">${['', ' dark'].map(d => `<div class="ground${d}"${p.product ? ` data-ec-art="${p.product}"` : ''}>${picture(p.name)}<div class="tiny">${picture(p.name, true)}</div></div>`).join('')}</div>
<div class="about"><h3>${escape(p.shows)}</h3><p>${escape(p.use)}</p><code>${p.name}</code></div></article>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>eCapps icons and illustrations</title>
<style>
${font('plus-jakarta-sans-latin-wght-normal.woff2', 'U+0000-00FF,U+2000-206F,U+2212')}
${read('src', 'illustrations', 'illustrations.css')}
${read('scripts', 'gallery.css')}
.studio { background: url(${studio}) 0 0 / 100%; }
</style></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${sprite}</svg>
<main>
<header class="top"><h1>eCapps icons and illustrations</h1><p>Icons for ${icons.length} products and ${list.length} pictures in one style. First the icons, then how the pictures look on our screens, then every picture on light and dark, with the simpler drawing for small places beside it.</p>
<nav aria-label="On this page"><a href="#icons">Icons <span>${icons.length}</span></a><a href="#screens">On our screens</a>${groups.map(g => `<a href="#${g.id}">${g.name} <span>${g.pictures.length}</span></a>`).join('')}</nav></header>
${iconPart}
<section id="screens"><div class="title"><div><h2>On our screens</h2><p>Examples for this page, not screenshots. Menus and texts follow the apps; grey bars stand where the app fills in its own figures.</p></div>
<div class="switch" role="group" aria-label="Show the screens in"><button type="button" aria-pressed="true" data-mode="light">Light</button><button type="button" aria-pressed="false" data-mode="dark">Dark</button></div></div>
${screens.map(mock).join('\n')}</section>
${groups.map(g => `<section id="${g.id}"><div class="title"><div><h2>${g.name}</h2>${g.note ? `<p>${g.note}</p>` : ''}</div></div><div class="cards">${g.pictures.map(card).join('\n')}</div></section>`).join('\n')}
</main>
<script>
// The desktop screens are drawn 1040 px wide and made smaller to fit
const fit = new ResizeObserver(all => all.forEach(({ target }) => { const s = target.firstElementChild, k = Math.min(1, target.clientWidth / 1040); s.style.transform = 'scale(' + k + ')'; target.style.height = s.offsetHeight * k + 'px'; }));
document.querySelectorAll('.fit').forEach(f => fit.observe(f));
const modes = document.querySelectorAll('[data-mode]');
modes.forEach(b => b.onclick = () => { modes.forEach(o => o.setAttribute('aria-pressed', o === b)); document.querySelectorAll('.screen').forEach(s => s.classList.toggle('dark', b.dataset.mode === 'dark')); });
</script>
</body></html>`;
fs.writeFileSync(target, html);
console.log(target, Math.round(html.length / 1024) + ' KB');
