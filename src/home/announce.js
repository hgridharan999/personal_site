// Storage for the homepage announcement's dismissal. The one thing the public site keeps in the
// browser besides the climate search's session id: a flag under the announcement's key.
// Storage can throw (private mode, blocked storage), and then the line just shows each visit.

/** True when this announcement was dismissed on this device. Never throws. */
export function isDismissed(key, storage = globalThis.localStorage) {
  try {
    return storage?.getItem(key) === '1';
  } catch {
    return false;
  }
}

/** Remembers the dismissal. Never throws. */
export function dismiss(key, storage = globalThis.localStorage) {
  try {
    storage?.setItem(key, '1');
  } catch {
    // nothing to do: the line is hidden for this visit and may return on the next
  }
}
