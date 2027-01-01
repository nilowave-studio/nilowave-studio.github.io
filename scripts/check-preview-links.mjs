// Preflight: a preview page must not sell anything.
//
// The three product previews were built from a live product page and inherited its buy button:
// "Buy on Gumroad" pointed at gumroad.com/l/nile-field-notebook, and the "sample PDF" link served
// the notebook's own file. A reviewer clicking Buy would have paid for a different product. A
// structured-data block also still declared the source product's URL and price.
//
// So: on a product proposal under preview/products/, a link that looks like a buy control must not
// reach a store product, and no JSON-LD may declare a price or an offer URL. Older preview folders
// are snapshots of pages that really did sell, so they are out of scope on purpose.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const problems = [];
const pages = [];

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (name.endsWith('.html')) pages.push(p);
  }
}
try { walk(join(root, 'preview/products')); } catch { /* no product proposals yet */ }

const STORE = /(gumroad\.com\/l\/|payhip\.com\/[^"']*\/[a-z0-9-]+|etsy\.com\/listing|ko-fi\.com\/[^"']*\/shop)/i;
const BUY_WORDS = /buy|checkout|add to cart|purchase|اشتر|أضف للسلة/i;

for (const file of pages) {
  const rel = file.slice(root.length + 1);
  const html = readFileSync(file, 'utf8');

  for (const m of html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)) {
    const attrs = m[1];
    const text = m[2].replace(/<[^>]*>/g, '');
    const href = (attrs.match(/href="([^"]*)"/i) || [])[1] || '';
    const looksBuy = BUY_WORDS.test(text) || /class="[^"]*\bbtn\b[^"]*"/i.test(attrs);
    if (looksBuy && STORE.test(href)) problems.push(`${rel}: buy control "${text.trim().slice(0, 30)}" points at a store product: ${href}`);
  }

  for (const m of html.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    const block = m[1];
    if (/"(price|priceCurrency|offers)"\s*:/i.test(block)) problems.push(`${rel}: JSON-LD declares a price or an offer`);
    if (/gumroad\.com|payhip\.com|etsy\.com/i.test(block)) problems.push(`${rel}: JSON-LD names a store URL`);
  }
}

if (problems.length) {
  for (const p of problems) console.log('FAIL ' + p);
  console.log(`preview-links: ${problems.length} problem(s) on ${pages.length} preview page(s)`);
  process.exit(1);
}
console.log(`preview-links: ${pages.length} preview page(s) sell nothing`);
