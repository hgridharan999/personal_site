import { useState } from 'react';

import { dismiss, isDismissed } from './announce';
import { ANNOUNCEMENT, NBSP } from './content';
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
      <SmartLink className="ann-link" href={href}>
        {text}
        <span aria-hidden="true">{NBSP}→</span>
      </SmartLink>
      <button
        type="button"
        className="ann-x"
        aria-label={dismissLabel}
        onClick={() => {
          dismiss(storageKey);
          setHidden(true);
        }}
      >
        <span aria-hidden="true">×</span>
      </button>
    </aside>
  );
}
