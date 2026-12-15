import { useState } from 'react';

import { dismiss, isDismissed } from './announce';
import { ANNOUNCEMENT } from './content';
import { SmartLink } from './rows';

/**
 * One slim line above the header, linking to the new research. The page renders only in the
 * browser, so reading storage in the first render means a returning visitor who dismissed it
 * never sees it appear and vanish, and the header never jumps.
 */
export default function Announcement() {
  const { text, href, storageKey, dismissLabel } = ANNOUNCEMENT;
  const [hidden, setHidden] = useState(() => isDismissed(storageKey));
  if (hidden) return null;

  return (
    <aside className="wrap ann" aria-label="Announcement">
      <SmartLink className="ann-link" href={href} arrow>{text}</SmartLink>
      <button
        type="button"
        className="ann-x"
        aria-label={dismissLabel}
        onClick={() => {
          dismiss(storageKey);
          setHidden(true);
          // The button is about to unmount; hand focus to the next control, the header's first
          // contact link, so keyboard and screen-reader users keep their place.
          document.querySelector('.hm .act a')?.focus();
        }}
      >
        <span aria-hidden="true">×</span>
      </button>
    </aside>
  );
}
