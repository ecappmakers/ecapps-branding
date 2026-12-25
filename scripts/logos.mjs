// Puts the drawings of icons/<product>/icon.svg into src/index.ts as "logoSvg", so that a product has one mark everywhere:
// in the tab, in the row of other apps on the front pages, on sign-in pages and in lists of apps.
// Run: npm run logos (npm run icons does it too). With --check it changes nothing and fails when a mark is not the one of the icon.
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const target = path.join(root, 'src', 'index.ts');

/** Product in src/index.ts and its folder in icons/. eCapps keeps its logo of three lines: its icon has no ground, for tabs only. */
const MARKS = { store: 'store', pos: 'pos', hr: 'hr', shlk: 'short-link', inv8: 'inv8', pixos: 'pixos', masterflow: 'masterflow', devsuite: 'devsuite', accounts: 'accounts', 'service-delivery': 'service-delivery' };

/** Several marks stand in one page, so the names inside a drawing must differ. ecframework's sign-in pages show one mark more than once and rename what begins with "grad". */
const own = (id, svg) => svg.trim().replace(/\s*\n\s*/g, '')
  .replace(/id="g"/g, `id="grad-${id}"`).replace(/url\(#g\)/g, `url(#grad-${id})`).replace('<g id="mark"', '<g')
  .replace('<svg ', '<svg width="48" height="48" ');

const before = fs.readFileSync(target, 'utf8');
let after = before;
for (const [id, folder] of Object.entries(MARKS)) {
  const svg = own(id, fs.readFileSync(path.join(root, 'icons', folder, 'icon.svg'), 'utf8'));
  if (/id="(?!grad-)|[`\\]|\$\{/.test(svg)) throw new Error(`icons/${folder}/icon.svg: a name or letter that cannot stand in src/index.ts`);
  let found = 0;
  after = after.replace(new RegExp(`(\\n    id: '${id}',(?:(?!\\n  \\},?\\n)[^])*?\\n    logoSvg: \`)[^\`]*\``), (_, start) => { found++; return start + svg + '`'; });
  if (!found) throw new Error(`src/index.ts: no logoSvg of ${id}`);
}

if (process.argv.includes('--check')) {
  if (after !== before) { console.error('A logo in src/index.ts is not the one of its icon. Run: npm run logos, then npm run build'); process.exit(1); }
} else if (after !== before) fs.writeFileSync(target, after);
console.log(`${Object.keys(MARKS).length} logos are the ones of the icons`);
