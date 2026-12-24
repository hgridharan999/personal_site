import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { HEADER } from '../home/content.js';

const source = readFileSync(fileURLToPath(new URL('./LegalPage.jsx', import.meta.url)), 'utf8');
/** The visible copy: every single-quoted or template string in the file. */
const copy = [...source.matchAll(/'([^'\n]{20,})'|`([^`\n]{20,})`/g)].map((match) => match[1] ?? match[2]).join('\n');

describe('the legal page copy', () => {
  it('reads a realistic amount of copy (the checks below are not vacuous)', () => {
    expect(copy.length).toBeGreaterThan(800);
  });

  it('speaks as one person, not a company', () => {
    expect(copy).not.toMatch(/\b(we|us|our)\b/i);
    expect(copy).toMatch(/\bI\b/);
  });

  it('points to the email address instead of a contact form the site does not have', () => {
    expect(copy).not.toMatch(/contact (us|Hari)|contact channels|through the site/i);
    expect(source).toContain('HEADER.actions.email.href');
    expect(HEADER.actions.email.href).toMatch(/^mailto:\S+@\S+$/);
  });

  it('names what the site really uses: Vercel Web Analytics, session storage and local storage', () => {
    expect(copy).toMatch(/Vercel Web Analytics/);
    expect(copy).toMatch(/session storage/);
    expect(copy).toMatch(/local storage/);
  });

  it('makes the contact email a mailto link, not plain text', () => {
    expect(source).toContain('href: `mailto:${EMAIL}`');
    expect(source).toMatch(/<a key=\{j\} href=\{part\.href\}>/);
  });

  it('drops the boilerplate intro', () => {
    expect(copy).not.toMatch(/intended to be clear, practical/i);
  });
});
