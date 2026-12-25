// The example screens with the pictures in place, for the gallery and for the page /branding-kit of ecapps.in, which picks them by id.
// They need illustrations.css and gallery.css, the drawings they use as symbols, and the two scripts at the end of gallery.mjs.
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
export const read = (...p) => fs.readFileSync(path.join(root, ...p), 'utf8').replace(/\r/g, '');
export const list = JSON.parse(read('illustrations', 'list.json'));

/* ---------- Pictures: each drawing is in the page once and used from there ---------- */

export const symbol = (name, small) => read('illustrations', small ? 'small' : '', name + '.svg').trim().replace(/\n\s*/g, '')
  .replace(/^<svg [^>]*viewBox="([^"]+)"[^>]*>/, `<symbol id="${name}${small ? '-small' : ''}" viewBox="$1" fill="none" stroke-linecap="round" stroke-linejoin="round">`).replace(/<\/svg>$/, '</symbol>');
export const wide = new Set(list.filter(p => p.wide).map(p => p.name));
export const picture = (name, small) => `<svg class="picture" viewBox="${small ? '0 0 96 72' : wide.has(name) ? '0 0 960 360' : '0 0 480 360'}" aria-hidden="true"><use href="#${name}${small ? '-small' : ''}"/></svg>`;

/* ---------- App tiles, as they stand beside a product's name ---------- */

const logo = file => { const s = read('logos', file); return `<svg viewBox="10 15 70 70" aria-hidden="true">${s.match(/<defs>[\s\S]*?<\/defs>/)[0]}${s.slice(s.indexOf('</defs>') + 7).match(/<(?:rect|path|circle|line|polyline)[^>]*>/g).join('')}</svg>`; };
const marks = {
  store: logo('store-logo.svg'),
  pos: logo('pos-logo.svg'),
  // the pin of its Android icon
  hr: '<svg viewBox="0 0 70 70" aria-hidden="true"><defs><linearGradient id="gradHr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#4338ca"/></linearGradient></defs><rect width="70" height="70" rx="16" fill="url(#gradHr)"/><path transform="translate(-14.500 -14.500) scale(.92)" fill="#fff" fill-rule="evenodd" d="M54,28c-11,0 -20,9 -20,20c0,14 20,33 20,33s20,-19 20,-33c0,-11 -9,-20 -20,-20zM51,58l-9,-9l3.500,-3.500l5.500,5.500l11.500,-11.500l3.500,3.500z"/></svg>',
  masterflow: read('icons', 'masterflow', 'icon.svg').trim().replace(' xmlns="http://www.w3.org/2000/svg"', ' aria-hidden="true"').replace('id="g"', 'id="gradMf"').replace('url(#g)', 'url(#gradMf)'),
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
  id: `sign-in-${product}`,
  title: `Sign in, coming from ${name}`, product,
  screen: () => `<div class="signin"><div class="panel"><div class="art">${picture('welcome')}</div><p>${line}</p></div>
<div class="form"><div class="tile">${mark(product)}</div><h4>Sign in to ${name}</h4><p class="muted">Use your eCapps account</p>
<label>Email<span class="field">name@example.com</span></label><label>Password<span class="field">Your password</span></label><p class="right"><a>Forgot password?</a></p>${button('Sign in')}<p class="muted foot">No account yet? <a>Create an account</a></p></div></div>`,
});

export const screens = [
  signIn('hr', 'eCapps HR', 'Attendance, expenses and payroll'),
  signIn('store', 'eCapps Store', 'Sell online'),
  signIn('pos', 'eCapps POS', 'The billing counter for your shop'),
  signIn('masterflow', 'MasterFlow', 'Run a school or college'),
  { id: 'empty-list', title: 'An empty list: products in eCapps Store', product: 'store',
    screen: app('store', 'eCapps Store', { side: ['Orders', 'Products', 'Categories', 'Enquiries', 'Sales', 'Online shop', 'Connections', 'Staff', 'Store details'], on: 'Products' }, phone => `
<div class="head"><div><h4>Products</h4><p class="muted">What you sell, and how much of it is left.</p></div><div class="actions">${phone ? '' : button('From a file', false)}${button('Add product')}</div></div>
<div class="empty"><div class="art">${picture('store-first-product')}</div><h5>No products yet</h5><p>Products you add appear here and in the POS.</p>${button('Add product')}</div>`) },
  { id: 'first-visit', title: 'A first visit: eCapps HR', product: 'hr',
    screen: app('hr', 'eCapps HR', {}, () => `
<div class="first"><div><h4>Know who is at which site, and pay everyone right</h4><p>Your staff check in from their phones at the site. You see their attendance, approve what they spent, and run payroll from it.</p><div class="actions">${button('Set up your company')}${button('Sign in', false)}</div></div><div class="art">${picture('hr-check-in-site')}</div></div>`) },
  { id: 'no-internet', title: 'No internet: MasterFlow', product: 'masterflow',
    screen: app('masterflow', 'MasterFlow', { side: ['Dashboard', '# Academics', 'Courses', 'Timetable', 'Attendance', 'Exams', 'Marks', '# Campus', 'Library', 'Transport', 'Canteen and shops', 'Events'], on: 'Dashboard' }, () => `
<div class="empty plain"><div class="art">${picture('no-internet')}</div><h5>No internet connection</h5><p>Please check your internet connection and try again.</p>${button('Try again')}</div>`) },
  { id: 'payment-received', title: 'Payment received: eCapps POS', product: 'pos',
    screen: app('pos', 'eCapps POS', { top: ['Counter', 'Bills', 'Cash', 'Reports', 'Settings'], on: 'Counter' }, phone => `
<div class="empty paid"><div class="art">${picture('payment-received')}</div><h5>Payment received</h5><p>The bill is saved.</p>
<dl><div><dt>Bill</dt><dd>${blank(72)}</dd></div><div><dt>Paid by</dt><dd>${blank(48)}</dd></div><div class="sum"><dt>Total</dt><dd>${blank(96)}</dd></div></dl><div class="actions">${button('Print', false)}${button(phone ? 'New bill' : 'New bill (F9)')}</div></div>`) },
];
export const mock = s => `<article class="mock"><h3>${s.title}</h3><div class="sizes">
<figure class="wide"><figcaption>Desktop</figcaption><div class="fit"><div class="screen desk" data-ec-art="${s.product}" inert>${s.screen(false)}</div></div></figure>
<figure class="narrow"><figcaption>Phone</figcaption><div class="screen phone" data-ec-art="${s.product}" inert>${s.screen(true)}</div></figure></div></article>`;
