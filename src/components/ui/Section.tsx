import type { HTMLAttributes } from "react";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: "section" | "div" | "article";
  /** Apply an alternate background (bg-surface) instead of the default page bg. */
  alternate?: boolean;
}

/** Vertical rhythm wrapper for page sections. */
export function Section({
  as: Tag = "section",
  alternate = false,
  className = "",
  children,
  ...props
}: SectionProps) {
  return (
    <Tag
      className={[
        "py-16 md:py-20 lg:py-24",
        alternate ? "bg-bg-surface" : "bg-bg",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </Tag>
  );
}
