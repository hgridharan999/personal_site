// All visible copy for the homepage, as data (the same idea as src/ascent/data.js).
// Components own the markup; edit wording, links and dates here.
//
// Row shape:
//   { co, coHref?, role?, loc?, when?, lead?, rest?, body?: Text[], meta?: (string | { label, href, sr? })[] }
//   Text is a string, or an array of strings and { text, href } segments for inline company links.
//   - A row with a `body` opens (li.row.xp); a row without one is a plain line (li.row--plain).
//   - `lead` is the highlighted opening of the one-liner; `rest` (Text) finishes the sentence.
//   - On a row that opens, the one-liner is the <summary> (a button), so its `rest` must stay plain
//     text: a link inside it would be a control nested in a control. Link companies in the `body`.
//   - `meta` items render joined by " · ". Link items may carry `sr`, extra screen-reader text.

// Non-breaking space: keeps "Sep 2025" and "Loadstone Labs" from splitting across lines.
export const NBSP = '\u00A0';
const _ = NBSP;

// A dotted list for the ledger lines: each item stays whole (its spaces are non-breaking), and
// the dot sticks to the item before it, so a wrapped line ends with "·" instead of starting with it.
const list = (...items) => items.map((item) => item.replace(/ /g, _)).join(`${_}· `);
/** Glue every space in a short phrase, e.g. a date range, so it wraps as one piece. */
const nb = (text) => text.replaceAll(' ', _);

/** The resume is a static file in public/. It is linked with a plain <a>, never a router link. */
export const RESUME_HREF = '/Hari_Gridharan_Resume.pdf';

/** The research site: its own site on a subdomain, so links to it are external. */
export const RESEARCH_URL = 'https://research.harigridharan.com';

/** Screen-reader suffixes that explain what a link does. */
export const A11Y = {
  newTab: ' (opens in new tab)',
  pdf: ' (PDF)',
};

export const HEADER = {
  name: { first: 'Hari', last: 'Gridharan' },
  affiliation: {
    school: `Cornell${_}Dyson${_}’29${_}· Dyson${_}Scholar`,
    fellowship: 'KKR Accelerator Scholar',
    major: `Applied Economics, AI${_}minor`,
  },
  seek: {
    // one plain sentence in one colour: a blue tail read as a link
    intro: `Joining Etched as an intern in January${_}2027.`,
    rest: '',
  },
  actions: {
    resume: { label: 'Resume', href: RESUME_HREF, icon: 'file', sr: A11Y.pdf },
    // the one word in the icon row: the essays and theses live on /writing
    writing: { label: 'Writing', href: '/writing' },
    // the research site is its own site, so this one opens in a new tab and carries the ↗
    research: { label: 'Research', href: RESEARCH_URL },
    email: { label: 'Email', href: 'mailto:hg532@cornell.edu', icon: 'mail' },
    social: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harigridharan1/', icon: 'linkedin' },
      { label: 'GitHub', href: 'https://github.com/hgridharan999', icon: 'github' },
    ],
  },
};

export const EXPERIENCE = {
  id: 'experience',
  title: 'Experience',
  rows: [
    {
      role: 'Acceleration team intern',
      co: 'Etched',
      coHref: 'https://www.etched.com/',
      when: nb('Jan 2027 – Jul 2027'),
      meta: ['San Jose, CA'],
    },
    {
      role: 'CEO & Co-Founder',
      co: `Loadstone${_}Labs`,
      coHref: 'https://loadstonelabs.com/',
      when: nb('Feb 2026 – Dec 2026'),
      lead: 'Venture-backed',
      rest: ` water-rights data${_}platform.`,
      body: [
        'Loadstone is a data platform for water rights in the Western U.S. It brings the rights workflow, basin intelligence and transaction infrastructure into one place.',
        'Built the pipeline that pulled 132,000+ live water-rights records a day from 44 Colorado counties into one schema.',
        [
          'Won venture backing and grants from ',
          { text: 'AWS', href: 'https://aws.amazon.com/' },
          ' and ',
          { text: `LvlUp${_}Ventures`, href: 'https://www.lvlup.vc/' },
          ' by sizing the market and building the unit-economics model.',
        ],
      ],
      meta: ['Ithaca, NY'],
    },
    {
      role: 'Consulting Intern',
      co: 'EXL',
      coHref: 'https://www.exlservice.com/',
      when: nb('Jul 2026 – Sep 2026'),
      lead: 'Built a CRM tool',
      rest: ` for Fortune${_}100 contracts.`,
      body: [
        'Tracked scope, deliverables and renewal terms on an eight-figure book of Fortune 100 client contracts.',
        'Built a CRM tool that replaced tracking contracts by hand, so the whole client services team could see each account’s status in one place.',
        'Handled client and contract data in Salesforce, and made executive-ready PowerPoint decks for global, cross-functional teams.',
      ],
      meta: ['New York, NY', 'Hybrid'],
    },
    {
      role: 'Operations & Strategy Intern',
      co: `Midian${_}Partners`,
      when: nb('Jun 2026 – Jul 2026'),
      lead: 'Grew a lender network',
      rest: ` from 6 to 25+${_}partners.`,
      body: [
        'Grew an early-stage mortgage fintech’s lender network from 6 to 25+ partners in under five weeks. Revenue rose 310% in that time.',
        'Compared 14 agreements side by side to push back on an above-market recapture clause in talks with partner executives.',
        'Led the build-vs-buy review of a core data integration, weighing architecture, coverage and liability terms. It saved an estimated $25K.',
      ],
      meta: ['Remote'],
    },
    {
      role: 'AI Strategy Consultant (Contract)',
      co: 'Adobe',
      coHref: 'https://www.adobe.com/',
      when: nb('Jan 2026 – Apr 2026'),
      lead: 'AI strategy',
      rest: ` for $1M+ enterprise${_}contracts.`,
      body: [
        'Advised on AI product and client strategy for $1M+ enterprise contracts, and presented business cases to the IT C-suite of a Fortune 500 company.',
        'Proposed business cases for the enterprise suite now in beta testing.',
        'Did the market sizing, UX benchmarks and positioning analysis to find where AI could replace existing workflows.',
      ],
      meta: ['Remote'],
    },
    {
      role: 'Problem Design Engineer',
      co: 'IdlExperts',
      coHref: 'https://idlexperts.ai/',
      when: '2025',
      lead: 'Wrote 6 problem sets',
      rest: ` to test frontier AI${_}models.`,
      body: [
        'Designed six real-world problem sets for testing frontier AI models, each built to isolate where a model’s reasoning breaks.',
        'Benchmarked how agents behaved and whether they finished tasks, then used the failure patterns to fix the task design.',
        'Turned engineer feedback into changes that shipped to the model training and execution environments used in production.',
      ],
      meta: ['Remote', 'formerly Widget Factory'],
    },
  ],
};

export const ON_CAMPUS = {
  id: 'on-campus',
  title: 'On campus',
  rows: [
    {
      role: 'Co-President',
      co: `Cornell Entrepreneurship${_}Club`,
      coHref: 'https://www.cornellec.com/',
      when: nb('Sep 2025 – Dec 2026'),
      lead: 'Brought Paul Graham and Scott Nolan',
      rest: ` to${_}campus.`,
      body: [
        'Ran a speaker series that brought Paul Graham, Scott Nolan, Cory Levy and Tony Dang to campus. Each talk drew 150+ people.',
        `Startups to come out of the club have raised $100M+ in the last two${_}years.`,
        `Since Sep${_}2025 the club’s reels have drawn 850,000+ views on Instagram, and its posts 350,000+ impressions on LinkedIn.`,
        'Scouted student-led startups in technical fields and wrote an investment thesis and operating plan for each.',
      ],
      meta: ['Ithaca, NY'],
    },
    {
      role: 'Analyst',
      co: `Cornell Venture${_}Capital`,
      coHref: 'https://cornellvc.com/',
      when: nb('Sep 2026 – now'),
      lead: 'Biotech M&A diligence',
      rest: ` for RA${_}Capital.`,
      body: [
        [
          'Lead a workstream on CVC’s project for ',
          { text: `RA${_}Capital`, href: 'https://www.racap.com/' },
          ', a biotech crossover fund. It covers market conditions and which assets to prioritize, including M&A targets and how they fit pharma pipelines.',
        ],
        [
          'Built a pipeline of AI agents that sources deals for ',
          { text: `G20${_}Ventures`, href: 'https://www.g20vc.com/' },
          ', and wrote the investment memo on my top pick.',
        ],
      ],
      meta: ['Ithaca, NY'],
    },
    {
      role: 'Builder',
      co: `Cornell${_}Armada`,
      coHref: 'https://armada.build/',
      when: nb('Jan 2026 – now'),
      lead: 'A YC-backed community',
      rest: ` of Cornell${_}builders.`,
      body: [
        'Led technical projects on Armada’s AI-native product suite. Armada works with VCs at $200M+ AUM.',
        'Built experimental projects in drone synchronization, ML apps, code optimizers and full-stack platforms.',
      ],
    },
  ],
};

// Question-driven work with findings. Each row is a short card that links out to its page on the
// research site: status in the quiet line under the title, the date on the right. The funder is
// named only in the disclosure on those pages, so the titles here stay neutral.
export const RESEARCH = {
  id: 'research',
  title: 'Research',
  rows: [
    {
      co: 'Texas governor upset',
      coHref: `${RESEARCH_URL}/kalshi-texas-governor`,
      loc: 'In progress',
      when: nb('Dec 2026'),
      lead: 'Did power stocks price it in',
      rest: ` before election${_}night?`,
    },
    {
      co: 'OEIS A363004',
      coHref: `${RESEARCH_URL}/gilbreath`,
      loc: 'Published',
      when: nb('Jul 2026'),
      lead: 'Computed a new term',
      rest: ` tied to Gilbreath’s${_}conjecture.`,
    },
  ],
};

// The slim line above the header on the homepage. Bump the key's suffix for the next announcement
// so an earlier dismissal does not hide it.
export const ANNOUNCEMENT = {
  text: 'New research: how Wall Street priced the Texas governor upset',
  href: `${RESEARCH_URL}/kalshi-texas-governor`,
  storageKey: 'hg:announce:research-2026-12',
  dismissLabel: 'Dismiss announcement',
};

export const PROJECTS = {
  id: 'projects',
  title: 'Projects',
  rows: [
    {
      co: 'Siriously',
      coHref: 'https://siriously-landing.vercel.app/',
      loc: 'Cornell Local AI Hackathon',
      when: nb('Nov 2026'),
      lead: 'Mac voice control',
      rest: ` that works with the wifi${_}off.`,
      body: [
        'Voice control for the Mac that runs entirely on the machine. You say the whole request, like “open Slack and say the build is up,” and it does the steps itself, in any app. Apple’s Voice Control makes you name each button one at a time. Built by a team of two at the Cornell Local AI Hackathon.',
        'Argmax’s WhisperKit transcribes as you talk, and SpeakerKit locks it to your voice, so it ignores anyone else. Simple commands run straight away without calling the model. Everything else goes to Bonsai 2 4B, a small model running locally, which plans the steps. It presses menus, shortcuts and buttons, so it never has to guess where to click on the screen. A live captions page shows what it heard and who said it.',
        'Built the planner, the fast path that keeps simple commands from ever reaching the model, and the eval. It gets 74 of 77 test commands right, including 29 of 32 it was never tuned on.',
      ],
      meta: [
        'Python',
        'Swift',
        'Bonsai 2',
        { label: 'Demo', href: 'https://www.youtube.com/watch?v=ZjN_ducezP0', sr: ' for Siriously' },
        { label: 'Repo', href: 'https://github.com/Henrik66/siriously', sr: ' for Siriously' },
      ],
    },
    {
      co: 'First Signal',
      coHref: 'https://cvc-hackathon.vercel.app/',
      loc: 'CVC hackathon',
      when: nb('Nov 2026'),
      lead: 'Finds deep-tech founders',
      rest: ` before their first${_}round.`,
      body: [
        'A sourcing tool that finds deep-tech researchers and SBIR-funded spinouts before they raise, using only public records. Built for the CVC hackathon.',
        'You type an investment thesis, and it turns that into the terms researchers actually use. Then it pulls matching papers from OpenAlex, grants from NIH and NSF, and 207,000 SBIR and STTR awards. It checks about 610,000 SEC Form D filings to drop anyone who has already raised. Every lead links back to the paper, grant or filing it came from.',
        'Built the scoring model, which rates about 10,600 SBIR-stage companies on their odds of a first private raise. On years it wasn’t trained on, the companies it ranks in the top 10% go on to raise 2.85 times as often as average.',
      ],
      meta: [
        'Python',
        'FastAPI',
        'scikit-learn',
        'Next.js',
        { label: 'Demo', href: 'https://cvc-hackathon.vercel.app/app', sr: ' for First Signal' },
      ],
    },
    {
      co: 'Vest Practices',
      loc: 'DNHacks 2026',
      when: nb('Sep 2026'),
      lead: 'AI glasses',
      rest: ` that coach tradespeople on the${_}job.`,
      body: [
        [
          'A wearable training system for tradespeople, built on AI glasses by a team of five at ',
          { text: 'DNHacks 2026', href: 'https://dnhacks.org/' },
          ' (Energy & Industrialization track).',
        ],
        'The glasses see what the trainee sees and talk back: a detector trained on the team’s own footage, a vision model that reads part markings, voice activation and a synthesized voice in the ear. Every session is stored as structured data, so the trainer can see what each trainee has learned.',
        'Built the electrical-voltage detector and the WebSocket link that streams the Ray-Ban glasses’ live feed to a computer.',
      ],
      meta: [
        { label: 'Demo', href: 'https://vestpractices.vercel.app/' },
        { label: 'Entry', href: 'https://portal.dnhacks.org/e/2026/showcase/b-v-est-practices' },
        { label: 'Team repo', href: 'https://github.com/8ddieHu0314/dnhacks' },
      ],
    },
    {
      co: 'bigred.network',
      coHref: 'https://www.bigred.network/',
      loc: 'Cornell builder directory',
      when: nb('Feb 2026'),
      lead: 'A directory of 65+',
      rest: ` Cornell${_}builders.`,
      body: [
        'An unofficial map of the people building at Cornell: founders, engineers and researchers, with their programs, clubs and links.',
        'Every request to join is reviewed by hand. Members can be filtered, and a network graph shows how they and their clubs connect.',
      ],
      meta: ['TypeScript', 'Supabase'],
    },
    {
      co: 'Climate startup search',
      loc: 'Venture sourcing',
      when: nb('Dec 2025 – Jan 2026'),
      lead: 'A search engine',
      rest: ` for 212 climate${_}startups.`,
      body: [
        'It’s a sourcing tool for investors that covers 212 climate-tech startups in 12 verticals. It ranks them on founder backgrounds, patent data and market signals.',
        'Each search runs two ways: by meaning, with BERT embeddings in FAISS, and by keyword, with BM25. Reciprocal rank fusion merges the two result lists. Queries are expanded with synonyms, and ranking quality is measured with NDCG@10.',
      ],
      meta: [
        'Python',
        'FastAPI',
        'FAISS',
        { label: 'Demo', href: '/climate-search', sr: ' for climate startup search' },
        { label: 'Repo', href: 'https://github.com/hgridharan999/climate_tech_discovery_backend' },
      ],
    },
  ],
};

// Essays are a static list, newest first, using the softer panel titles. The hidden essay is left
// out on purpose, and a test checks every slug against src/blog/posts.
export const WRITING = {
  id: 'writing',
  title: 'Writing',
  note: 'Everything here is my own writing. None of it is AI-generated.',
  memos: { label: 'Investment memos', items: [] }, // shown once there is a memo to list
  essaysLabel: 'Essays',
  essays: [
    { slug: 'satisfaction-and-peace', title: 'Satisfaction and Peace', date: '2026-11-18', when: nb('Nov 2026') },
    { slug: 'tat-tvam-asi', title: 'Tat Tvam Asi and Conviction', date: '2026-10-06', when: nb('Oct 2026') },
    {
      slug: 'solipsism-take-every-risk',
      title: 'Solipsism and the Case for Taking More Risks',
      date: '2026-03-15',
      when: nb('Mar 2026'),
    },
    {
      slug: 'neuroplasticity-and-change',
      title: 'Why Neuroplasticity Gives Me Reasons to Keep Growing and Proves Bojack Wrong',
      date: '2026-02-23',
      when: nb('Feb 2026'),
    },
  ],
  thesesLink: { label: 'Me in 10 bullet points', href: '/writing' },
};

export const OFF_CLOCK = {
  id: 'off-the-clock',
  title: 'When I’m not working',
  also: `I also lift, play Catan (nationally ranked on colonist.io) and Brawl${_}Stars (top${_}100 in the world with Nani), cook regional Indian food and${_}sing.`,
  rows: [
    {
      co: 'Mountaineering',
      loc: 'Colorado fourteeners',
      when: nb('Jun 2025 – now'),
      lead: '8 Colorado fourteeners',
      rest: ` so${_}far.`,
      body: [
        'I love hiking and being outdoors in general. Lately that means working through Colorado’s fourteeners: the first was Mt. Bierstadt in June 2025, and the most recent was the Decalibron loop.',
      ],
      meta: [{ label: 'Trail log', href: '/hiking', sr: ' for mountaineering' }],
    },
    {
      co: 'Rock climbing',
      loc: 'Bouldering',
      lead: 'Flashed a V4',
      rest: `, and climbed Tabletop, a${_}5.10.`,
      body: ['Mostly bouldering, both in the gym and outside.'],
    },
  ],
};

// The ending's footer. Contact links reuse the header's data so the two cannot drift.
const { resume, email, social } = HEADER.actions;

// The toolkit and coursework, kept but closed by default: they are reference detail (and on the
// resume), and as open ledger lines in the header they crowded the first screen.
export const SKILLS = {
  id: 'skills',
  title: 'Skills',
  rows: [
    {
      co: 'Toolkit and coursework',
      lead: 'Financial modeling',
      rest: `, Excel, Bloomberg, SQL,${_}Python.`,
      body: [
        `Tools: ${list('Excel', 'PowerPoint', 'Bloomberg', 'SQL', 'Python', 'FastAPI', 'React/TypeScript', 'Cloudflare', 'Claude Code', 'Multi-Agent Orchestration', 'Salesforce')}`,
        `Methods: ${list('financial modeling', 'market sizing', 'competitive analysis', 'unit economics')}`,
        `Coursework: ${list('Spreadsheet Modeling', 'Linear Algebra', 'Math Foundations of CS', 'Computational Mathematics', 'Finance', 'Financial Accounting', 'Statistics', 'Business Management', 'Management Communication')}`,
      ],
    },
  ],
};

// The page ends on the next climb: Kilimanjaro, drawn from real terrain (src/home/kili). The route is
// planned, not climbed, so the drawing dashes it. Zones run from the plains up, matching kili/zones.js.
export const NEXT_CLIMB = {
  id: 'next-climb',
  title: 'Next climb',
  lead: 'Kilimanjaro, Tanzania.',
  rest: ` The Machame route, 7${_}days.`,
  summit: { name: 'Uhuru Peak', height: `19,341${_}ft` },
  places: { mawenzi: 'Mawenzi', start: 'Machame Gate', camp: 'Barafu Camp' },
  zones: ['Cultivation', 'Rainforest', 'Heath and moorland', 'Alpine desert', 'Arctic summit'],
  route: 'Planned route',
};

/** Resume, email, LinkedIn, GitHub as SmartLink props. `arrow: true` picks the glyph for the link kind. */
export const CONTACT_LINKS = [
  { label: resume.label, href: resume.href, arrow: '↓', sr: resume.sr },
  { label: email.href.replace(/^mailto:/, ''), href: email.href },
  ...social.map(({ label, href }) => ({ label, href, arrow: true })),
];

export const FOOTER = {
  open: `Email is the fastest way to reach${_}me.`,
  updated: { label: 'Last updated', date: 'Dec 2026', datetime: '2026-12' },
};
