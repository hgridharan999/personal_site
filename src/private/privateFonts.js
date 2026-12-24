// The private area (/me and the trainers) still sets type in older Google families. Public pages are
// all self-hosted Geist, so these stylesheets load from here instead of index.html and only a
// signed-in visitor pays for them.
export const PRIVATE_FONT_LINKS = [
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: '' },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap',
  },
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;600;700;800;900&family=Instrument+Serif:ital@0;1&family=Space+Mono:wght@400;700&display=swap',
  },
];

/** Adds each link to <head> once; a second call, or a link already in the page, adds nothing. */
export function loadPrivateFonts(doc = document) {
  for (const { href, ...attrs } of PRIVATE_FONT_LINKS) {
    if (doc.head.querySelector(`link[href="${href}"]`)) continue;
    const link = Object.assign(doc.createElement('link'), { href, ...attrs });
    doc.head.appendChild(link);
  }
}
