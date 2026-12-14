import type { HTMLAttributes } from "react";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  as?: "div" | "section" | "article" | "main" | "aside";
}

/** Full-width wrapper that centres content and applies horizontal padding. */
export function Container({ as: Tag = "div", className = "", children, ...props }: ContainerProps) {
  return (
    <Tag
      className={["mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </Tag>
  );
}
