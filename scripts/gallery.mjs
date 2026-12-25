// Builds one self-contained page with every picture. Run: npm run gallery -- <output.html> [folder with Plus Jakarta Sans woff2 files]
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const [target = path.join(root, 'gallery.html'), fonts] = process.argv.slice(2);
const list = JSON.parse(fs.readFileSync(path.join(root, 'illustrations', 'list.json'), 'utf8'));
const css = fs.readFileSync(path.join(root, 'src', 'illustrations', 'illustrations.css'), 'utf8');
const svg = (name, small) => fs.readFileSync(path.join(root, 'illustrations', small ? 'small' : '', name + '.svg'), 'utf8').replace(/\s*\n\s*/g, '');
const font = (file, range) => fonts ? `@font-face{font-family:'Plus Jakarta Sans';font-weight:200 800;font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(path.join(fonts, file)).toString('base64')}) format('woff2');unicode-range:${range}}` : '';
const logo = file => fs.readFileSync(path.join(root, 'logos', file), 'utf8').match(/<linearGradient[\s\S]*?<\/linearGradient>|<rect x="10"[^>]*>|<path[^>]*>/g);

// Product tiles as they stand beside the sign-in text. Store: the mark from its logo. HR: the pin of its Android icon.
const storeMark = `<svg viewBox="10 15 70 70" aria-hidden="true"><defs>${logo('store-logo.svg')[0].replace('gradStore', 'gStore')}</defs>${logo('store-logo.svg').slice(1).join('').replace('gradStore', 'gStore')}</svg>`;
const hrMark = `<svg viewBox="0 0 70 70" aria-hidden="true"><defs><linearGradient id="gHr" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#6366f1"/><stop offset="1" stop-color="#4338ca"/></linearGradient></defs><rect width="70" height="70" rx="16" fill="url(#gHr)"/><path transform="translate(-14.500 -14.500) scale(.92)" fill="#fff" fill-rule="evenodd" d="M54,28c-11,0 -20,9 -20,20c0,14 20,33 20,33s20,-19 20,-33c0,-11 -9,-20 -20,-20zM51,58l-9,-9l3.5,-3.5l5.5,5.5l11.5,-11.5l3.5,3.5z"/></svg>`;

let tile = 0;
/** The same tile may stand on the page twice, so each copy gets its own gradient id. */
const own = mark => mark.replace(/\b(g[A-Z]\w+)\b/g, `$1-${tile}`) + (tile++, '');

const groups = [['For every app', p => !p.product], ['HR', p => p.product === 'hr'], ['Store', p => p.product === 'store'], ['POS', p => p.product === 'pos'], ['MasterFlow', p => p.product === 'masterflow'], ['Inv8', p => p.product === 'inv8'], ['PixOS', p => p.product === 'pixos'], ['SHLK', p => p.product === 'shlk'], ['Company site', p => p.product === 'ecapps'], ['DevSuite', p => p.product === 'devsuite'], ['Service Delivery', p => p.product === 'service-delivery'], ['Accounts', p => p.product === 'accounts']];
const card = p => `<article id="${p.name}"><header><h3>${p.shows}</h3><p>${p.use}</p><code>${p.name}</code></header>
<div class="pair${p.wide ? ' wide-art' : ''}">${['', ' dark'].map(d => `<div class="ground${d}"${p.product ? ` data-ec-art="${p.product}"` : ''}><div class="${p.wide ? 'w960' : 'w480'}">${svg(p.name)}</div><div class="row"><div class="${p.wide ? 'w480' : 'w240'}">${svg(p.name)}</div><div class="w96">${svg(p.name, true)}</div></div></div>`).join('')}</div></article>`;

const signIn = (product, name, mark, tagline) => `<div class="screen signin" data-ec-art="${product}"><div class="side"><div class="art">${svg('welcome')}</div></div><form onsubmit="return false"><div class="mark">${own(mark)}</div><h3>Sign in to ${name}</h3><p class="muted">Use your eCapps account</p>
<label>Email<input type="email" placeholder="name@example.com"></label><label>Password<input type="password" placeholder="Your password"></label><button class="btn primary wide">Sign in</button><p class="muted foot">No account yet? <a href="#mock-signin">Create an account</a></p></form></div>`;

const bar = (mark, name, links) => `<div class="bar"><span class="appmark">${own(mark)}</span><strong>${name}</strong>${links ? `<nav>${links.map((l, i) => `<span${i ? '' : ' class="on"'}>${l}</span>`).join('')}</nav>` : ''}</div>`;

const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>eCapps illustrations</title>
<style>
${font('plus-jakarta-sans-latin-wght-normal.woff2', 'U+0000-00FF,U+2000-206F,U+2212')}
${font('plus-jakarta-sans-latin-ext-wght-normal.woff2', 'U+0100-02BA,U+20A0-20C0')}
${css}
:root{--background:#f8fafc;--foreground:#0f172a;--card:#fff;--primary:#4f46e5;--muted:#f1f5f9;--muted-foreground:#64748b;--border:#e2e8f0;--field:#b9c4d3;--shadow:0 1px 2px rgba(15,23,42,.05)}
.dark{--background:#090d16;--foreground:#f8fafc;--card:#0f172a;--primary:#6366f1;--muted:#1e293b;--muted-foreground:#94a3b8;--border:#1e293b;--field:#334155;--shadow:0 1px 2px rgba(0,0,0,.35)}
*{box-sizing:border-box}body{margin:0;background:var(--background);color:var(--foreground);font:400 15px/1.5 'Plus Jakarta Sans','Segoe UI',system-ui,sans-serif;letter-spacing:-.011em}
main{max-width:1180px;margin:0 auto;padding:40px 24px 80px}h1,h2,h3{letter-spacing:-.02em;line-height:1.25;margin:0}h1{font-size:28px}h2{font-size:20px;margin:56px 0 16px}h3{font-size:16px}p{margin:0}
.lead{max-width:62ch;margin-top:8px;color:var(--muted-foreground)}.muted{color:var(--muted-foreground);font-size:14px}a{color:var(--primary);font-weight:500;text-decoration:none}
article{margin-bottom:24px;border:1px solid var(--border);border-radius:8px;background:var(--card);box-shadow:var(--shadow);overflow:hidden}article header{padding:16px 20px;border-bottom:1px solid var(--border)}article header p{color:var(--muted-foreground);font-size:14px;max-width:80ch}article code{font:12px ui-monospace,Consolas,monospace;color:var(--muted-foreground)}
.pair{display:grid;grid-template-columns:1fr 1fr}.ground{padding:16px;background:var(--card);min-width:0}.ground svg,.art svg{display:block;width:100%;height:auto}.w480{width:min(480px,100%);margin:0 auto}.wide-art{grid-template-columns:1fr!important}.w960{width:min(960px,100%);margin:0 auto}.row .w480{margin:0;min-width:0}.w240{width:min(240px,60%)}.w96{width:96px}.row{display:flex;justify-content:center;align-items:end;gap:40px;margin-top:16px}
.switch{display:flex;flex-wrap:wrap;gap:8px 16px;align-items:center;margin-bottom:16px}
.btn{display:inline-flex;justify-content:center;align-items:center;min-height:40px;padding:0 16px;border:1px solid var(--border);border-radius:6px;background:var(--card);color:var(--foreground);font:500 14px/1 inherit;font-family:inherit;cursor:pointer}.btn.primary{background:var(--primary);border-color:var(--primary);color:#fff}.wide{width:100%}
.btn:focus-visible,input:focus-visible,a:focus-visible{outline:2px solid #6366f1;outline-offset:2px}
.mocks{color:var(--foreground)}.mocks>h3{margin:32px 0 12px}.screen{border:1px solid var(--border);border-radius:8px;overflow:hidden;background:var(--background);box-shadow:0 4px 12px -2px rgba(15,23,42,.08)}
.bar{display:flex;align-items:center;gap:10px;height:56px;padding:0 16px;background:var(--card);border-bottom:1px solid var(--border)}.appmark{width:30px;height:30px}.appmark svg,.mark svg{display:block;width:100%;height:100%}.bar nav{display:flex;gap:4px;margin-left:12px;font-size:14px;font-weight:500;color:var(--muted-foreground)}.bar nav span{padding:8px 10px;border-radius:6px}.bar nav .on{background:color-mix(in srgb,var(--primary) 10%,transparent);color:var(--primary);font-weight:600}
.page{padding:24px}.head{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;align-items:end;padding-bottom:16px;margin-bottom:20px;border-bottom:1px solid var(--border)}.head h4{margin:0;font-size:20px;letter-spacing:-.02em}
.empty{display:flex;flex-direction:column;align-items:center;text-align:center;padding:24px 24px 40px;border:1px solid var(--border);border-radius:8px;background:var(--card)}.empty .art{width:min(280px,80%)}.empty strong{font-size:16px}.empty p{margin:4px 0 16px;max-width:38ch;color:var(--muted-foreground);font-size:14px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:20px}.signin{display:grid;grid-template-columns:1fr 1fr;background:var(--card)}.signin .side{display:grid;place-items:center;padding:0;background:color-mix(in srgb,var(--ec-art-accent) 5%,var(--card));border-right:1px solid var(--border)}.signin .art{width:100%;max-width:340px}.signin form{padding:32px 24px}.mark{width:48px;height:48px;margin-bottom:16px}.signin h3{font-size:20px}
label{display:block;margin-top:14px;font-size:13px;font-weight:500}input{display:block;width:100%;height:40px;margin-top:5px;padding:0 12px;border:1px solid var(--field);border-radius:6px;background:var(--card);color:var(--foreground);font:400 15px inherit;font-family:inherit}input::placeholder{color:var(--muted-foreground)}.signin .btn{margin-top:20px}.foot{margin-top:16px;text-align:center}
.pos{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.150fr);gap:20px;padding:20px}.panel{padding:20px;border:1px solid var(--border);border-radius:8px;background:var(--card)}.line{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px solid var(--border);font-size:14px}.line small{display:block;color:var(--muted-foreground)}.total{display:flex;justify-content:space-between;padding-top:14px;font-size:22px;font-weight:700;letter-spacing:-.02em}
.seg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.seg .btn.on{border-color:var(--primary);color:var(--primary);background:color-mix(in srgb,var(--primary) 8%,var(--card));font-weight:600}.pos .art{width:min(300px,86%);margin:8px auto 0}.setup{text-align:center}.setup strong{display:block;margin-top:14px}.setup p{margin:2px auto 16px;max-width:34ch;color:var(--muted-foreground);font-size:14px}
@media(max-width:980px){.two{grid-template-columns:1fr}}
@media(max-width:760px){main{padding:24px 16px 56px}.pair,.pos{grid-template-columns:1fr}.bar nav{display:none}.page,.pos{padding:16px}.signin{grid-template-columns:1fr}.signin .side{padding:4px 16px 8px;border-right:0;border-bottom:1px solid var(--border)}.signin .art{max-width:200px}.signin form{padding:24px 20px}.row{gap:24px}}
</style></head><body><main>
<h1>eCapps illustrations</h1><p class="lead">${list.length} pictures, each on light and dark at 480, 240 and 96 px wide. The 96 px one is its own, simpler drawing.</p>
${groups.map(([title, test]) => [title, list.filter(test)]).filter(([, l]) => l.length).map(([title, l]) => `<h2>${title}</h2>${l.map(card).join('\n')}`).join('\n')}
<h2 id="mock">In place</h2><div class="switch"><button class="btn" type="button" id="mode" aria-pressed="false">Show in dark</button><span class="muted">Examples only: drawn for this page, not taken from an app.</span></div>
<div class="mocks" id="mocks">
<h3 id="mock-empty">An empty list</h3><div class="screen" data-ec-art="hr">${bar(hrMark, 'eCapps HR', ['Leave', 'Attendance', 'Payslips'])}<div class="page"><div class="head"><div><h4>My leave</h4><p class="muted">Ask for days off. Your manager decides.</p></div></div><div class="empty"><div class="art">${svg('nothing-here-yet')}</div><strong>No leave requests yet</strong><p>When you ask for days off, you can follow the answer here.</p><button class="btn primary" type="button">Ask for leave</button></div></div></div>
<h3 id="mock-signin">Signing in, coming from two different products</h3><div class="two">${signIn('hr', 'eCapps HR', hrMark)}${signIn('store', 'eCapps Store', storeMark)}</div>
<h3 id="mock-pos">Payment at the counter, UPI not set up yet</h3><div class="screen" data-ec-art="pos">${bar(`<svg viewBox="10 15 70 70" aria-hidden="true"><defs>${logo('pos-logo.svg')[0].replace('gradPos', 'gPos')}</defs>${fs.readFileSync(path.join(root, 'logos', 'pos-logo.svg'), 'utf8').match(/<rect[^>]*>|<path[^>]*>/g).join('').replace('gradPos', 'gPos')}</svg>`, 'eCapps POS', ['Counter', 'Bills', 'Reports'])}<div class="pos"><div class="panel"><h4 style="margin:0 0 8px;font-size:16px">Bill</h4><div class="line"><span>Notebook, 200 pages<small>2 × ₹60</small></span><span>₹120</span></div><div class="line"><span>Ball pen, blue<small>5 × ₹10</small></span><span>₹50</span></div><div class="total"><span>To pay</span><span>₹170</span></div></div><div class="panel"><div class="seg"><button class="btn" type="button">Cash</button><button class="btn on" type="button">UPI</button><button class="btn" type="button">Card</button></div><div class="setup"><div class="art">${svg('pos-upi-payment')}</div><strong>Take UPI payments with a QR code</strong><p>Add your UPI ID, and every bill shows a code with the right amount.</p><button class="btn primary" type="button">Add your UPI ID</button></div></div></div></div>
</div></main>
<script>const b=document.getElementById('mode'),m=document.getElementById('mocks');b.onclick=()=>{const d=!m.classList.contains('dark');m.classList.toggle('dark',d);b.setAttribute('aria-pressed',d);b.textContent=d?'Show in light':'Show in dark'}</script>
</body></html>`;
fs.writeFileSync(target, html);
console.log(target, Math.round(html.length / 1024) + ' KB');
