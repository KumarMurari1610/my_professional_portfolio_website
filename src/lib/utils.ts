/**
 * General utility functions for styling, formatting, and string manipulation.
 */

/**
 * Combines conditional class names into a single clean string.
 */
export function cn(...inputs: (string | undefined | null | false)[]): string {
  return inputs.filter(Boolean).join(" ");
}

/**
 * Formats an ISO or YYYY-MM-DD date string into a human-readable date.
 * Returns the input string directly if parsing fails or if it's already formatted.
 */
export function formatDate(dateString: string): string {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  } catch {
    return dateString;
  }
}

/**
 * Estimates reading time in minutes for a given text or markdown string.
 * Uses an average reading speed of 200 words per minute.
 */
export function calculateReadingTime(text: string, wpm = 200): string {
  if (!text || typeof text !== "string") return "1 min read";
  // Strip markdown formatting characters and code blocks roughly for word count
  const cleanText = text
    .replace(/```[\s\S]*?```/g, "")
    .replace(/[#*`_~>[\]()]/g, "")
    .trim();
  const wordCount = cleanText.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(wordCount / wpm));
  return `${minutes} min read`;
}

/**
 * Truncates text to a specified maximum length and appends ellipsis.
 */
export function truncateText(text: string, maxLength: number): string {
  if (!text || text.length <= maxLength) return text;
  return `${text.slice(0, maxLength).trim()}...`;
}

/**
 * Converts a string into a URL-friendly slug.
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}
