// Logging in and out reloads the page, which clears React state.
// Likes are kept in localStorage so they are still there after that.

// quote id -> ids (user.sub) of the users who liked the quote
export type Likes = Record<number, string[]>;

const STORAGE_KEY = 'quote-likes';

export function readLikes(): string {
  return localStorage.getItem(STORAGE_KEY) ?? '{}';
}

export function parseLikes(savedLikes: string): Likes {
  try {
    return JSON.parse(savedLikes) as Likes;
  } catch {
    return {};
  }
}

export function saveLikes(likes: Likes): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(likes));
  // Browsers send this event only to other tabs, so tell this tab as well.
  window.dispatchEvent(new Event('storage'));
}

export function subscribeToLikes(onChange: () => void): () => void {
  window.addEventListener('storage', onChange);
  return () => window.removeEventListener('storage', onChange);
}
