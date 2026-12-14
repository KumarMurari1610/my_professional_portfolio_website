import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { profile } from "@/data/profile";
import { getSafeEmail, getSafeExternalUrl } from "@/lib/contact";
import { Container } from "@/components/ui/Container";

const currentYear = new Date().getFullYear();

const connectLinkClass = [
  "flex h-9 items-center gap-1.5 rounded-md border border-border px-3 text-xs text-text-muted",
  "hover:border-accent hover:text-accent transition-colors duration-150",
].join(" ");

/**
 * Footer – site-wide footer.
 * Server component – no interactivity needed here.
 */
export function Footer() {
  const email = getSafeEmail(profile.email);
  const linkedinUrl = getSafeExternalUrl(profile.linkedinUrl);
  const githubUrl = getSafeExternalUrl(profile.githubUrl);

  return (
    <footer className="border-t border-border bg-bg-surface mt-auto">
      <Container as="div" className="py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Brand column */}
          <div className="sm:col-span-1">
            <Link
              href="/"
              className="text-lg font-bold text-text hover:text-accent transition-colors duration-150"
            >
              <span className="text-accent" aria-hidden="true">{"<"}</span>
              {profile.name}
              <span className="text-accent" aria-hidden="true">{" />"}</span>
            </Link>
            <p className="mt-2 text-sm text-text-muted leading-relaxed max-w-xs">
              {profile.designation}
            </p>
          </div>

          {/* Quick links */}
          <nav aria-labelledby="footer-quick-links">
            <h2
              id="footer-quick-links"
              className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4"
            >
              Quick Links
            </h2>
            <ul className="flex flex-col gap-2" role="list">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-text-muted hover:text-text transition-colors duration-150"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect – each link renders only when configured in data/profile.ts */}
          {(email || linkedinUrl || githubUrl) && (
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-text-muted mb-4">
                Connect
              </h2>
              <div className="flex flex-wrap gap-3">
                {email && (
                  <a href={`mailto:${email}`} className={connectLinkClass}>
                    <Mail size={12} aria-hidden="true" />
                    Email
                  </a>
                )}
                {linkedinUrl && (
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={connectLinkClass}
                  >
                    <ExternalLink size={12} aria-hidden="true" />
                    LinkedIn
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={connectLinkClass}
                  >
                    <ExternalLink size={12} aria-hidden="true" />
                    GitHub
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-text-muted">
          <p>© {currentYear} {profile.name}. All rights reserved.</p>
          <p>Built with Next.js · Tailwind CSS · Vercel</p>
        </div>
      </Container>
    </footer>
  );
}
