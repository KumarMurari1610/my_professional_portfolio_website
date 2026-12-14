import type { NavItem } from "@/types";

/** Typed navigation configuration.
 *  Routes are drawn from Architecture-Plan section 4.
 */

export type { NavItem };

/** Primary navigation items rendered in the header. */
export const primaryNav: NavItem[] = [
  { label: "Home",         href: "/",             exact: true },
  { label: "About",        href: "/about" },
  { label: "Expertise",    href: "/expertise" },
  { label: "Experience",   href: "/experience" },
  { label: "Portfolio",    href: "/portfolio" },
  { label: "Certifications", href: "/certifications" },
  { label: "Blog",         href: "/blog" },
  { label: "Consultancy",  href: "/consultancy" },
  { label: "Contact",      href: "/contact" },
];

/** Footer navigation – a subset of the primary nav. */
export const footerNav: NavItem[] = [
  { label: "About",        href: "/about" },
  { label: "Portfolio",    href: "/portfolio" },
  { label: "Blog",         href: "/blog" },
  { label: "Consultancy",  href: "/consultancy" },
  { label: "Contact",      href: "/contact" },
];
