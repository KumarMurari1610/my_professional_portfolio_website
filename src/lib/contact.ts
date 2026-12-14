/**
 * Small helpers for rendering contact links from `src/data/profile.ts`.
 * Each returns `undefined` for empty or unsafe values so callers can hide the element.
 */

// Conservative address check: one "@", no whitespace and none of the characters
// that could alter a mailto URL (`?`, `&`, `#`, `,`, `;`, `<`, `>`, quotes, `%`).
const SAFE_EMAIL = /^[^\s@?&#,;<>"'%]+@[^\s@?&#,;<>"'%]+\.[^\s@?&#,;<>"'%]+$/;

/** Returns the trimmed email when it looks safe to put in a mailto link, else `undefined`. */
export function getSafeEmail(email?: string): string | undefined {
  const value = email?.trim();
  return value && SAFE_EMAIL.test(value) ? value : undefined;
}

/** Builds a `mailto:` URL with an optional, URI-encoded subject. */
export function buildMailto(email?: string, subject?: string): string | undefined {
  const safeEmail = getSafeEmail(email);
  if (!safeEmail) return undefined;
  const trimmedSubject = subject?.trim();
  return trimmedSubject
    ? `mailto:${safeEmail}?subject=${encodeURIComponent(trimmedSubject)}`
    : `mailto:${safeEmail}`;
}

/** Returns the trimmed URL when it is an absolute http(s) URL, else `undefined`. */
export function getSafeExternalUrl(url?: string): string | undefined {
  const value = url?.trim();
  if (!value) return undefined;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:" ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}
