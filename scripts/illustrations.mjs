// Turns illustrations/*.svg into the typed entry src/illustrations. Run: npm run illustrations
import fs from 'node:fs';
import path from 'node:path';

const root = path.join(import.meta.dirname, '..');
const art = path.join(root, 'illustrations');
const out = path.join(root, 'src', 'illustrations');
const list = JSON.parse(fs.readFileSync(path.join(art, 'list.json'), 'utf8'));
const css = fs.readFileSync(path.join(out, 'illustrations.css'), 'utf8');
const colours = block => Object.fromEntries([...block.matchAll(/(--ec-art-\w+):\s*([^;]+);/g)].map(m => [m[1], m[2]]));
const common = colours(css.slice(0, css.indexOf('}')));
/** The light colours of a product: what a picture shows where the stylesheet is not loaded. */
const lightOf = product => ({ ...common, ...colours(css.split('\n').find(l => l.startsWith('[data-ec-art=') && l.includes(`"${product}"`)) ?? '') });
const problems = [];

function read(file, name, box, base) {
  const svg = fs.readFileSync(file, 'utf8').replace(/\r/g, '');
  const where = path.relative(root, file);
  const bad = (test, text) => { if (test) problems.push(`${where}: ${text}`); };
  bad(!svg.includes(`viewBox="${box}"`), `viewBox must be "${box}"`);
  bad(svg.length > 12 * 1024, `${svg.length} bytes, more than 12 KB`);
  bad(/<(script|style|image|text|foreignObject|use)\b|\son\w+=|href=/i.test(svg), 'has a script, style, text, bitmap or outside link');
  bad(!svg.includes('aria-hidden="true"'), 'aria-hidden is missing');
  bad(svg.includes('`') || svg.includes('${'), 'has a character that breaks the generated code');
  for (const [, id] of svg.matchAll(/\sid="([^"]+)"/g)) bad(!id.startsWith(name + '-'), `id "${id}" must start with "${name}-"`);
  for (const [, v, fallback] of svg.matchAll(/var\((--[\w-]+), ([^)]+)\)/g)) {
    bad(!(v in base), `${v} is not in illustrations.css`);
    bad(v in base && base[v].replace(/^0/, '') !== fallback, `${v} has fallback ${fallback}, illustrations.css says ${base[v]}`);
  }
  return svg.trim().replace(/\n\s*/g, '');
}

const camel = name => name.replace(/-(\w)/g, (_, c) => c.toUpperCase());
const note = '// Made by scripts/illustrations.mjs. Change the SVG or list.json, not this file.\n';
const files = {};
for (const p of list) {
  const svg = read(path.join(art, p.name + '.svg'), p.name, p.wide ? '0 0 960 360' : '0 0 480 360', lightOf(p.product));
  const small = read(path.join(art, 'small', p.name + '.svg'), p.name + '-small', '0 0 96 72', lightOf(p.product));
  files[p.name + '.ts'] = `${note}import type { Illustration } from './types.js';\n\nexport const ${camel(p.name)}: Illustration = {\n`
    + Object.entries(p).map(([k, v]) => `  ${k}: ${JSON.stringify(v)},\n`).join('') + `  svg: \`${svg}\`,\n  small: \`${small}\`,\n};\n`;
}
for (const dir of [art, path.join(art, 'small')])
  for (const f of fs.readdirSync(dir)) if (f.endsWith('.svg') && !list.some(p => p.name + '.svg' === f)) problems.push(`${f} is not in list.json`);
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }

files['list.ts'] = `${note}import type { IllustrationInfo } from './types.js';\n\n/** Every picture and when to use it, without the drawings. */\nexport const ILLUSTRATIONS = ${JSON.stringify(list, null, 2)} as const satisfies readonly IllustrationInfo[];\n\nexport type IllustrationName = (typeof ILLUSTRATIONS)[number]['name'];\n`;
files['index.ts'] = `${note}export type { Illustration, IllustrationInfo, IllustrationProduct } from './types.js';\nexport { ILLUSTRATIONS, type IllustrationName } from './list.js';\nexport { withTitle } from './title.js';\n`
  + list.map(p => `export { ${camel(p.name)} } from './${p.name}.js';\n`).join('');
const own = new Set([...Object.keys(files), 'types.ts', 'title.ts']);
for (const f of fs.readdirSync(out)) if (f.endsWith('.ts') && !own.has(f)) fs.rmSync(path.join(out, f));
for (const [f, text] of Object.entries(files)) fs.writeFileSync(path.join(out, f), text);
console.log(`${list.length} pictures`);
