import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { dismiss, isDismissed } from './announce';
import { ANNOUNCEMENT } from './content';

const read = (path) => readFileSync(fileURLToPath(new URL(path, import.meta.url)), 'utf8');

const memoryStorage = () => {
  const data = new Map();
  return { getItem: (k) => data.get(k) ?? null, setItem: (k, v) => data.set(k, v) };
};
const brokenStorage = {
  getItem() { throw new Error('blocked'); },
  setItem() { throw new Error('blocked'); },
};

describe('announcement dismissal storage', () => {
  it('shows the line until it is dismissed, then stays dismissed', () => {
    const storage = memoryStorage();
    expect(isDismissed(ANNOUNCEMENT.storageKey, storage)).toBe(false);
    dismiss(ANNOUNCEMENT.storageKey, storage);
    expect(isDismissed(ANNOUNCEMENT.storageKey, storage)).toBe(true);
    expect(isDismissed('hg:announce:other', storage)).toBe(false);
  });

  it('never throws when storage is blocked or missing', () => {
    expect(() => dismiss('k', brokenStorage)).not.toThrow();
    expect(isDismissed('k', brokenStorage)).toBe(false);
    expect(isDismissed('k', null)).toBe(false);
  });

  it('never throws when merely reading localStorage throws (site data blocked)', () => {
    const before = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
    Object.defineProperty(globalThis, 'localStorage', {
      configurable: true,
      get() { throw new Error('SecurityError'); },
    });
    try {
      expect(isDismissed('k')).toBe(false);
      expect(() => dismiss('k')).not.toThrow();
    } finally {
      if (before) Object.defineProperty(globalThis, 'localStorage', before);
      else delete globalThis.localStorage;
    }
  });
});

describe('announcement and Research link wiring', () => {
  it('reads storage in the first render, labels the dismiss button, and sits above the header', () => {
    const component = read('./Announcement.jsx');
    expect(component).toMatch(/useState\(\(\) => isDismissed\(storageKey\)\)/);
    expect(component).toMatch(/aria-label=\{dismissLabel\}/);
    expect(ANNOUNCEMENT.dismissLabel).toBe('Dismiss announcement');
    const page = read('./HomePage.jsx');
    expect(page.indexOf('<Announcement />')).toBeGreaterThan(-1);
    expect(page.indexOf('<Announcement />')).toBeLessThan(page.indexOf('<Header />'));
    expect(page.indexOf('section={RESEARCH}')).toBeLessThan(page.indexOf('section={PROJECTS}'));
    expect(page.indexOf('section={ON_CAMPUS}')).toBeLessThan(page.indexOf('section={RESEARCH}'));
  });

  it('shows the header Research link as a plain word with a hidden arrow', () => {
    const header = read('./Header.jsx');
    expect(header).toMatch(/className="act-txt" href=\{research\.href\} arrow/);
    expect(read('./rows.jsx')).toMatch(/<span aria-hidden="true">\{NBSP\}\{glyph\}<\/span>/);
  });

  it('shows the shell Research link only when the page is not noindex', () => {
    const shell = read('../site/SiteShell.jsx');
    expect(shell).toMatch(/\{!noindex && <ResearchLink \/>\}/);
    expect(shell.match(/<ResearchLink/g)).toHaveLength(1);
  });
});
