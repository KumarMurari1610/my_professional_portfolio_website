"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useState, useCallback } from "react";
import { primaryNav } from "@/data/navigation";
import { MobileMenu } from "@/components/navigation/MobileMenu";
import { ThemeToggle } from "@/components/navigation/ThemeToggle";
import { Container } from "@/components/ui/Container";

export interface HeaderProps {
  /** Brand name shown in the wordmark (pass `profile.name` from the server layout). */
  brandName: string;
}

/**
 * Header – sticky site header with desktop nav and mobile hamburger menu.
 * Client component because it manages mobile menu open state and reads pathname.
 */
export function Header({ brandName }: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  return (
    <>
      <header
        className={[
          "fixed top-0 inset-x-0 z-30 h-16",
          "border-b border-border",
          "backdrop-blur-md",
        ].join(" ")}
        style={{ backgroundColor: "var(--nav-bg)" }}
      >
        <Container as="div" className="flex h-full items-center justify-between gap-4">
          {/* Logo / wordmark */}
          <Link
            href="/"
            className={[
              "text-lg font-bold text-text tracking-tight",
              "hover:text-accent transition-colors duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg rounded-sm",
            ].join(" ")}
          >
            <span className="text-accent" aria-hidden="true">{"<"}</span>
            {brandName}
            <span className="text-accent" aria-hidden="true">{" />"}</span>
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            <ul className="flex items-center gap-1" role="list">
              {primaryNav.map((item) => {
                const isActive = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href) && item.href !== "/";

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={[
                        "relative px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150",
                        isActive
                          ? "text-accent"
                          : "text-text-muted hover:text-text hover:bg-bg-surface",
                      ].join(" ")}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden
                          className="absolute inset-x-3 -bottom-px h-px bg-accent rounded-full"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <ThemeToggle />

            {/* Hamburger – mobile only */}
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
              className={[
                "lg:hidden flex h-9 w-9 items-center justify-center rounded-md text-text-muted",
                "transition-colors duration-150 hover:bg-bg-surface hover:text-text",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
              ].join(" ")}
            >
              <Menu size={18} aria-hidden />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu items={primaryNav} isOpen={menuOpen} onClose={closeMenu} />
    </>
  );
}
