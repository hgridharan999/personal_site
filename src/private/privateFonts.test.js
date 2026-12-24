import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PRIVATE_FONT_LINKS, loadPrivateFonts } from './privateFonts';

function fakeDoc() {
  const links = [];
  return {
    links,
    createElement: () => ({}),
    head: {
      appendChild: (l) => links.push(l),
      querySelector: (sel) => links.find((l) => sel.includes(`"${l.href}"`)) ?? null,
    },
  };
}

describe('privateFonts', () => {
  it('keeps Google Fonts out of the public page head', () => {
    expect(readFileSync('index.html', 'utf8')).not.toMatch(/fonts\.(googleapis|gstatic)\.com/);
  });

  it('adds the preconnects and both stylesheets once', () => {
    const doc = fakeDoc();
    loadPrivateFonts(doc);
    loadPrivateFonts(doc);
    expect(doc.links).toHaveLength(PRIVATE_FONT_LINKS.length);
    expect(doc.links.filter((l) => l.rel === 'stylesheet')).toHaveLength(2);
    expect(doc.links.filter((l) => l.rel === 'preconnect')).toHaveLength(2);
  });
});
