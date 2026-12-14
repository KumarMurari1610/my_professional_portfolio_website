/**
 * SkipLink – accessible skip-to-main-content link.
 * Renders as a visually hidden link that becomes visible on keyboard focus.
 * Place this as the very first child of <body>.
 */
export function SkipLink() {
  return (
    <a
      href="#main-content"
      className={[
        "fixed top-2 left-2 z-[9999] rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-fg",
        // Visually hidden until focused
        "-translate-y-20 opacity-0 transition-transform duration-150",
        "focus:translate-y-0 focus:opacity-100",
      ].join(" ")}
    >
      Skip to main content
    </a>
  );
}
