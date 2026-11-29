import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';

const dist = join(process.cwd(), 'dist');
const htmlFiles = [];

async function walk(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) await walk(path);
    else if (entry.name.endsWith('.html')) htmlFiles.push(path);
  }
}

await walk(dist);
const errors = [];
const checks = { pages: htmlFiles.length, links: 0, assets: 0 };

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const label = relative(dist, file);
  const h1s = html.match(/<h1\b/gi) ?? [];
  if (h1s.length !== 1) errors.push(`${label}: expected one h1, found ${h1s.length}`);
  if (!/<title>[^<]{10,}<\/title>/i.test(html)) errors.push(`${label}: missing useful title`);
  if (!/<meta name="description" content="[^"]{40,}"/i.test(html)) errors.push(`${label}: missing useful meta description`);
  if (!/<link rel="canonical" href="https:\/\//i.test(html)) errors.push(`${label}: missing canonical URL`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
  if (duplicates.length) errors.push(`${label}: duplicate ids ${[...new Set(duplicates)].join(', ')}`);

  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = match[1];
    if (/^(?:https?:|mailto:|tel:|#)/.test(url)) continue;
    const clean = url.split(/[?#]/)[0];
    let target;
    if (clean.startsWith('/')) {
      target = join(dist, clean.replace(/^\/+/, ''));
    } else {
      target = join(dirname(file), clean);
    }
    try {
      const info = await stat(target);
      if (info.isDirectory()) await stat(join(target, 'index.html'));
    } catch {
      errors.push(`${label}: broken local reference ${url}`);
    }
    if (url.startsWith('/assets/')) checks.assets += 1;
    else checks.links += 1;
  }
}

const contact = await readFile(join(dist, 'contact', 'index.html'), 'utf8');
for (const required of ['name="name"', 'name="email"', 'name="interest"', 'value="consultation"', 'name="subject"', 'name="message"', 'required', 'data-contact-form']) {
  if (!contact.includes(required)) errors.push(`contact/index.html: missing ${required}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}

console.log(`QA passed: ${checks.pages} pages, ${checks.links} internal links, ${checks.assets} asset references.`);
