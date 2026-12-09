import type { ResolvedSeo } from '@/lib/seo';

/** Renders backend-generated JSON-LD structured data for a resolved page. */
export function SeoJsonLd({ seo }: { seo: ResolvedSeo | null }) {
  if (!seo?.jsonLdScript || seo.jsonLdScript === '[]') return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: seo.jsonLdScript }}
    />
  );
}
