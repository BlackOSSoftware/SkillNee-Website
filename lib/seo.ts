import type { Metadata } from 'next';
import { env } from './env';

export interface ResolvedSeoRedirect {
  status: number;
  location: string;
}

export interface ResolvedSeo {
  type: string;
  path: string;
  found: boolean;
  redirect: ResolvedSeoRedirect | null;
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  robotsIndex: boolean;
  robotsFollow: boolean;
  openGraph: {
    title?: string;
    description?: string;
    image?: string;
    url?: string;
    type?: string;
    siteName?: string;
  } | null;
  twitter: {
    card?: string;
    title?: string;
    description?: string;
    image?: string;
  } | null;
  jsonLdScript: string;
}

/**
 * Resolve SEO metadata for a public path via the backend SEO module.
 * Returns null when the backend is unreachable or the path is unknown —
 * callers should fall back to static metadata.
 */
export async function resolveSeo(path: string): Promise<ResolvedSeo | null> {
  try {
    const res = await fetch(`${env.apiBaseUrl}/seo/resolve?path=${encodeURIComponent(path)}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { data?: ResolvedSeo };
    return body?.data ?? null;
  } catch {
    return null;
  }
}

/** Convert a resolved SEO payload into Next.js Metadata, with a static fallback. */
export function seoToMetadata(seo: ResolvedSeo | null, fallback?: Metadata): Metadata {
  if (!seo || !seo.found || seo.type === 'redirect') return fallback ?? {};

  const og = seo.openGraph;
  const tw = seo.twitter;

  return {
    title: seo.title || undefined,
    description: seo.description || undefined,
    alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    robots: { index: seo.robotsIndex, follow: seo.robotsFollow },
    openGraph: og
      ? {
          title: og.title || undefined,
          description: og.description || undefined,
          url: og.url || undefined,
          siteName: og.siteName || undefined,
          type: og.type === 'article' ? 'article' : 'website',
          images: og.image ? [og.image] : undefined,
        }
      : undefined,
    twitter: tw
      ? {
          card:
            tw.card === 'summary_large_image' || tw.card === 'summary' || tw.card === 'player'
              ? tw.card
              : 'summary',
          title: tw.title || undefined,
          description: tw.description || undefined,
          images: tw.image ? [tw.image] : undefined,
        }
      : undefined,
  };
}
