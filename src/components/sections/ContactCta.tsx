import Link from "next/link";
import { Mail } from "lucide-react";
import type { Profile } from "@/types";
import { Container, Section, buttonStyles } from "@/components/ui";
import { buildMailto } from "@/lib/contact";

export interface ContactCtaProps {
  profile: Profile;
  /**
   * `link` (default): the primary button goes to `enquiryCta.href`, plus a mailto
   * button when an email is configured.
   * `mailto`: the primary button is a mailto link only. The whole block is hidden
   * when the CTA is disabled or no valid email is configured.
   */
  mode?: "link" | "mailto";
  /** Subject used for mailto links (URI-encoded automatically). */
  mailtoSubject?: string;
}

/**
 * Contact / enquiry block driven by `profile.enquiryCta` and `profile.email`.
 * No dummy buttons: every action renders only when its target is configured.
 */
export function ContactCta({ profile, mode = "link", mailtoSubject }: ContactCtaProps) {
  const { enquiryCta } = profile;
  const mailto = buildMailto(profile.email, mailtoSubject);

  if (mode === "mailto" && (!enquiryCta.enabled || !mailto)) {
    return null;
  }

  return (
    <Section alternate aria-labelledby="contact-cta-heading">
      <Container>
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-bg-surface px-6 py-12 text-center sm:px-12">
          <h2
            id="contact-cta-heading"
            className="text-3xl font-bold tracking-tight text-text sm:text-4xl"
          >
            {enquiryCta.title ?? "Get in touch"}
          </h2>
          {enquiryCta.description && (
            <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
              {enquiryCta.description}
            </p>
          )}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {mode === "mailto" && mailto ? (
              <a href={mailto} className={buttonStyles({ variant: "primary", size: "lg" })}>
                <Mail size={18} aria-hidden="true" />
                {enquiryCta.buttonText}
              </a>
            ) : (
              <>
                {enquiryCta.enabled && (
                  <Link
                    href={enquiryCta.href}
                    className={buttonStyles({ variant: "primary", size: "lg" })}
                  >
                    {enquiryCta.buttonText}
                  </Link>
                )}
                {mailto && (
                  <a href={mailto} className={buttonStyles({ variant: "secondary", size: "lg" })}>
                    <Mail size={18} aria-hidden="true" />
                    Email me
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
