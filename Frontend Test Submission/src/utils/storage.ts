export type ShortLink = {
  shortcode: string;
  longUrl: string;
  expiry: number; // epoch ms
  createdAt: number; // epoch ms
};

const STORAGE_KEY = "short-links";

export function readAllLinks(): ShortLink[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed: ShortLink[] = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function writeAllLinks(links: ShortLink[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

export function upsertLink(newLink: ShortLink): void {
  const links = readAllLinks();
  const existingIndex = links.findIndex(l => l.shortcode.toLowerCase() === newLink.shortcode.toLowerCase());
  if (existingIndex >= 0) {
    links[existingIndex] = newLink;
  } else {
    links.push(newLink);
  }
  writeAllLinks(links);
}

export function findByShortcode(code: string): ShortLink | undefined {
  const links = readAllLinks();
  return links.find(l => l.shortcode.toLowerCase() === code.toLowerCase());
}

export function shortcodeExists(code: string): boolean {
  return !!findByShortcode(code);
}

export function generateUniqueShortcode(length = 6): string {
  const alphabet = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let attempt = "";
  let iterations = 0;
  do {
    attempt = Array.from({ length })
      .map(() => alphabet[Math.floor(Math.random() * alphabet.length)])
      .join("");
    iterations += 1;
    if (iterations > 1000) break;
  } while (shortcodeExists(attempt));
  return attempt;
}

export function isExpired(expiry: number): boolean {
  return Date.now() > expiry;
}


