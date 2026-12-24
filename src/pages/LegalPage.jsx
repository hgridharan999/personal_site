import SiteShell from '../site/SiteShell';
import { HEADER } from '../home/content';

// The address shown in the header and footer, so this page can't drift from them.
const EMAIL = HEADER.actions.email.href.replace(/^mailto:/, '');

const INTRO = 'This is my personal site, and I run it myself. Here is what it collects and what it doesn’t.';

const sections = [
  {
    id: 'privacy',
    title: 'Privacy policy',
    body: [
      'The site collects only what it needs to work. I don’t sell or rent anything about you.',
      'Vercel, which hosts the site, keeps standard request and error logs for security and reliability, and only for as long as those need.',
      'If you email me, I use what you send only to reply, and I’ll delete your emails if you ask.',
    ],
  },
  {
    id: 'cookies',
    title: 'Cookies and tracking',
    body: [
      'The public pages set no cookies, and there is no advertising or tracking across sites. I use Vercel Web Analytics to count page views. It works without cookies and doesn’t identify you.',
      'The climate startup search sends what you type to its search server to get results. It also keeps a random id for the current tab in your browser’s session storage, so it can count which results get clicked. The id isn’t linked to you, and it’s gone when you close the tab.',
      'If you dismiss the announcement at the top of the homepage, your browser’s local storage keeps one small flag so the line stays hidden next time. The flag stays on your device, and you can clear it any time in your browser.',
    ],
  },
  {
    id: 'terms',
    title: 'Terms of use',
    body: [
      'Please use the site lawfully, and don’t try to break it or scrape it in a way that does harm.',
      'Everything here is for information only. If you reuse something, please credit me.',
    ],
  },
  {
    id: 'contact',
    title: 'Contact',
    body: [['For privacy questions, deletion requests or anything else about this page, email me at ', { text: EMAIL, href: `mailto:${EMAIL}` }, '.']],
  },
];

/**
 * /privacy, /terms and /legal all show this one notice, in the shared shell. Each section's h2
 * carries the id (privacy, cookies, terms, contact) so a link can land on its heading.
 */
export default function LegalPage() {
  return (
    <SiteShell title="Legal & privacy" intro={INTRO}>
      {sections.map(({ id, title, body }) => (
        <section key={id} aria-labelledby={id}>
          <h2 className="head" id={id}>{title}</h2>
          <div className="sp-text">
            {body.map((paragraph, i) => (
              <p key={i}>
                {[paragraph].flat().map((part, j) =>
                  typeof part === 'string' ? part : <a key={j} href={part.href}>{part.text}</a>,
                )}
              </p>
            ))}
          </div>
        </section>
      ))}
    </SiteShell>
  );
}
