import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { EXPERIENCE } from './content';
import RowSection from './RowSection';

describe('RowSection plain rows', () => {
  it('renders the Etched location inside .meta', () => {
    const html = renderToStaticMarkup(<RowSection section={{ ...EXPERIENCE, rows: [EXPERIENCE.rows[0]] }} />);
    expect(html).toMatch(/class="meta"[^>]*>[\s\S]*San Jose, CA/);
    expect(html).toContain('Acceleration team intern');
  });
});
