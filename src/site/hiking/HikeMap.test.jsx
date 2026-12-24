import { renderToStaticMarkup } from 'react-dom/server';
import { describe, it, expect } from 'vitest';

import { HIKES } from '../../ascent/data';
import HikeMap from './HikeMap';
import { MIN_PIN_GAP } from './mapGeometry';

const html = renderToStaticMarkup(
  <HikeMap hikes={HIKES} active={0} visible={new Set(HIKES.map((_, i) => i))} onSelect={() => {}} />,
);

describe('HikeMap hit areas', () => {
  it('puts every hit circle before every visible pin', () => {
    const lastHit = html.lastIndexOf('sp-pin-hit');
    const firstPin = html.indexOf('class="sp-pin"');
    expect(lastHit).toBeGreaterThan(-1);
    expect(firstPin).toBeGreaterThan(lastHit);
  });

  it('keeps a hit circle within half the minimum pin gap at the largest pin scale', () => {
    const radii = [...html.matchAll(/class="sp-pin-hit"[^>]*? r="(\d+(?:\.\d+)?)"/g)].map((m) => Number(m[1]));
    expect(radii.length).toBeGreaterThan(0);
    for (const r of radii) expect(r).toBeLessThanOrEqual(MIN_PIN_GAP / 2);
  });

  it('does not repeat the intro in a caption', () => {
    expect(html).not.toContain('tap a pin');
  });
});

describe('HikeMap focus ring', () => {
  it('is never a tap target, since it is invisible until focused and sits over neighbours', async () => {
    const { readFileSync } = await import('node:fs');
    const css = readFileSync(new URL('./hiking.css', import.meta.url), 'utf8');
    const rule = css.split('\n').find((line) => line.startsWith('.sp .sp-pin-ring {'));
    expect(rule).toContain('pointer-events: none');
  });
});
