"use client";

import { useTheme } from "next-themes";
import { Sun, Moon, Monitor } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * ThemeToggle – cycles through dark → light → system.
 * Client component; must be used inside <ThemeProvider>.
 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  // Avoid hydration mismatch: render nothing until mounted.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- canonical SSR hydration guard
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-9 w-9" aria-hidden />;
  }

  const nextTheme = theme === "dark" ? "light" : theme === "light" ? "system" : "dark";
  const label =
    theme === "dark"
      ? "Switch to light theme"
      : theme === "light"
        ? "Switch to system theme"
        : "Switch to dark theme";

  const Icon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  return (
    <button
      type="button"
      aria-label={label}
      onClick={() => setTheme(nextTheme)}
      className={[
        "flex h-9 w-9 items-center justify-center rounded-md text-text-muted",
        "transition-colors duration-150 hover:bg-bg-surface hover:text-text",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
      ].join(" ")}
    >
      <Icon size={18} aria-hidden />
    </button>
  );
}
