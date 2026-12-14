import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, ExternalLink, User } from "lucide-react";
import type { Profile } from "@/types";
import { Container, Section, buttonStyles } from "@/components/ui";

export interface HeroProps {
  profile: Profile;
}

/**
 * Home page hero. The Resume and LinkedIn CTAs are rendered only when
 * `profile.resumePath` / `profile.linkedinUrl` are configured (no dummy buttons).
 */
export function Hero({ profile }: HeroProps) {
  const { name, designation, headline, intro, yearsOfExperience, photoPath, resumePath, linkedinUrl } =
    profile;

  return (
    <Section className="pt-12 md:pt-16 lg:pt-20">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">{name}</p>
            <h1 className="mt-4 break-words text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
              {headline}
            </h1>
            <p className="mt-5 text-lg font-medium text-text">{designation}</p>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              {intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/portfolio" className={buttonStyles({ variant: "primary", size: "lg" })}>
                Explore My Architecture Portfolio
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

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
            </div>
          </div>

          <div className="mx-auto w-full max-w-sm">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-bg-surface">
              {photoPath ? (
                <Image
                  src={photoPath}
                  alt={`Portrait of ${name}`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 384px, 80vw"
                  className="object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 text-text-muted">
                  <User size={72} aria-hidden="true" strokeWidth={1.25} />
                  <p className="px-6 text-center text-xs">
                    Photo placeholder. Set <code className="font-mono">photoPath</code> in{" "}
                    <code className="font-mono">src/data/profile.ts</code>.
                  </p>
                </div>
              )}
            </div>
            <p className="mt-4 rounded-xl border border-border bg-bg-surface px-5 py-4 text-center">
              <span className="block text-3xl font-bold text-accent">{yearsOfExperience}</span>
              <span className="text-sm text-text-muted">years of IT experience</span>
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
