// Contrôle statique du site : node tests/check.mjs (aucune dépendance).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from "node:url";

const errors = [];
const fail = (msg) => errors.push(msg);
process.chdir(fileURLToPath(new URL("../site/", import.meta.url)));
const toml = readFileSync("../netlify.toml", "utf8");
const read = (f) => (existsSync(f) ? readFileSync(f, 'utf8') : (fail(`${f} manquant`), ''));

const pages = ['index.html', 'merci.html', '404.html', 'mentions-legales.html', 'confidentialite.html', 'app-confidentialite.html', 'app-conditions.html'];
const css = read('styles.css');

for (const f of pages) {
  const h = read(f);
  if (!h) continue;
  if (!h.includes('<html lang="fr">')) fail(`${f} : lang="fr" absent`);
  if ((h.match(/<h1[\s>]/g) || []).length !== 1) fail(`${f} : il faut exactement un <h1>`);
  if (!/<title>[^<]+<\/title>/.test(h)) fail(`${f} : <title> absent`);
  if (!h.includes('name="viewport"')) fail(`${f} : meta viewport absente`);
  if (!h.includes('href="#contenu"') || !h.includes('id="contenu"')) fail(`${f} : lien d'évitement absent`);
  for (const img of h.match(/<img\b[^>]*>/g) || []) if (!/\balt=/.test(img)) fail(`${f} : <img> sans alt`);
  if (/\sstyle="/.test(h)) fail(`${f} : attribut style= (bloqué par la CSP)`);
  for (const s of h.match(/<script\b[^>]*>/g) || []) if (!s.includes('application/ld+json')) fail(`${f} : script exécutable`);
  for (const m of h.matchAll(/(?:\ssrc|<link\b[^>]*\shref)="([^"]+)"/g))
    if (/^(https?:)?\/\//.test(m[1]) && !/rel="canonical"/.test(m[0])) fail(`${f} : ressource tierce ${m[1]}`);
}
for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)/g)) if (/^(https?:)?\/\//.test(m[1])) fail(`styles.css : ressource tierce ${m[1]}`);

// Formulaire Netlify
const idx = read('index.html');
const form = idx.match(/<form\b[\s\S]*?<\/form>/)?.[0] ?? '';
for (const s of ['data-netlify="true"', 'netlify-honeypot="bot-field"', 'action="/merci.html"', 'method="POST"', 'name="bot-field"', 'name="nom"', 'name="email"', 'name="telephone"', 'name="message"'])
  if (!form.includes(s)) fail(`formulaire : ${s} absent`);
const describedby = form.match(/<textarea\b[^>]*aria-describedby="([^"]+)"/)?.[1];
const note = describedby && form.match(new RegExp(`id="${describedby}"[^>]*>([^<]*)`))?.[1];
if (!note?.includes('informations médicales')) fail('formulaire : mention données de santé non reliée au message');

// En-têtes et redirections
for (const s of ["default-src 'none'", "frame-ancestors 'none'", "form-action 'self'"]) if (!toml.includes(s)) fail(`netlify.toml : ${s} absent`);
const redirects = read('_redirects').split('\n').map((l) => l.trim().split(/\s+/));
const has = (from, to) => redirects.some(([a, b, c]) => a === from && b === to && c === '301');
for (const [old, anchor] of [['Qui-suis-je', 'parcours'], ['Consultations', 'consultations'], ['Contacts', 'contact']]) {
  if (!has(`/${old}`, `/#${anchor}`)) fail(`_redirects : /${old} -> /#${anchor} absent`);
  if (!has(`/${old}/*`, `/#${anchor}`)) fail(`_redirects : /${old}/* -> /#${anchor} absent`);
  if (!idx.includes(`id="${anchor}"`)) fail(`index.html : ancre #${anchor} absente`);
}

for (const [old, anchor] of [['qui-suis-je.html', 'parcours'], ['le-cabinet.html', 'cabinets'], ['consultation-dietetique.html', 'consultations']])
  if (!has(`/${old}`, `/#${anchor}`)) fail(`_redirects : /${old} -> /#${anchor} absent`);

// Référencement : robots.txt pointe vers le sitemap, qui liste la page d'accueil
if (!read('robots.txt').includes('Sitemap: https://www.dietetiquecenter.fr/sitemap.xml')) fail('robots.txt : ligne Sitemap absente');
if (!read('sitemap.xml').includes('<loc>https://www.dietetiquecenter.fr/</loc>')) fail("sitemap.xml : page d'accueil absente");

// Contraste WCAG AA
const v = (n) => css.match(new RegExp(`--${n}:\\s*(#[0-9a-fA-F]{6})`))?.[1];
const lum = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
  .map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  .reduce((s, x, i) => s + x * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
for (const [fg, bg] of [['ink', 'bg'], ['ink', 'sand'], ['accent', 'bg'], ['accent', 'sand'], ['bg', 'moss']]) {
  if (!v(fg) || !v(bg)) { fail(`styles.css : --${fg} ou --${bg} absente`); continue; }
  if (ratio(v(fg), v(bg)) < 4.5) fail(`contraste --${fg}/--${bg} = ${ratio(v(fg), v(bg)).toFixed(2)} < 4.5`);
}
if (v('accent') && ratio('#ffffff', v('accent')) < 4.5) fail('contraste blanc sur --accent < 4.5');

// Fichiers HTML non listés (évite d'oublier une page)
for (const f of readdirSync('.').filter((f) => f.endsWith('.html'))) if (!pages.includes(f)) fail(`${f} non contrôlé`);

if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1); }
console.log(`OK : ${pages.length} pages contrôlées`);
