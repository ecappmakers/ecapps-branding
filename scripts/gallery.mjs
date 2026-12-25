// Builds one page that opens without a server: the pictures in place on real screens, then every picture by product.
// Run: npm run gallery -- <output.html> [folder with Plus Jakarta Sans woff2 files]
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const [target = path.join(root, 'gallery.html'), fonts] = process.argv.slice(2);
const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8').replace(/\r/g, '');
const list = JSON.parse(read('illustrations', 'list.json'));
const escape = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const font = (file, range) => fonts ? `@font-face{font-family:'Plus Jakarta Sans';font-weight:200 800;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fonts, file)).toString('base64')}) format('woff2');unicode-range:${range}}` : '';

/* ---------- Pictures: each drawing is in the page once and used from there ---------- */

const symbol = (name, small) => read('illustrations', small ? 'small' : '', name + '.svg').trim().replace(/\n\s*/g, '')
  .replace(/^<svg [^>]*viewBox="([^"]+)"[^>]*>/, `<symbol id="${name}${small ? '-small' : ''}" viewBox="$1" fill="none" stroke-linecap="round" stroke-linejoin="round">`).replace(/<\/svg>$/, '</symbol>');
const sprite = list.flatMap(p => [symbol(p.name), symbol(p.name, true)]).join('\n');
const wide = new Set(list.filter(p => p.wide).map(p => p.name));
const picture = (name, small) => `<svg class="picture" viewBox="${small ? '0 0 96 72' : wide.has(name) ? '0 0 960 360' : '0 0 480 360'}" aria-hidden="true"><use href="#${name}${small ? '-small' : ''}"/></svg>`;

/* ---------- App tiles, as they stand beside a product's name ---------- */

const logo = file => { const s = read('logos', file); return `<svg viewBox="10 15 70 70" aria-hidden="true">${s.match(/<defs>[\s\S]*?<\/defs>/)[0]}${s.slice(s.indexOf('</defs>') + 7).match(/<(?:rect|path|circle|line|polyline)[^>]*>/g).join('')}</svg>`; };
const marks = {
  store: logo('store-logo.svg'),
  pos: logo('pos-logo.svg'),
  // the pin of its Android icon
  hr: '<svg viewBox="0 0 70 70" aria-hidden="true"><defs><linearGradient id="gradHr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#4338ca"/></linearGradient></defs><rect width="70" height="70" rx="16" fill="url(#gradHr)"/><path transform="translate(-14.500 -14.500) scale(.92)" fill="#fff" fill-rule="evenodd" d="M54,28c-11,0 -20,9 -20,20c0,14 20,33 20,33s20,-19 20,-33c0,-11 -9,-20 -20,-20zM51,58l-9,-9l3.500,-3.500l5.500,5.500l11.500,-11.500l3.500,3.500z"/></svg>',
  // frontend/public/favicon.svg of MasterFlow, without its soft shadow
  masterflow: '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><defs><linearGradient id="gradMf" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#4F46E5"/><stop offset=".5" stop-color="#2563EB"/><stop offset="1" stop-color="#0F172A"/></linearGradient></defs><rect width="64" height="64" rx="16" fill="url(#gradMf)"/><path d="M32 14L52 24L32 34L12 24z" fill="#fff"/><path d="M20 28.500V38.500C20 44 25.500 48 32 48S44 44 44 38.500V28.500L32 34.500z" fill="#E2E8F0"/><circle cx="32" cy="24" r="3" fill="#F9B934"/><path d="M32 24L48 27V38" stroke="#FCD34D" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="48" cy="39" r="2.500" fill="#F59E0B"/><path d="M25 43C27.200 44.300 29.500 45 32 45S36.800 44.300 39 43" stroke="#38BDF8" stroke-width="2" stroke-linecap="round"/></svg>',
};
let copy = 0;
/** The same tile stands on the page more than once, so each copy gets its own gradient id. */
const mark = product => marks[product].replace(/\b(grad[A-Z]\w+)\b/g, `$1-${copy}`) + (copy++, '');

/* ---------- Screens. Menus and texts follow the apps; figures are left as grey bars ---------- */

const button = (text, primary = true) => `<span class="btn${primary ? ' primary' : ''}">${text}</span>`;
const blank = width => `<i class="blank" style="width:${width}px"></i>`;
const menuIcon = '<svg class="menu" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>';
const links = (items, on) => items.map(l => l.startsWith('# ') ? `<b>${l.slice(2)}</b>` : `<span${l === on ? ' class="on"' : ''}>${l}</span>`).join('');
/** The shared page frame: a menu at the side or, for the counter, across the top. On phones it is behind the menu button. */
const app = (product, name, { side, top, on }, body) => phone => `<div class="bar">${phone && (side || top) ? menuIcon : ''}<span class="tile">${mark(product)}</span><strong>${name}</strong>${!phone && top ? `<nav>${links(top, on)}</nav>` : ''}</div>
<div class="body">${!phone && side ? `<nav class="side">${links(side, on)}</nav>` : ''}<div class="page">${body(phone)}</div></div>`;

const signIn = (product, name, line) => ({
  title: `Sign in, coming from ${name}`, product,
  screen: () => `<div class="signin"><div class="panel"><div class="art">${picture('welcome')}</div><p>${line}</p></div>
<div class="form"><div class="tile">${mark(product)}</div><h4>Sign in to ${name}</h4><p class="muted">Use your eCapps account</p>
<label>Email<span class="field">name@example.com</span></label><label>Password<span class="field">Your password</span></label><p class="right"><a>Forgot password?</a></p>${button('Sign in')}<p class="muted foot">No account yet? <a>Create an account</a></p></div></div>`,
});

const screens = [
  signIn('hr', 'eCapps HR', 'Attendance, expenses and payroll'),
  signIn('store', 'eCapps Store', 'Sell online'),
  signIn('pos', 'eCapps POS', 'The billing counter for your shop'),
  signIn('masterflow', 'MasterFlow', 'Run a school or college'),
  { title: 'An empty list: products in eCapps Store', product: 'store',
    screen: app('store', 'eCapps Store', { side: ['Orders', 'Products', 'Categories', 'Enquiries', 'Sales', 'Online shop', 'Connections', 'Staff', 'Store details'], on: 'Products' }, phone => `
<div class="head"><div><h4>Products</h4><p class="muted">What you sell, and how much of it is left.</p></div><div class="actions">${phone ? '' : button('From a file', false)}${button('Add product')}</div></div>
<div class="empty"><div class="art">${picture('store-first-product')}</div><h5>No products yet</h5><p>Products you add appear here and in the POS.</p>${button('Add product')}</div>`) },
  { title: 'A first visit: eCapps HR', product: 'hr',
    screen: app('hr', 'eCapps HR', {}, () => `
<div class="first"><div><h4>Know who is at which site, and pay everyone right</h4><p>Your staff check in from their phones at the site. You see their attendance, approve what they spent, and run payroll from it.</p><div class="actions">${button('Set up your company')}${button('Sign in', false)}</div></div><div class="art">${picture('hr-check-in-site')}</div></div>`) },
  { title: 'No internet: MasterFlow', product: 'masterflow',
    screen: app('masterflow', 'MasterFlow', { side: ['Dashboard', '# Academics', 'Courses', 'Timetable', 'Attendance', 'Exams', 'Marks', '# Campus', 'Library', 'Transport', 'Canteen and shops', 'Events'], on: 'Dashboard' }, () => `
<div class="empty plain"><div class="art">${picture('no-internet')}</div><h5>No internet connection</h5><p>Please check your internet connection and try again.</p>${button('Try again')}</div>`) },
  { title: 'Payment received: eCapps POS', product: 'pos',
    screen: app('pos', 'eCapps POS', { top: ['Counter', 'Bills', 'Cash', 'Reports', 'Settings'], on: 'Counter' }, phone => `
<div class="empty paid"><div class="art">${picture('payment-received')}</div><h5>Payment received</h5><p>The bill is saved.</p>
<dl><div><dt>Bill</dt><dd>${blank(72)}</dd></div><div><dt>Paid by</dt><dd>${blank(48)}</dd></div><div class="sum"><dt>Total</dt><dd>${blank(96)}</dd></div></dl><div class="actions">${button('Print', false)}${button(phone ? 'New bill' : 'New bill (F9)')}</div></div>`) },
];
const mock = s => `<article class="mock"><h3>${s.title}</h3><div class="sizes">
<figure class="wide"><figcaption>Desktop</figcaption><div class="fit"><div class="screen desk" data-ec-art="${s.product}" inert>${s.screen(false)}</div></div></figure>
<figure class="narrow"><figcaption>Phone</figcaption><div class="screen phone" data-ec-art="${s.product}" inert>${s.screen(true)}</div></figure></div></article>`;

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
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>eCapps illustrations</title>
<style>
${font('plus-jakarta-sans-latin-wght-normal.woff2', 'U+0000-00FF,U+2000-206F,U+2212')}
${read('src', 'illustrations', 'illustrations.css')}
${read('scripts', 'gallery.css')}
</style></head><body>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${sprite}</svg>
<main>
<header class="top"><h1>eCapps illustrations</h1><p>${list.length} pictures in one style. First how they look on our screens, then every picture on light and dark, with the simpler drawing for small places beside it.</p>
<nav aria-label="On this page"><a href="#screens">On our screens</a>${groups.map(g => `<a href="#${g.id}">${g.name} <span>${g.pictures.length}</span></a>`).join('')}</nav></header>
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
