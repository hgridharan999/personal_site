import { Link } from 'react-router-dom';

import { HEADER } from '../home/content';
import Mark from '../home/Mark';
import { SmartLink } from '../home/rows';
import { useHomeDocument } from '../home/useHomeDocument';
import SiteFooter from './SiteFooter';
import { useDocumentTitle } from './useDocumentTitle';
import { useNoindex } from './useNoindex';
// home.css carries the tokens and document rules this shell reuses; it ships with the homepage
// already, so importing it here adds no download for a visitor who started on "/".
import '../home/home.css';
import './site.css';

/** The research site's link, at the right of the top bar on every public page. */
export function ResearchLink() {
  const { label, href } = HEADER.actions.research;
  return <SmartLink className="act-txt sp-research" href={href} arrow>{label}</SmartLink>;
}

/**
 * The frame every page the homepage links to sits in: a small home link, the page title and
 * intro, the page itself, and the homepage's contact footer. Rendering under .hm gives the page
 * the homepage's tokens and type, and useHomeDocument turns the dark site shell white (also
 * before first paint on client-side navigation).
 *
 * `title` is the visible h1; `docTitle` is the browser tab title and defaults to it. A page with
 * no h1 of its own (a post sets its headline in Instrument Serif) passes only `docTitle`.
 * `wide` opens the column to 1040px for the two-column pages. The private pages that share this
 * look (/login, /nightly) pass `noindex` to stay out of search indexes and `footer={false}` to
 * leave out the public contact footer and the Research link. Essays pass `pitch={false}` to keep the footer's contact
 * links but drop its internship line.
 */
export default function SiteShell({ title, docTitle = title, intro, wide = false, noindex = false, footer = true, pitch = true, children }) {
  useHomeDocument();
  useDocumentTitle(docTitle);
  useNoindex(noindex);

  return (
    <div className={`hm sp${wide ? ' sp-wide' : ''}`}>
      <header className="wrap sp-top">
        <Link to="/" className="sp-home">
          <Mark />
          <span className="sp-name"><span className="sp-hari">Hari</span> Gridharan</span>
          <span className="sr-only">, home</span>
        </Link>
        {!noindex && <ResearchLink />}
      </header>
      <main className="wrap sp-main">
        {title && <h1 className="sp-title">{title}</h1>}
        {intro && <p className="sp-intro">{intro}</p>}
        {children}
      </main>
      {footer && <SiteFooter pitch={pitch} />}
    </div>
  );
}
