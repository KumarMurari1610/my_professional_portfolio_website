import type { HTMLAttributes } from "react";

export type ProseProps = HTMLAttributes<HTMLDivElement>;

/**
 * Applies consistent typographic styles to arbitrary HTML / MDX content.
 * Relies on Tailwind's utility classes rather than the @tailwindcss/typography
 * plugin (which is not installed), so we apply the rhythm manually.
 */
export function Prose({ className = "", children, ...props }: ProseProps) {
  return (
    <div
      className={[
        // Base text
        "text-base text-text leading-relaxed break-words",
        // Headings
        "[&_h1]:text-4xl [&_h1]:font-bold [&_h1]:tracking-tight [&_h1]:text-text [&_h1]:mt-8 [&_h1]:mb-4",
        "[&_h2]:text-3xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-text [&_h2]:mt-8 [&_h2]:mb-4",
        "[&_h3]:text-2xl [&_h3]:font-semibold [&_h3]:text-text [&_h3]:mt-6 [&_h3]:mb-3",
        "[&_h4]:text-xl  [&_h4]:font-semibold [&_h4]:text-text [&_h4]:mt-6 [&_h4]:mb-2",
        // Paragraph
        "[&_p]:my-4 [&_p]:leading-relaxed",
        // Links
        "[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-2 [&_a]:hover:text-accent-hover",
        // Lists
        "[&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul>li]:my-1",
        "[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol>li]:my-1",
        // Blockquote
        "[&_blockquote]:border-l-4 [&_blockquote]:border-accent [&_blockquote]:pl-4 [&_blockquote]:my-6 [&_blockquote]:text-text-muted [&_blockquote]:italic",
        // Code
        "[&_code]:rounded [&_code]:bg-bg-elevated [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-sm [&_code]:font-mono [&_code]:text-text",
        "[&_pre]:my-6 [&_pre]:rounded-lg [&_pre]:bg-bg-elevated [&_pre]:p-4 [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0",
        // Horizontal rule
        "[&_hr]:my-8 [&_hr]:border-border",
        // Images
        "[&_img]:rounded-lg [&_img]:my-6 [&_img]:max-w-full",
        // Strong / em
        "[&_strong]:font-semibold [&_strong]:text-text",
        "[&_em]:italic",
        // Tables
        // block + overflow-x-auto lets a wide table scroll inside the prose column instead of the page
        "[&_table]:my-6 [&_table]:block [&_table]:w-full [&_table]:max-w-full [&_table]:overflow-x-auto [&_table]:text-sm [&_table]:border-collapse",
        "[&_th]:border [&_th]:border-border [&_th]:bg-bg-surface [&_th]:px-4 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold",
        "[&_td]:border [&_td]:border-border [&_td]:px-4 [&_td]:py-2",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}
