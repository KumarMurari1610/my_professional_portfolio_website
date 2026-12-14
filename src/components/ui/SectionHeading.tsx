import type { HTMLAttributes } from "react";

export interface SectionHeadingProps extends HTMLAttributes<HTMLDivElement> {
  /** The main heading text. */
  title: string;
  /** Optional subtitle shown below the heading. */
  subtitle?: string;
  /** Alignment of the heading block. */
  align?: "left" | "center";
}

/** Reusable heading block used at the top of content sections. */
export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className = "",
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={[
        "mb-10 md:mb-14",
        align === "center" ? "text-center" : "text-left",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      <h2 className="text-3xl font-bold tracking-tight text-text sm:text-4xl">{title}</h2>
      {subtitle && (
        <p className="mt-3 text-lg text-text-muted max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
