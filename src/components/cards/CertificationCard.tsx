import Image from "next/image";
import { Award, ExternalLink } from "lucide-react";
import type { Certification } from "@/types";
import { Badge } from "@/components/ui";

export interface CertificationCardProps {
  certification: Certification;
}

/**
 * Card for one certification. The badge image, year and verification link are
 * optional and only rendered when configured (no fabricated links).
 */
export function CertificationCard({ certification }: CertificationCardProps) {
  const { name, issuer, year, badgeImage, verifyUrl, description, skills } = certification;

  return (
    <article className="flex h-full flex-col rounded-xl border border-border bg-bg-surface p-6 transition-colors duration-150 hover:border-accent">
      <div className="flex items-start gap-4">
        {badgeImage ? (
          <Image
            src={badgeImage}
            alt={`${name} badge`}
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-lg object-contain"
          />
        ) : (
          <span
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"
            aria-hidden="true"
          >
            <Award size={26} />
          </span>
        )}
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug text-text">{name}</h3>
          <p className="mt-1 text-sm text-text-muted">
            {issuer}
            {year ? ` · ${year}` : ""}
          </p>
        </div>
      </div>

      {description && (
        <p className="mt-4 text-sm leading-relaxed text-text-muted">{description}</p>
      )}

      {skills && skills.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" role="list" aria-label="Covered skills">
          {skills.map((skill) => (
            <li key={skill}>
              <Badge variant="default">{skill}</Badge>
            </li>
          ))}
        </ul>
      )}

      {verifyUrl && (
        <a
          href={verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
        >
          Verify credential
          <ExternalLink size={14} aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      )}
    </article>
  );
}
