import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container, Section, buttonStyles } from "@/components/ui";

/** Branded 404 page. Next.js adds `noindex` to not-found responses automatically. */
export default function NotFound() {
  return (
    <Section>
      <Container className="max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-accent">Error 404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-text sm:text-5xl">Page not found</h1>
        <p className="mt-4 text-lg leading-relaxed text-text-muted">
          The page you are looking for does not exist or may have moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={buttonStyles({ variant: "primary", size: "lg" })}>
            <ArrowLeft size={18} aria-hidden="true" />
            Back to home
          </Link>
          <Link href="/portfolio" className={buttonStyles({ variant: "secondary", size: "lg" })}>
            View portfolio
          </Link>
        </div>
      </Container>
    </Section>
  );
}
