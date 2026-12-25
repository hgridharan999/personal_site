import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

import { HIDDEN_POST_SLUGS } from '../blog/hidden.js';
import * as content from './content.js';
import { ICONS } from './icons.jsx';

const POSTS_DIR = fileURLToPath(new URL('../blog/posts/', import.meta.url));
const KEPT_ROUTES = new Set(['/', '/hiking', '/writing', '/climate-search']);
// Hidden from every listing on purpose; the URL still works for anyone who has it.
const HIDDEN_SLUGS = new Set(HIDDEN_POST_SLUGS);
const RESUME_PATH = '/Hari_Gridharan_Resume.pdf';
// Built from the code point so this file does not contain the character it bans.
const EM_DASH = new RegExp(String.fromCharCode(0x2014));

/** Every slug declared in a blog post's frontmatter. */
function postSlugs() {
  return readdirSync(POSTS_DIR)
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const match = readFileSync(`${POSTS_DIR}${file}`, 'utf8').match(/^slug:\s*["']?([^"'\r\n]+)["']?\s*$/m);
      if (!match) throw new Error(`No slug: line found in ${file}`);
      return match[1];
    });
}

/** Yields { path, value } for every string reachable from `node`, so no copy can hide in a nested array. */
function* strings(node, path = []) {
  if (typeof node === 'string') {
    yield { path: path.join('.'), value: node };
  } else if (Array.isArray(node)) {
    for (const [index, child] of node.entries()) yield* strings(child, [...path, index]);
  } else if (node && typeof node === 'object') {
    for (const [key, child] of Object.entries(node)) yield* strings(child, [...path, key]);
  }
}

const allStrings = Object.entries(content).flatMap(([name, value]) => [...strings(value, [name])]);

/** Values under an `href` key, plus any string that is shaped like a link. */
const hrefs = allStrings.filter(
  ({ path, value }) => /href$/i.test(path.split('.').at(-1)) || /^(https?:|mailto:|\/)/.test(value),
);

const essaySlugs = content.WRITING.essays.map((essay) => essay.slug);
const essayHrefs = essaySlugs.map((slug) => ({ path: `WRITING.essays/${slug}`, value: `/blog/${slug}` }));

describe('homepage content: wording', () => {
  it('walks a realistic amount of copy (the checks below are not vacuous)', () => {
    expect(allStrings.length).toBeGreaterThan(150);
    expect(hrefs.length).toBeGreaterThan(20);
  });

  it('has no em dash, TK placeholder, review chip or leftover wording-toggle marker', () => {
    const banned = [EM_DASH, /\bTK\b/, /\[ask/i, /c-hari/, /c-panel/];
    const offenders = allStrings.filter(({ value }) => banned.some((pattern) => pattern.test(value)));
    expect(offenders).toEqual([]);
  });

  it('uses no resume-generator verbs in any visible string', () => {
    const banned = /\b(Architected|Spearheaded|Engineered|Leveraged|Consolidated)\b/i;
    const offenders = allStrings.filter(({ value }) => banned.test(value));
    expect(offenders).toEqual([]);
  });

  it('does not use Stealth Startup, the retired name for Midian Partners', () => {
    const offenders = allStrings.filter(({ value }) => /stealth/i.test(value));
    expect(offenders).toEqual([]);
  });
});

describe('homepage content: links', () => {
  const slugs = new Set(postSlugs());

  it('points every internal link at a kept route or a published blog post', () => {
    const internal = [...hrefs, ...essayHrefs].filter(({ value }) => value.startsWith('/'));
    const offenders = internal.filter(({ value }) => {
      if (KEPT_ROUTES.has(value) || value === RESUME_PATH) return false;
      const blog = value.match(/^\/blog\/([^/]+)$/);
      return !(blog && slugs.has(blog[1]) && !HIDDEN_SLUGS.has(blog[1]));
    });
    expect(offenders).toEqual([]);
  });

  it('uses only https: or mailto: for links that leave the site', () => {
    const external = hrefs.filter(({ value }) => !value.startsWith('/'));
    const offenders = external.filter(({ value }) => !/^(https:|mailto:)/.test(value));
    expect(offenders).toEqual([]);
  });

  it('serves the resume from the PDF in public/, as a plain file path', () => {
    expect(content.RESUME_HREF).toBe(RESUME_PATH);
    expect(content.HEADER.actions.resume.href).toBe(RESUME_PATH);
  });

  it('names an icon the header can draw for every contact action', () => {
    const { resume, email, social } = content.HEADER.actions;
    const actions = [email, ...social, resume];
    expect(actions.map((action) => action.icon)).toEqual(['mail', 'linkedin', 'github', 'file']);
    for (const action of actions) expect(Object.keys(ICONS), action.label).toContain(action.icon);
  });

  it('links Writing from the header, as a word after the icons, to the writing page', () => {
    expect(content.HEADER.actions.writing).toEqual({ label: 'Writing', href: '/writing' });
  });

  it('keeps the resume "(PDF)" text in the data, shared by the header icon and the footer link', () => {
    expect(content.HEADER.actions.resume.sr).toBe(content.A11Y.pdf);
    expect(content.CONTACT_LINKS[0].sr).toBe(content.A11Y.pdf);
  });

  it('lists every published essay and never the hidden one', () => {
    const visible = [...slugs].filter((slug) => !HIDDEN_SLUGS.has(slug));
    expect([...essaySlugs].sort()).toEqual(visible.sort());
    expect(essaySlugs.some((slug) => HIDDEN_SLUGS.has(slug))).toBe(false);
  });

  it('keeps the essay titles unique and the newest first', () => {
    const { essays } = content.WRITING;
    expect(new Set(essays.map((essay) => essay.title)).size).toBe(essays.length);
    const dates = essays.map((essay) => essay.date);
    expect([...dates].sort().reverse()).toEqual(dates);
  });

  it('sends the theses link and the trail log to routes that still exist', () => {
    expect(content.WRITING.thesesLink.href).toBe('/writing');
    const mountaineering = content.OFF_CLOCK.rows.find((row) => row.co === 'Mountaineering');
    expect(mountaineering.meta.find((item) => item.href).href).toBe('/hiking');
    const climate = content.PROJECTS.rows.find((row) => row.co === 'Climate startup search');
    expect(climate.meta.some((item) => item.href === '/climate-search')).toBe(true);
  });
});

describe('homepage content: research and projects', () => {
  const { RESEARCH, PROJECTS, RESEARCH_URL } = content;

  it('has a Research section of two plain cards, each linking out to the research site', () => {
    expect(RESEARCH.title).toBe('Research');
    expect(RESEARCH.rows.map((row) => row.co)).toEqual(['Texas governor upset', 'OEIS A363004']);
    for (const row of RESEARCH.rows) {
      expect(row.body, row.co).toBeUndefined();
      expect(row.coHref, row.co).toMatch(/^https:\/\/research\.harigridharan\.com\//);
      expect(row.loc, row.co).toMatch(/^(In progress|Published)$/);
      expect(row.when, row.co).toBeTruthy();
    }
    expect(RESEARCH_URL).toBe('https://research.harigridharan.com');
  });

  it('keeps the funder out of the main-site copy', () => {
    // the page path in a link is fine; the words people read are not to name the funder
    const copy = JSON.stringify(content).replace(/https:[^"]+/g, '');
    expect(copy).not.toMatch(/kalshi/i);
  });

  it('puts nothing in both Projects and Research', () => {
    const projects = PROJECTS.rows.map((row) => row.co);
    expect(PROJECTS.title).toBe('Projects');
    for (const row of RESEARCH.rows) expect(projects).not.toContain(row.co);
    expect(projects).not.toContain('OEIS A363004');
  });

  it('links Research from the header as a word and announces the Kalshi page', () => {
    expect(content.HEADER.actions.research).toEqual({ label: 'Research', href: RESEARCH_URL });
    expect(content.ANNOUNCEMENT.href).toBe(`${RESEARCH_URL}/kalshi-texas-governor`);
    expect(content.ANNOUNCEMENT.storageKey).toBe('hg:announce:research-2026-12');
    expect(content.ANNOUNCEMENT.text).not.toMatch(/[\u2014\u00B7]/);
  });
});

describe('homepage content: Etched and end dates', () => {
  const plain = (text) => text.replaceAll('\u00A0', ' ');

  it('lists Etched first in Experience, as a plain Jan 2027 – Jul 2027 line in San Jose', () => {
    const etched = content.EXPERIENCE.rows[0];
    expect(etched.co).toMatch(/Etched/);
    expect(etched.coHref).toBe('https://www.etched.com/');
    expect(etched.role).toBe('Acceleration team intern');
    expect(plain(etched.when)).toBe('Jan 2027 – Jul 2027');
    expect(etched.meta).toContain('San Jose, CA');
    expect(etched.body).toBeUndefined();
  });

  it('ends Loadstone and the Entrepreneurship Club in Dec 2026', () => {
    const loadstone = content.EXPERIENCE.rows.find((row) => row.coHref === 'https://loadstonelabs.com/');
    const cec = content.ON_CAMPUS.rows.find((row) => row.coHref === 'https://www.cornellec.com/');
    expect(plain(loadstone.when)).toBe('Feb 2026 – Dec 2026');
    expect(plain(cec.when)).toBe('Sep 2025 – Dec 2026');
    const copy = JSON.stringify([loadstone.body, cec.body]);
    expect(copy).not.toMatch(/"(Run|Lead|Scout)\b/);
  });

  it('ends CVC and Armada in Dec 2026 too, in past tense', () => {
    const cvc = content.ON_CAMPUS.rows.find((row) => row.coHref === 'https://cornellvc.com/');
    const armada = content.ON_CAMPUS.rows.find((row) => row.coHref === 'https://armada.build/');
    expect(plain(cvc.when)).toBe('Sep 2026 – Dec 2026');
    expect(plain(armada.when)).toBe('Jan 2026 – Dec 2026');
    expect(plain(JSON.stringify([cvc.body, armada.body]))).not.toMatch(/"(Run|Lead|Build)\b|It covers/);
  });

  it('counts the club reels at 1M+ views', () => {
    const cec = content.ON_CAMPUS.rows.find((row) => row.coHref === 'https://www.cornellec.com/');
    expect(plain(JSON.stringify(cec.body))).toContain('reels have drawn 1M+ views');
  });

  it('announces the Texas research as a question in progress', () => {
    expect(content.ANNOUNCEMENT.text).toBe('In progress: did power stocks price the Texas upset?');
  });

  it('drops the summer 2027 internship ask everywhere', () => {
    const offenders = allStrings.filter(({ value }) => /Summer\s+2027|S27|internships? in/i.test(plain(value)));
    expect(offenders).toEqual([]);
    expect(plain(content.HEADER.seek.intro + content.HEADER.seek.rest)).toMatch(/Etched/);
    expect(JSON.stringify(content.HEADER.seek)).not.toMatch(/Loadstone/);
  });

  it('says the Etched news in the header as one plain sentence, with the date glued together', () => {
    // the whole sentence sits in the intro: a differently coloured tail read as a link
    expect(content.HEADER.seek.rest).toBe('');
    const seek = content.HEADER.seek.intro + content.HEADER.seek.rest;
    expect(seek).not.toMatch(/[@\u00B7]/);
    expect(seek).toMatch(/^[A-Z].*\.$/);
    expect(seek).toContain('January\u00A02027');
  });

  it('names the Acceleration team once on the first screen: in the Etched row, not the header too', () => {
    const etched = content.EXPERIENCE.rows[0];
    const firstScreen = [content.HEADER.seek.intro, content.HEADER.seek.rest, etched.role, etched.lead ?? '', etched.rest ?? ''];
    const mentions = firstScreen.join(' ').replaceAll('\u00A0', ' ').match(/Acceleration team/g) ?? [];
    expect(mentions).toHaveLength(1);
  });
});

describe('homepage content: row shape', () => {
  const sections = [content.EXPERIENCE, content.ON_CAMPUS, content.RESEARCH, content.PROJECTS, content.OFF_CLOCK];

  it('gives every section an id, a title and rows with a unique name', () => {
    for (const section of sections) {
      expect(section.id).toMatch(/^[a-z-]+$/);
      expect(section.title.length).toBeGreaterThan(0);
      const names = section.rows.map((row) => row.co);
      expect(new Set(names).size).toBe(names.length);
    }
  });

  it('keeps the section ids unique across the page', () => {
    const ids = [...sections.map((section) => section.id), content.WRITING.id];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gives expandable rows a body and a lead, and never an empty body', () => {
    for (const row of sections.flatMap((section) => section.rows)) {
      if (row.body === undefined) continue;
      expect(Array.isArray(row.body) && row.body.length > 0, row.co).toBe(true);
      expect(row.lead, row.co).toBeTruthy();
    }
  });

  const isSegment = (segment) =>
    typeof segment === 'string' || (typeof segment.text === 'string' && typeof segment.href === 'string');
  const asSegments = (text) => (Array.isArray(text) ? text : [text]);
  const allRows = sections.flatMap((section) => section.rows);

  it('writes one-liner continuations as strings or { text, href } segments', () => {
    for (const row of allRows.filter((candidate) => candidate.rest !== undefined)) {
      for (const segment of asSegments(row.rest)) expect(isSegment(segment), row.co).toBe(true);
    }
  });

  it('writes each body paragraph as a string or an array of such segments', () => {
    for (const row of allRows.filter((candidate) => candidate.body)) {
      for (const paragraph of row.body) {
        for (const segment of asSegments(paragraph)) expect(isSegment(segment), row.co).toBe(true);
      }
    }
  });

  it('keeps links out of the one-liner on rows that open (it is the summary button)', () => {
    // A link inside a <summary> is a control nested in a control (axe: nested-interactive).
    for (const row of allRows.filter((candidate) => candidate.body)) {
      const links = asSegments(row.rest ?? []).filter((segment) => typeof segment !== 'string');
      expect(links, row.co).toEqual([]);
    }
  });

  it('links the grant funders and DNHacks in the body instead of the one-liner', () => {
    const linked = (row) => row.body.flatMap(asSegments).filter((segment) => typeof segment !== 'string');
    const loadstone = content.EXPERIENCE.rows.find((row) => row.coHref === 'https://loadstonelabs.com/');
    expect(linked(loadstone).map((link) => link.href)).toEqual(['https://aws.amazon.com/', 'https://www.lvlup.vc/']);
    const vest = content.PROJECTS.rows.find((row) => row.co === 'Vest Practices');
    expect(linked(vest).map((link) => link.href)).toEqual(['https://dnhacks.org/']);
  });

  it('keeps company links in the title of every row that has one', () => {
    const linkedTitles = allRows.filter((row) => row.coHref);
    expect(linkedTitles.length).toBeGreaterThanOrEqual(8); // Loadstone, EXL, Adobe, CEC, CVC, Armada, bigred.network, OEIS
    for (const row of linkedTitles) expect(row.coHref, row.co).toMatch(/^https:/);
  });

  it('writes meta items as strings or { label, href } links', () => {
    const rows = sections.flatMap((section) => section.rows).filter((row) => row.meta !== undefined);
    for (const row of rows) {
      for (const item of row.meta) {
        const ok = typeof item === 'string' || (typeof item.label === 'string' && typeof item.href === 'string');
        expect(ok, row.co).toBe(true);
      }
    }
  });

  it('keeps every one-liner short: a few words, with the detail saved for the opened row', () => {
    const text = (row) => row.lead + asSegments(row.rest ?? []).map((segment) => (typeof segment === 'string' ? segment : segment.text)).join('');
    for (const row of [...allRows, ...content.SKILLS.rows].filter((candidate) => candidate.lead)) {
      expect(text(row).length, row.co).toBeLessThanOrEqual(52);
    }
  });

  it('stores every date as a bare year, "Mon YYYY", or a range of them ending in a month or "now", which yearsOf reads', () => {
    const essays = content.WRITING.essays.map((essay) => essay.when);
    const dates = [...sections.flatMap((section) => section.rows).map((row) => row.when), ...essays].filter(Boolean);
    for (const date of dates) expect(date).toMatch(/^(?:\d{4}|[A-Z][a-z]{2}\u00A0\d{4}(\u00A0\u2013\u00A0([A-Z][a-z]{2}\u00A0\d{4}|now))?)$/);
  });

  it('lists IdlExperts last in Experience, in 2025, linked in its title', () => {
    const rows = content.EXPERIENCE.rows;
    const idl = rows[rows.length - 1];
    expect(idl.co).toBe('IdlExperts');
    expect(idl.coHref).toBe('https://idlexperts.ai/');
    expect(idl.when).toBe('2025');
    expect(idl.body).toHaveLength(3);
  });

  it('glues dates together so a range never breaks across lines', () => {
    const dates = sections.flatMap((section) => section.rows).map((row) => row.when).filter(Boolean);
    expect(dates.length).toBeGreaterThan(10);
    for (const date of dates) expect(date, date).not.toMatch(/ /);
  });
});

describe('homepage content: footer', () => {
  it('shares the header contact data: resume, email, LinkedIn, GitHub, in that order', () => {
    const { actions } = content.HEADER;
    expect(content.CONTACT_LINKS.map((link) => link.href)).toEqual([
      actions.resume.href,
      actions.email.href,
      ...actions.social.map((link) => link.href),
    ]);
  });

  it('labels the email link with the address itself', () => {
    const email = content.CONTACT_LINKS[1];
    expect(`mailto:${email.label}`).toBe(email.href);
  });

  it('marks the resume as a PDF download and the profile links with a default arrow', () => {
    const [resume, , ...profiles] = content.CONTACT_LINKS;
    expect(resume.arrow).toBe('\u2193');
    expect(resume.sr).toBe(content.A11Y.pdf);
    expect(profiles.every((link) => link.arrow === true)).toBe(true);
  });

  it('has the footer wording the ending renders', () => {
    const { open, updated, motion } = content.FOOTER;
    expect(open.replaceAll('\u00A0', ' ')).toBe('Email is the fastest way to reach me.');
    expect(updated).toEqual({ label: 'Last updated', date: 'Dec 2026', datetime: '2026-12' });
    expect(motion).toBeUndefined(); // no pause toggle any more
  });
});

describe('homepage content: resume match', () => {
  it('lists the fellowship after Dyson Scholar in the affiliation', () => {
    const { affiliation } = content.HEADER;
    expect(affiliation.school).toMatch(/Dyson.Scholar$/);
    expect(affiliation.fellowship).toBe('KKR Accelerator Scholar');
  });

  it('keeps the toolkit and coursework in one closed Skills row, not in the header', () => {
    expect(content.HEADER.lines).toBeUndefined();
    expect(content.SKILLS.rows).toHaveLength(1);
    expect(content.SKILLS.rows[0].body).toHaveLength(3); // tools, methods, coursework
  });

  it('has the new toolkit entries and the six courses', () => {
    const [tools, methods, coursework] = content.SKILLS.rows[0].body;
    expect(tools).toMatch(/Multi.Agent.Orchestration/); // U+2011: the hyphen never breaks the line
    expect(methods).toMatch(/competitive.analysis/);
    expect(coursework.replace(/^Coursework: /, '').split(/\s·\s/)).toHaveLength(9); // the dot is glued to the item before it
  });

  it('lists the campus roles CEC, then CVC, then Armada', () => {
    expect(content.ON_CAMPUS.rows.map((row) => row.coHref)).toEqual([
      'https://www.cornellec.com/',
      'https://cornellvc.com/',
      'https://armada.build/',
    ]);
  });

  it('gives bigred.network its own project row and leaves it out of Armada', () => {
    const bigred = content.PROJECTS.rows.find((row) => row.coHref === 'https://www.bigred.network/');
    expect(bigred.co).toBe('bigred.network');
    expect(bigred.when).toBe('Feb 2026');
    const armada = content.ON_CAMPUS.rows.find((row) => row.coHref === 'https://armada.build/');
    expect(JSON.stringify(armada)).not.toMatch(/bigred|directory/i);
    expect(armada.body).toHaveLength(2);
  });

  it('presents Loadstone as venture-backed, with the funders linked in the third paragraph', () => {
    const loadstone = content.EXPERIENCE.rows.find((row) => row.coHref === 'https://loadstonelabs.com/');
    expect(loadstone.lead).toMatch(/^Venture-backed/);
    expect(loadstone.body).toHaveLength(3);
    expect(loadstone.body[2].filter((segment) => typeof segment !== 'string').map((link) => link.text)).toEqual([
      'AWS',
      expect.stringMatching(/^LvlUp.Ventures$/),
    ]);
  });

  it('names the Adobe role as a contract and leaves the location as Remote', () => {
    const adobe = content.EXPERIENCE.rows.find((row) => row.co === 'Adobe');
    expect(adobe.role).toBe('AI Strategy Consultant (Contract)');
    expect(adobe.meta).toEqual(['Remote']);
  });
});

describe('homepage content: next climb', () => {
  it('names the mountain, the route and the summit in plain words', () => {
    const { title, lead, rest, summit, zones, route } = content.NEXT_CLIMB;
    expect(title).toBe('Next climb');
    expect(lead).toBe('Kilimanjaro, Tanzania.');
    expect(rest).toMatch(/Machame route/);
    expect(summit.name).toBe('Uhuru Peak');
    expect(summit.height).toBe('19,341 ft');
    expect(zones).toEqual(['Cultivation', 'Rainforest', 'Heath and moorland', 'Alpine desert', 'Arctic summit']);
    expect(route).toBe('Planned route');
    expect(JSON.stringify(content.NEXT_CLIMB)).not.toMatch(/\u2014/);
  });
});

describe('homepage content: plain text rules', () => {
  const all = JSON.stringify(content);

  it('has no non-breaking hyphens, which the site font lacks', () => {
    expect(all).not.toContain('\u2011');
    expect(readFileSync(fileURLToPath(new URL('./content.js', import.meta.url)), 'utf8')).not.toMatch(/\u2011|\\u2011/);
  });

  it('keeps the original strength of the EXL, Midian and Loadstone claims', () => {
    expect(all).toContain('made executive-ready PowerPoint decks for global, cross-functional teams');
    expect(all).toContain('Led the build-vs-buy review of a core data integration');
    expect(all).toContain('Won venture backing and grants from ');
    expect(all).toContain(' by sizing the market and building the unit-economics model.');
    expect(all).toContain('Loadstone is a data platform for water rights in the Western U.S.');
    expect(all).toContain('It’s a sourcing tool for investors that covers');
  });
});

describe('mountain plate offset', () => {
  const css = readFileSync(fileURLToPath(new URL('./home.css', import.meta.url)), 'utf8');

  it('sits at -10px by default and only rises to -36px while the announcement shows', () => {
    expect(css).toMatch(/\.hm \.plate \{ position: absolute; top: -10px;/);
    expect(css).toMatch(/\.hm:has\(\.ann\) \.plate \{ top: -36px;/);
  });
});
