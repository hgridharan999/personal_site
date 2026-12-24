import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const read = (name) => readFileSync(new URL(`../../${name}`, import.meta.url), 'utf8');
const vercel = JSON.parse(read('vercel.json'));

describe('vercel.json', () => {
  it('redirects the old og-image path permanently to og-image-v2.png', () => {
    expect(vercel.redirects).toContainEqual({ source: '/og-image.png', destination: '/og-image-v2.png', statusCode: 301 });
  });
});

describe('sitemap', () => {
  it('lists only pages that exist as lastmod-dated urls, and never the hidden essay', () => {
    const xml = read('public/sitemap.xml');
    expect(xml).not.toContain('doing-it-all');
    expect([...xml.matchAll(/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/g)].length).toBe([...xml.matchAll(/<loc>/g)].length);
  });
});
