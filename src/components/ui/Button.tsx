import { type ButtonHTMLAttributes, forwardRef } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: false;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    "bg-accent text-accent-fg",
    "hover:bg-accent-hover",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    "disabled:opacity-50 disabled:pointer-events-none",
  ].join(" "),

  secondary: [
    "bg-bg-surface text-text border border-border",
    "hover:bg-bg-elevated hover:border-accent",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    "disabled:opacity-50 disabled:pointer-events-none",
  ].join(" "),

  ghost: [
    "bg-transparent text-text-muted",
    "hover:bg-bg-surface hover:text-text",
    "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
    "disabled:opacity-50 disabled:pointer-events-none",
  ].join(" "),
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm rounded-md gap-1.5",
  md: "h-10 px-5 text-base rounded-lg gap-2",
  lg: "h-12 px-7 text-lg rounded-lg gap-2.5",
};

/**
 * Returns the Button class string so links (`<a>` / `next/link`) can be styled
 * as buttons without nesting an anchor inside a `<button>`.
 */
export function buttonStyles({
  variant = "primary",
  size = "md",
  className = "",
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return [
    "inline-flex items-center justify-center font-medium transition-colors duration-150",
    variantClasses[variant],
    sizeClasses[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", className = "", children, ...props },
  ref,
) {
  return (
    <button ref={ref} className={buttonStyles({ variant, size, className })} {...props}>
      {children}
    </button>
  );
});
