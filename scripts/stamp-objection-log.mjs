// Keeps the objection log's numbers true to the page itself.
// Counts the episode blocks and the objection rows that actually exist, and stamps today's date.
// Run before every push that touches preview/objection-log/index.html.
import fs from 'node:fs';
const p = 'preview/objection-log/index.html';
let s = fs.readFileSync(p, 'utf8');
const episodes = (s.match(/<section class="ep">/g) || []).length;
const objections = (s.match(/<li>\s*\n?\s*<div class="q">/g) || []).length;
const months = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const d = new Date();
const stamp = `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
s = s.replace(/(<b data-count-episodes>)\d+(<\/b>)/, `$1${episodes}$2`);
s = s.replace(/(<b data-count-objections>)\d+(<\/b>)/, `$1${objections}$2`);
s = s.replace(/(<b data-stamp>)[^<]*(<\/b>)/, `$1${stamp}$2`);
fs.writeFileSync(p, s);
console.log(`objection log: ${episodes} episode(s), ${objections} objection(s), stamped ${stamp}`);
if (!episodes || !objections) process.exit(1);
