import { describe, expect, it } from 'vitest';
import { HIKES } from './data';

describe('hike data', () => {
  it('tags the Seven Falls incline at 75°', () => {
    const sevenFalls = HIKES.find((hike) => hike.name === 'Seven Falls');
    expect(sevenFalls.highlights).toContain('75° incline');
    expect(sevenFalls.highlights).not.toContain('85° incline');
  });
});
