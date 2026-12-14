import type { ReactNode } from "react";
import { Container, Section } from "@/components/ui";

export interface PageHeaderProps {
  title: string;
  description?: string;
  children?: ReactNode;
}

/** Page-level `<h1>` banner shared by the inner pages. */
export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <Section className="pb-8 md:pb-10 lg:pb-12">
      <Container>
        <h1 className="break-words text-4xl font-bold tracking-tight text-text sm:text-5xl">{title}</h1>
        {description && (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-text-muted">{description}</p>
        )}
        {children}
      </Container>
    </Section>
  );
}
