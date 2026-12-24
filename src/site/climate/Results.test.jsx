import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Results from './Results';

describe('Results', () => {
  it('lists startups in the order given and shows no percentage match', () => {
    const results = [
      { startup: { id: 1, name: 'Alpha', website_url: 'https://a.example' }, score: 0.0164 },
      { startup: { id: 2, name: 'Beta' }, score: 0.0159 },
    ];
    const html = renderToStaticMarkup(<Results results={results} onVisit={() => {}} />);
    expect(html.indexOf('Alpha')).toBeLessThan(html.indexOf('Beta'));
    expect(html).not.toMatch(/\d%/);
    expect(html).not.toContain('match<');
  });
});
