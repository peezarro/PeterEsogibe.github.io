// Turns the files in content/ and media/ into the finished website in dist/.
// Page layouts live in templates.mjs. Colours live in assets/css/colors.css.
import fs from 'node:fs/promises';
import path from 'node:path';
import { createHash } from 'node:crypto';
import sharp from 'sharp';
import { pages } from './templates.mjs';

const OUT = 'dist', CACHE = '.cache';
const warn = m => console.warn('  note: ' + m);
const hash = b => createHash('sha256').update(b).digest('hex').slice(0, 8);
const exists = f => fs.access(f).then(() => true, () => false);

async function collection(name) {
  const dir = path.join('content', name);
  if (!(await exists(dir))) return [];
  const items = [];
  for (const f of (await fs.readdir(dir)).sort()) {
    if (!f.endsWith('.json')) continue;
    try { items.push({ ...JSON.parse(await fs.readFile(path.join(dir, f), 'utf8')), slug: f.slice(0, -5) }); }
    catch (e) { warn(`skipped ${dir}/${f}: ${e.message}`); }
  }
  return items.sort((a, b) => (a.order ?? 5) - (b.order ?? 5));
}

// Only files inside media/ can be used, whatever a content file says.
function local(ref) {
  if (!ref) return null;
  const f = path.normalize(decodeURI(String(ref)).replace(/^\/+/, ''));
  return f.startsWith('media' + path.sep) ? f : null;
}

const done = new Map();
// Large photos are resized and saved as WebP, once full size and once small.
function image(ref) {
  if (!ref) return null;
  if (!done.has(ref)) done.set(ref, make(ref).catch(e => { warn(`could not use image ${ref}: ${e.message}`); return null; }));
  return done.get(ref);
}
async function make(ref) {
  const file = local(ref);
  if (!file) throw new Error('it is not in the media folder');
  const buf = await fs.readFile(file), id = `${path.parse(file).name}-${hash(buf)}`.replace(/[^\w-]+/g, '-');
  const meta = await sharp(buf, { animated: true }).metadata(), animated = (meta.pages ?? 1) > 1;
  const save = async (width, suffix) => {
    const name = `${id}${suffix}.webp`, cached = path.join(CACHE, name);
    if (!(await exists(cached))) {
      const info = sharp(buf, { animated }).rotate().resize({ width, withoutEnlargement: true });
      await info.webp({ quality: 82 }).toFile(cached);
    }
    await fs.copyFile(cached, path.join(OUT, 'media', name));
    const m = await sharp(cached).metadata();
    return { src: 'media/' + name, w: m.width, h: m.pageHeight ?? m.height };
  };
  const [large, small] = await Promise.all([save(1600, ''), save(640, '-s')]);
  return { ...large, small: small.src, sw: small.w };
}
async function document(ref) {
  if (!ref) return '';
  const file = local(ref);
  if (!file || !(await exists(file))) { warn(`file not found: ${ref}`); return ''; }
  const to = 'media/files/' + path.basename(file);
  await fs.copyFile(file, path.join(OUT, to));
  return to;
}

const safeLink = u => { try { const x = new URL(String(u).trim()); return /^https?:$/.test(x.protocol) ? x.href : ''; } catch { return ''; } };
const youtubeId = u => (String(u || '').match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/) || [])[1] || '';
// Demo entries disappear as soon as something real fills their place.
const dropDemos = (items, keys) => items.filter(d => !d.demo || !items.some(r => !r.demo && keys(r).some(k => keys(d).includes(k))));
const list = v => Array.isArray(v) ? v.filter(Boolean) : v ? [v] : [];

const WORLD = { motion: 'studio', graphic: 'studio', brand: 'studio', video: 'studio', analytics: 'data', automation: 'data', 'ai-engineering': 'data', pharmacy: 'pharmacy', pharmacovigilance: 'pharmacy' };

await fs.rm(OUT, { recursive: true, force: true });
await Promise.all([OUT + '/media/files', CACHE].map(d => fs.mkdir(d, { recursive: true })));
await fs.cp('assets', OUT + '/assets', { recursive: true });

const settings = JSON.parse(await fs.readFile('content/settings.json', 'utf8'));
settings.url = safeLink(settings.url).replace(/\/$/, '');
for (const k of ['linkedin', 'behance', 'github', 'youtube']) settings[k] = safeLink(settings[k]);

let projects = [];
for (const p of await collection('projects')) {
  if (!p.title || !WORLD[p.category]) { warn(`skipped project ${p.slug}: it needs a title and a category`); continue; }
  projects.push({ ...p, home: WORLD[p.category], worlds: [...new Set([WORLD[p.category], ...list(p.alsoIn)])] });
}
projects = dropDemos(projects, p => [p.category]);
await Promise.all(projects.map(async p => {
  const imgs = (await Promise.all([...new Set([p.cover, ...list(p.gallery)].filter(Boolean))].map(image))).filter(Boolean);
  const vid = youtubeId(p.youtube);
  if (p.youtube && !vid) warn(`${p.slug}: the YouTube link was not recognised`);
  Object.assign(p, { imgs, vid, file: await document(p.file), link: safeLink(p.link), tools: list(p.tools), stats: list(p.stats).filter(s => s.number), url: p.demo ? '' : `projects/${p.slug}/` });
}));

const certificates = dropDemos((await collection('certificates')).filter(c => c.title).map(c => ({ ...c, fields: list(c.fields) })), c => c.fields);
await Promise.all(certificates.map(async c => {
  const isImage = /\.(jpe?g|png|webp)$/i.test(c.file || '');
  c.img = isImage ? await image(c.file) : null;
  c.href = isImage ? c.img?.src || '' : await document(c.file);
  c.link = safeLink(c.link);
}));
const experience = await collection('experience');
const publications = (await collection('publications')).map(p => ({ ...p, link: safeLink(p.link) })).sort((a, b) => String(b.date).localeCompare(String(a.date)));

const version = hash(Buffer.concat(await Promise.all((await fs.readdir('assets', { recursive: true, withFileTypes: true })).filter(f => f.isFile()).map(f => fs.readFile(path.join(f.parentPath, f.name))))));
const site = pages({ settings, projects, certificates, experience, publications, version });
for (const { path: p, html } of site) {
  const file = path.join(OUT, p.endsWith('.html') ? p : path.join(p, 'index.html'));
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, html);
}
const listed = site.filter(p => !p.path.endsWith('.html') && !p.empty);
await fs.writeFile(OUT + '/robots.txt', `User-agent: *\nAllow: /\n${settings.url ? `Sitemap: ${settings.url}/sitemap.xml\n` : ''}`);
if (settings.url) await fs.writeFile(OUT + '/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map(p => `<url><loc>${encodeURI(settings.url + '/' + p.path)}</loc></url>`).join('\n')}\n</urlset>\n`);
await fs.writeFile(OUT + '/_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n/media/*.webp\n  Cache-Control: public, max-age=31536000, immutable\n/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n`);
console.log(`Built ${site.length} pages: ${projects.length} projects, ${certificates.length} certificates.`);
