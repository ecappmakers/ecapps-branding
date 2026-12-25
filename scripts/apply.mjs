// Puts a product's icons into an app, before every build and every local start:
//   node ../ecapps-branding/scripts/apply.mjs <product> <public folder> <index.html> [more index pages]
// Copies icons/<product>/ into the folder that the site serves as "/", and puts the lines of its head.html into the
// index page in place of the icon, manifest and theme-color lines there. Without changes in the icons a second run
// changes nothing. It ends with an error if anything is missing, so that no app is built without its icons. No packages.
import fs from 'node:fs';
import path from 'node:path';

const icons = path.join(import.meta.dirname, '..', 'icons');
const stop = text => { console.error(`ecapps-branding: ${text}`); process.exit(1); };
const read = file => fs.readFileSync(file, 'utf8');

const [product, publicFolder, ...pages] = process.argv.slice(2);
if (!pages.length) stop('say which product, folder and page: node apply.mjs store public src/index.html');
if (!fs.existsSync(path.join(icons, 'list.json'))) stop(`${icons} is missing. The Dockerfile must copy "icons" and "scripts" of ecapps-branding, not only "src".`);
const known = JSON.parse(read(path.join(icons, 'list.json'))).map(p => p.product);
if (!known.includes(product)) stop(`there is no product "${product}". There are: ${known.join(', ')}.`);

// Everything is looked at before anything is written
const from = path.join(icons, product);
const need = file => fs.existsSync(path.join(from, file)) || stop(`icons/${product}/${file} is missing. Run "npm run icons" in ecapps-branding.`);
['head.html', 'manifest.json', 'favicon.ico'].forEach(need);
const lines = read(path.join(from, 'head.html')).split(/\r?\n/).filter(Boolean);
for (const line of lines) { const file = line.match(/href="\/([^"]+)"/)?.[1]; if (file) need(file); }
for (const icon of JSON.parse(read(path.join(from, 'manifest.json'))).icons) need(icon.src);

const TAG = /[ \t]*<(?:link|meta)\b(?:"[^"]*"|'[^']*'|[^'">])*>[ \t]*(?:\r?\n)?/gi;
const OURS = /^\s*<link\b[^]*?\srel\s*=\s*["']?(?:(?:shortcut |alternate )?icon|apple-touch-icon(?:-precomposed)?|mask-icon|manifest)["'\s/>]|^\s*<meta\b[^]*?\sname\s*=\s*["']?theme-color["'\s/>]/i;
const changed = [];
for (const page of pages) {
  if (!fs.existsSync(page)) stop(`${path.resolve(page)} does not exist.`);
  const old = read(page), end = old.search(/[ \t]*<\/head>/i);
  if (end < 0) stop(`${path.resolve(page)} has no </head>.`);
  let head = old.slice(0, end), at = -1;
  head = head.replace(TAG, (tag, offset) => { if (!OURS.test(tag)) return tag; if (at < 0) at = offset; return ''; });
  if (at < 0) at = head.length;
  const eol = old.includes('\r\n') ? '\r\n' : '\n', indent = old.match(/\n([ \t]*)<(?:meta|title|base|link)\b/i)?.[1] ?? '  ';
  const before = head.slice(0, at);
  const text = (/(^|\n)$/.test(before) ? '' : eol) + lines.map(l => indent + l + eol).join('');
  const now = before + text + head.slice(at) + old.slice(end);
  if (now !== old) changed.push([page, now]);
}

fs.mkdirSync(publicFolder, { recursive: true });
const files = fs.readdirSync(from).filter(f => f !== 'head.html');
for (const file of files) fs.copyFileSync(path.join(from, file), path.join(publicFolder, file));
for (const [page, text] of changed) fs.writeFileSync(page, text);
console.log(`ecapps-branding: ${files.length} icon files of ${product} are in ${path.resolve(publicFolder)}; ${changed.length ? 'new icon lines in ' + changed.map(c => c[0]).join(', ') : 'the icon lines were right already'}`);
