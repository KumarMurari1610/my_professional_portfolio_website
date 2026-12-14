import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Download, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { buildMailto, getSafeEmail, getSafeExternalUrl } from "@/lib/contact";
import { buildMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/sections";
import { Container, Section, buttonStyles } from "@/components/ui";

export const metadata: Metadata = buildMetadata({
  title: "Contact",
  description: `Contact details for ${profile.name}: email, LinkedIn and resume download.`,
  path: "/contact",
});

interface DetailRowProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}

function DetailRow({ icon, label, children }: DetailRowProps) {
  return (
    <li className="flex items-start gap-4 rounded-xl border border-border bg-bg-surface p-5">
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"
        aria-hidden="true"
      >
        {icon}
      </span>
      <div className="min-w-0">
        <h2 className="text-sm font-semibold uppercase tracking-widest text-text-muted">{label}</h2>
        <div className="mt-1 break-words text-base text-text">{children}</div>
      </div>
    </li>
  );
}

export default function ContactPage() {
  const email = getSafeEmail(profile.email);
  const mailto = buildMailto(profile.email, `Enquiry for ${profile.name}`);
  const phone = profile.phone?.trim();
  const phoneHref = phone ? `tel:+${phone.replace(/\D/g, "")}` : undefined;
  const linkedinUrl = getSafeExternalUrl(profile.linkedinUrl);
  const resumePath = profile.resumePath?.trim();
  const location = profile.location?.trim();

  const hasDetails = Boolean(email || phone || linkedinUrl || resumePath || location);

  return (
    <>
      <PageHeader
        title="Contact"
        description="Get in touch about architecture roles, advisory conversations or collaboration."
      />

      <Section className="pt-0 md:pt-0 lg:pt-0" aria-label="Contact details">
        <Container>
          {hasDetails ? (
            <ul className="grid max-w-3xl gap-4" role="list">
              {email && (
                <DetailRow icon={<Mail size={20} />} label="Email">
                  <a
                    href={`mailto:${email}`}
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    {email}
                  </a>
                </DetailRow>
              )}
              {phone && phoneHref && (
                <DetailRow icon={<Phone size={20} />} label="Phone">
                  <a href={phoneHref} className="text-accent underline-offset-4 hover:underline">
                    {phone}
                  </a>
                </DetailRow>
              )}
              {linkedinUrl && (
                <DetailRow icon={<ExternalLink size={20} />} label="LinkedIn">
                  <a
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    {linkedinUrl}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </DetailRow>
              )}
              {resumePath && (
                <DetailRow icon={<Download size={20} />} label="Resume">
                  <a
                    href={resumePath}
                    download
                    className="text-accent underline-offset-4 hover:underline"
                  >
                    Download resume
                  </a>
                </DetailRow>
              )}
              {location && (
                <DetailRow icon={<MapPin size={20} />} label="Location">
                  {location}
                </DetailRow>
              )}
            </ul>
          ) : (
            <p className="max-w-3xl rounded-xl border border-dashed border-border px-5 py-6 text-sm text-text-muted">
              Contact details have not been configured yet. Set <code className="font-mono">email</code>,{" "}
              <code className="font-mono">linkedinUrl</code> and{" "}
              <code className="font-mono">resumePath</code> in{" "}
              <code className="font-mono">src/data/profile.ts</code>.
            </p>
          )}

          {(mailto || linkedinUrl || resumePath) && (
            <div className="mt-8 flex flex-wrap items-center gap-3">
              {mailto && (
                <a href={mailto} className={buttonStyles({ variant: "primary", size: "lg" })}>
                  <Mail size={18} aria-hidden="true" />
                  Send an email
                </a>
              )}
              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: "secondary", size: "lg" })}
                >
                  Connect on LinkedIn
                  <ExternalLink size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {resumePath && (
                <a
                  href={resumePath}
                  download
                  className={buttonStyles({ variant: "secondary", size: "lg" })}
                >
                  <Download size={18} aria-hidden="true" />
                  Download Resume
                </a>
              )}
            </div>
          )}
        </Container>
      </Section>
    </>
  );
}
