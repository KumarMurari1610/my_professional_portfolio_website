import { serializeJsonLd, type JsonLdObject } from "@/lib/seo";

export interface JsonLdProps {
  data: JsonLdObject;
}

/**
 * Renders structured data as `<script type="application/ld+json">`.
 * The payload is escaped by `serializeJsonLd` so it cannot close the script tag.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
