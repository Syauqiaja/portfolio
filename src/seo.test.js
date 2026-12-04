import fs from 'fs';
import path from 'path';
import { faqs } from './data';

// The FAQ lives in src/data.js but is copied into static files that crawlers and
// AI assistants read without running JavaScript. Keep them in sync when you edit an answer.
const read = (f) => fs.readFileSync(path.join(__dirname, '..', 'public', f), 'utf8');
// Decode the few entities we use so plain and escaped apostrophes both match.
const html = read('index.html').replace(/&#x27;/g, "'").replace(/&quot;/g, '"');
const llms = read('llms.txt');
const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const faqPage = ld['@graph'].find((n) => n['@type'] === 'FAQPage');

const escapeHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

test.each(faqs.map((f) => [f.q, f.a]))('"%s" is mirrored for crawlers', (q, a) => {
  const entry = faqPage.mainEntity.find((e) => e.name === q);
  expect(entry && entry.acceptedAnswer.text).toBe(a);
  expect(html).toContain(escapeHtml(q));
  expect(html).toContain(escapeHtml(a));
  expect(llms).toContain(`### ${q}\n\n${a}`);
});

test('structured data lists exactly the current FAQ', () => {
  expect(faqPage.mainEntity.map((e) => e.name)).toEqual(faqs.map((f) => f.q));
});
