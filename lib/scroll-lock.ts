type Listener = (locked: boolean) => void;

let lockCount = 0;
const listeners = new Set<Listener>();

function notify() {
  const locked = lockCount > 0;
  for (const listener of listeners) listener(locked);
}

/** Stop page scrolling while an overlay (menu, lightbox) is open. */
export function lockScroll() {
  lockCount += 1;
  if (lockCount === 1) notify();
}

/** Release one scroll lock. Safe to call more than once per lock. */
export function unlockScroll() {
  if (lockCount === 0) return;
  lockCount -= 1;
  if (lockCount === 0) notify();
}

export function subscribeScrollLock(listener: Listener) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function isScrollLocked() {
  return lockCount > 0;
}
