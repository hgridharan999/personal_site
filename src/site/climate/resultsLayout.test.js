import { readFileSync } from 'node:fs';
import { describe, it, expect } from 'vitest';

const css = readFileSync(new URL('./climate.css', import.meta.url), 'utf8');

describe('climate results layout', () => {
  it('has no date column: no result rule names the "when" area', () => {
    const rules = css.split('\n').filter((line) => line.includes('.sp-result'));
    expect(rules.length).toBeGreaterThan(0);
    for (const line of rules) expect(line).not.toContain('when');
  });
});
