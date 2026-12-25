// Makes every tab and home-screen file in icons/<product>/ from icons/source/*.svg and icons/list.json.
// "small": true in the list takes icons/source/<product>-small.svg for 16 and 32 px and for icon.svg.
// Run: npm run icons. It draws with the Edge or Chrome of this PC (or the one named in BROWSER) and needs no package.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const root = path.join(import.meta.dirname, '..', 'icons');
const source = path.join(root, 'source');
const list = JSON.parse(fs.readFileSync(path.join(root, 'list.json'), 'utf8'));
const SAFE = 0.4; // a phone may cut away everything outside this radius of a maskable icon

const browser = [process.env.BROWSER, ...['ProgramFiles(x86)', 'ProgramFiles', 'LOCALAPPDATA'].map(v => process.env[v]).filter(Boolean)
  .flatMap(p => [path.join(p, 'Microsoft/Edge/Application/msedge.exe'), path.join(p, 'Google/Chrome/Application/chrome.exe')]),
  '/usr/bin/chromium', '/usr/bin/google-chrome'].find(p => p && fs.existsSync(p));
if (!browser) throw new Error('No Edge or Chrome found. Name one in BROWSER.');

const problems = [];
/** A drawing with its bitmap, if it has one, put inside. */
function read(name) {
  const svg = fs.readFileSync(path.join(source, name + '.svg'), 'utf8').replace(/\r/g, '');
  const bad = (test, text) => { if (test) problems.push(`icons/source/${name}.svg: ${text}`); };
  const [, , , w, h] = svg.match(/viewBox="([\d.]+) ([\d.]+) ([\d.]+) ([\d.]+)"/) ?? [];
  bad(!w || w !== h, 'the viewBox must be square');
  bad(/<(script|style|text|foreignObject|use|filter)\b|\son\w+=/i.test(svg), 'has a script, style, text or filter');
  bad(!svg.includes('<g id="mark"'), 'the mark must be in <g id="mark">');
  return svg.replace(/href="([\w-]+\.png)"/g, (_, f) => `href="data:image/png;base64,${fs.readFileSync(path.join(source, f)).toString('base64')}"`);
}

/** An iPhone only rounds the corners, so its icon needs less empty ground than a maskable one. */
const closer = svg => svg.replace(/viewBox="([^"]+)"/, (_, box) => { const [x, y, w] = box.split(' ').map(Number), cut = w * 0.055; return `viewBox="${x + cut} ${y + cut} ${w - 2 * cut} ${w - 2 * cut}"`; });

const jobs = list.flatMap(p => {
  const tab = read(p.product), home = read(p.product + '-maskable'), small = p.small ? read(p.product + '-small') : tab;
  return [
    ...[16, 32, 48, 192, 512].map(size => ({ product: p.product, file: `icon-${size}.png`, svg: size < 48 ? small : tab, size })),
    ...(p.windows ? [{ product: p.product, file: 'icon-256.png', svg: tab, size: 256 }] : []),
    { product: p.product, file: 'apple-touch-icon.png', svg: closer(home), size: 180 },
    ...[192, 512].map(size => ({ product: p.product, file: `icon-maskable-${size}.png`, svg: home, size })),
    // only looked at: the mark without its ground, to see that all of it is in the safe circle
    { product: p.product, check: true, svg: home.replace(/<rect [^>]*\/>(?=\s*<g id="mark")/, ''), size: 200 },
  ];
});
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

const page = `<!doctype html><meta charset="utf-8"><pre id="out"></pre><script>
const jobs = ${JSON.stringify(jobs.map(({ svg, size, check }) => ({ svg, size, check }))).replace(/</g, '\\u003c')};
(async () => {
  const done = [];
  for (const { svg, size, check } of jobs) {
    // Drawn four times as large and brought down here: the browser sprinkles colour ramps with noise, which makes files five times as big
    const large = size * 4;
    const picture = new Image();
    picture.src = 'data:image/svg+xml,' + encodeURIComponent(svg.replace('<svg ', '<svg width="' + large + '" height="' + large + '" '));
    await picture.decode();
    const canvas = Object.assign(document.createElement('canvas'), { width: large, height: large });
    const pen = canvas.getContext('2d', { willReadFrequently: true });
    pen.imageSmoothingQuality = 'high';
    pen.drawImage(picture, 0, 0, large, large);
    const from = pen.getImageData(0, 0, large, large).data, to = new ImageData(size, size);
    let reach = 0;
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (let v = 0; v < 4; v++) for (let u = 0; u < 4; u++) {
        const i = ((y * 4 + v) * large + x * 4 + u) * 4, solid = from[i + 3];
        r += from[i] * solid; g += from[i + 1] * solid; b += from[i + 2] * solid; a += solid;
      }
      if (a) to.data.set([r / a, g / a, b / a, a / 16].map(Math.round), (y * size + x) * 4);
      if (a / 16 > 40) reach = Math.max(reach, Math.hypot(x + .5 - size / 2, y + .5 - size / 2) / size);
    }
    if (check) { done.push(reach); continue; }
    canvas.width = canvas.height = size;
    pen.putImageData(to, 0, 0);
    done.push(canvas.toDataURL('image/png').split(',')[1]);
  }
  document.getElementById('out').textContent = 'START' + JSON.stringify(done) + 'END';
})().catch(e => document.getElementById('out').textContent = 'FAILED ' + e);
</script>`;

const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'ec-icons-'));
let results;
try {
  fs.writeFileSync(path.join(temp, 'page.html'), page);
  const dom = execFileSync(browser, ['--headless', '--disable-gpu', '--no-first-run', '--disable-extensions', '--force-device-scale-factor=1', `--user-data-dir=${path.join(temp, 'profile')}`,
    '--virtual-time-budget=60000', '--dump-dom', pathToFileURL(path.join(temp, 'page.html')).href], { encoding: 'utf8', maxBuffer: 256 << 20, timeout: 240_000, stdio: ['ignore', 'pipe', 'ignore'] });
  results = JSON.parse(dom.match(/START(\[[^\]]*\])END/)?.[1] ?? 'null');
  if (!results) throw new Error('The browser drew nothing. ' + (dom.match(/FAILED[^<]*/)?.[0] ?? ''));
} finally {
  // Edge can hold its folder for a moment after it ends
  try { fs.rmSync(temp, { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch { console.warn('Left behind: ' + temp); }
}

/** Windows icon file: the PNGs one after another behind a small table. */
function ico(files) {
  const head = Buffer.alloc(6 + 16 * files.length);
  head.writeUInt16LE(1, 2); head.writeUInt16LE(files.length, 4);
  let at = head.length;
  files.forEach((png, i) => {
    const o = 6 + 16 * i, size = png.readUInt32BE(16);
    head[o] = head[o + 1] = size % 256; // 0 means 256
    head.writeUInt16LE(1, o + 4); head.writeUInt16LE(32, o + 6); head.writeUInt32LE(png.length, o + 8); head.writeUInt32LE(at, o + 12);
    at += png.length;
  });
  return Buffer.concat([head, ...files]);
}

const png = {};
jobs.forEach((j, i) => {
  if (!j.check) (png[j.product] ??= {})[j.file] = Buffer.from(results[i], 'base64');
  else if (results[i] > SAFE + 0.005) problems.push(`${j.product}: the mark of the maskable icon reaches ${results[i].toFixed(3)} from the middle, more than ${SAFE}`);
});
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

for (const p of list) {
  const all = png[p.product], files = { ...all };
  files['favicon.ico'] = ico([all['icon-16.png'], all['icon-32.png'], all['icon-48.png']]);
  if (p.windows) files['windows.ico'] = ico([16, 32, 48, 256].map(s => all[`icon-${s}.png`]));
  if (!p.bitmap) files['icon.svg'] = read(p.product + (p.small ? '-small' : '')).replace(/\s*<!--[\s\S]*?-->/g, '').replace(/\n\s*/g, '') + '\n';
  files['manifest.json'] = JSON.stringify({
    name: p.name, short_name: p.short, ...(p.description && { description: p.description }), lang: 'en-IN', id: p.start, start_url: p.start, ...(p.scope && { scope: p.scope }), display: p.display, background_color: '#ffffff', ...(p.theme && { theme_color: p.theme }),
    icons: ['icon', 'icon-maskable'].flatMap(n => [192, 512].map(s => ({ src: `${n}-${s}.png`, sizes: `${s}x${s}`, type: 'image/png', purpose: n === 'icon' ? 'any' : 'maskable' }))),
  }, null, 2) + '\n';
  files['head.html'] = [
    '<link rel="icon" href="/favicon.ico" sizes="48x48">',
    // data-product is on the sharpest one: the shared header shows that picture as the product's logo
    p.bitmap ? '<link rel="icon" type="image/png" sizes="32x32" href="/icon-32.png">' : `<link rel="icon" type="image/svg+xml" sizes="any" href="/icon.svg" data-product="${p.product}">`,
    `<link rel="apple-touch-icon" href="/apple-touch-icon.png"${p.bitmap ? ` data-product="${p.product}"` : ''}>`, '<link rel="manifest" href="/manifest.json">', ...(p.theme ? [`<meta name="theme-color" content="${p.theme}">`] : []),
  ].join('\n') + '\n';
  const folder = path.join(root, p.product);
  fs.mkdirSync(folder, { recursive: true });
  for (const f of fs.readdirSync(folder)) if (!(f in files)) fs.rmSync(path.join(folder, f));
  for (const [f, data] of Object.entries(files)) fs.writeFileSync(path.join(folder, f), data);
}
console.log(`${list.length} products, ${jobs.filter(j => !j.check).length} PNG files`);
