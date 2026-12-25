// node --test scripts/apply.test.mjs
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';

const root = path.join(import.meta.dirname, '..');
const products = JSON.parse(fs.readFileSync(path.join(root, 'icons/list.json'), 'utf8'));
const temp = t => { const d = fs.mkdtempSync(path.join(os.tmpdir(), 'ec-apply-')); t.after(() => fs.rmSync(d, { recursive: true, force: true })); return d; };
const page = (...head) => ['<!doctype html>', '<html>', '  <head>', ...head.map(l => '    ' + l), '  </head>', '  <body><link rel="icon" href="in-the-body"></body>', '</html>', ''].join('\n');
/** Runs the script in an app folder with this index page. */
function apply(cwd, index, product = 'store', script = path.join(root, 'scripts/apply.mjs')) {
  if (index !== undefined) { fs.mkdirSync(path.join(cwd, 'src'), { recursive: true }); fs.writeFileSync(path.join(cwd, 'src/index.html'), index); }
  const r = spawnSync(process.execPath, [script, product, 'public', 'src/index.html'], { cwd, encoding: 'utf8' });
  return { code: r.status, error: r.stderr, page: fs.existsSync(path.join(cwd, 'src/index.html')) ? fs.readFileSync(path.join(cwd, 'src/index.html'), 'utf8') : '' };
}
const head = product => fs.readFileSync(path.join(root, 'icons', product, 'head.html'), 'utf8').trim().split(/\r?\n/);

for (const { product } of products) test(`${product}: every file its page and manifest name is there, and the logo names the product`, t => {
  const cwd = temp(t), r = apply(cwd, page('<title>x</title>'), product);
  assert.equal(r.code, 0, r.error);
  const named = [...r.page.split('</head>')[0].matchAll(/href="\/([^"]+)"/g)].map(m => m[1]);
  const manifest = JSON.parse(fs.readFileSync(path.join(cwd, 'public/manifest.json'), 'utf8'));
  for (const f of [...named, ...manifest.icons.map(i => i.src)]) assert.ok(fs.statSync(path.join(cwd, 'public', f)).size > 0, f);
  assert.equal(r.page.split(`data-product="${product}"`).length, 2);
  assert.ok(!fs.existsSync(path.join(cwd, 'public/head.html')));
});

test('the old lines go, however they are written, and everything else stays', t => {
  const r = apply(temp(t), page(
    '<title>x</title>', '<meta content="#4f46e5" name=\'theme-color\' media="(prefers-color-scheme: dark)">', '<link rel="preconnect" href="https://a.example">',
    '<link href="data:image/svg+xml,<svg></svg>" type="image/svg+xml" rel="icon" />', '<link rel="alternate icon" href="/favicon.ico">', '<link rel="shortcut icon" href="a.ico">',
    '<link', '  rel="apple-touch-icon"', '  href="/logo.png">', '<link rel=manifest href=/m.json>', '<link rel="stylesheet" href="/icon.css">', '<meta name="description" content="manifest icon">'));
  assert.equal(r.code, 0, r.error);
  assert.equal(r.page, page('<title>x</title>', ...head('store'), '<link rel="preconnect" href="https://a.example">', '<link rel="stylesheet" href="/icon.css">', '<meta name="description" content="manifest icon">'));
});

test('a page without such lines gets them at the end of its head', t => {
  assert.equal(apply(temp(t), page('<title>x</title>')).page, page('<title>x</title>', ...head('store')));
});

test('a second run changes nothing, and another product replaces the first', t => {
  const cwd = temp(t), first = apply(cwd, page('<title>x</title>', '<link rel="icon" href="a">')), time = fs.statSync(path.join(cwd, 'src/index.html')).mtimeMs;
  assert.equal(apply(cwd).page, first.page);
  assert.equal(fs.statSync(path.join(cwd, 'src/index.html')).mtimeMs, time);
  assert.equal(apply(cwd, undefined, 'pos').page, page('<title>x</title>', ...head('pos')));
});

test('Windows line ends stay', t => {
  const r = apply(temp(t), page('<title>x</title>', '<link rel="icon" href="a">').replaceAll('\n', '\r\n'));
  assert.equal(r.page, page('<title>x</title>', ...head('store')).replaceAll('\n', '\r\n'));
});

test('it stops, says why and writes nothing', t => {
  const stops = (r, cwd, words) => { assert.equal(r.code, 1); assert.match(r.error, words); assert.ok(!fs.existsSync(path.join(cwd, 'public'))); };
  let cwd = temp(t);
  stops(apply(cwd, page(), 'shop'), cwd, /no product "shop"\. There are: accounts, store/);
  stops(apply(cwd, '<p>no head</p>'), cwd, /has no <\/head>/);
  cwd = temp(t);
  stops(apply(cwd), cwd, /index\.html does not exist/);

  // A copy of the package with something missing
  const copy = path.join(temp(t), 'ecapps-branding'), script = path.join(copy, 'scripts/apply.mjs');
  fs.cpSync(path.join(root, 'scripts'), path.join(copy, 'scripts'), { recursive: true });
  stops(apply(cwd, page(), 'store', script), cwd, /must copy "icons" and "scripts"/);
  fs.mkdirSync(path.join(copy, 'icons'));
  fs.copyFileSync(path.join(root, 'icons/list.json'), path.join(copy, 'icons/list.json'));
  fs.cpSync(path.join(root, 'icons/store'), path.join(copy, 'icons/store'), { recursive: true });
  fs.rmSync(path.join(copy, 'icons/store/icon-maskable-512.png'));
  stops(apply(cwd, page(), 'store', script), cwd, /icons\/store\/icon-maskable-512\.png is missing/);
});
