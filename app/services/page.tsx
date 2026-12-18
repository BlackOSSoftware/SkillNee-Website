import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { ServiceFeaturedRow } from '@/components/services/service-featured';
import { ServiceIndexItem } from '@/components/services/service-index-item';
import { ButtonLink } from '@/components/ui/button';
import { Container, Eyebrow, Section } from '@/components/ui/section';
import { EmptyState } from '@/components/ui/states';
import {
  getPublicServiceCategories,
  getPublicServices,
  getPublicServicesSettings,
} from '@/lib/services';
import { mediaUrl } from '@/lib/media';
import { SeoJsonLd } from '@/components/seo/json-ld';
import { resolveSeo, seoToMetadata } from '@/lib/seo';

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

const FALLBACK_METADATA: Metadata = {
  title: 'Services',
  description: 'Explore professional services from SkillBee Solution — training, consultancy and placement support for regulated industries.',
  alternates: { canonical: '/services' },
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo('/services');
  return seoToMetadata(seo, FALLBACK_METADATA);
}

function categoryHref(slug: string | undefined, page: number) {
  const params = new URLSearchParams();
  if (slug) params.set('category', slug);
  if (page > 1) params.set('page', String(page));
  const qs = params.toString();
  return `/services${qs ? `?${qs}` : ''}`;
}

export default async function ServicesPage({ searchParams }: { searchParams: SearchParams }) {
  const seo = await resolveSeo('/services');
  const sp = await searchParams;
  const category = first(sp.category) || undefined;
  const page = Number(first(sp.page)) || 1;

  const [categories, result, settings] = await Promise.all([
    getPublicServiceCategories(),
    getPublicServices({ page, limit: 12, category }),
    getPublicServicesSettings(),
  ]);

  const services = result.services;
  const pagination = result.pagination;
  const isFirstPage = page <= 1 && !category;

  const featured = isFirstPage ? services.filter((s) => s.isFeatured) : [];
  const directory = isFirstPage ? services.filter((s) => !s.isFeatured) : services;

  const heroHeading = settings?.heroHeading || 'Services built for regulated industries.';
  const heroDescription =
    settings?.heroDescription ||
    'Validation, compliance, regulatory and technical services for pharmaceutical, biotech and clinical research organizations — delivered by specialists who understand the requirements.';

  return (
    <>
      <SeoJsonLd seo={seo} />

      {/* Editorial hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(255 255 255 / 0.4) 1px, transparent 0)',
              backgroundSize: '32px 32px',
            }}
          />
        </div>
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden />
        <Container className="relative grid items-center gap-12 py-10 sm:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:py-14">
          <Reveal>
            <Eyebrow tone="brand">What we do</Eyebrow>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              {heroHeading}
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">{heroDescription}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="#services-directory" size="lg">
                Explore services
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary" size="lg">
                Talk to an expert
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-white/10 shadow-pop">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={mediaUrl(settings?.heroImage) || 'https://res.cloudinary.com/b70pwukh/image/upload/v1797234627/skillbee/services/hero-visual.jpg'}
                  alt={settings?.heroImageAlt || 'SkillBee professional training and consultancy team'}
                  className="h-64 w-full object-cover sm:h-80 lg:h-96"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-5 -left-5 hidden rounded-xl border border-white/10 bg-navy-2/90 px-5 py-4 backdrop-blur-sm sm:block">
                <p className="text-2xl font-bold text-white">{pagination?.total ?? services.length}</p>
                <p className="text-xs font-medium text-white/60">Specialist services</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Editorial category navigation */}
      {categories.length > 0 ? (
        <div className="sticky top-0 z-20 border-b border-line/70 bg-white/90 backdrop-blur-md">
          <Container>
            <nav aria-label="Service categories" className="flex gap-1 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <Link
                href={categoryHref(undefined, 1)}
                className={`whitespace-nowrap border-b-2 px-4 py-3.5 text-sm font-medium transition-colors ${
                  !category ? 'border-primary text-ink' : 'border-transparent text-ink-muted hover:border-line hover:text-ink'
                }`}
              >
                All services
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={categoryHref(cat.slug, 1)}
                  className={`whitespace-nowrap border-b-2 px-4 py-3.5 text-sm font-medium transition-colors ${
                    category === cat.slug ? 'border-primary text-ink' : 'border-transparent text-ink-muted hover:border-line hover:text-ink'
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </nav>
          </Container>
        </div>
      ) : null}

      {/* Featured services — editorial split rows */}
      {featured.length > 0 ? (
        <Section className="bg-white pb-8">
          <Container>
            <Reveal className="mb-4">
              <Eyebrow>Featured</Eyebrow>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
                Selected expertise
              </h2>
            </Reveal>
            <div>
              {featured.map((service, i) => (
                <ServiceFeaturedRow key={service.id} service={service} index={i} />
              ))}
            </div>
          </Container>
        </Section>
      ) : null}

      {/* Services directory — numbered index */}
      <Section id="services-directory" className={featured.length > 0 ? 'bg-canvas pt-14' : 'bg-white'}>
        <Container>
          {directory.length > 0 ? (
            <>
              {featured.length > 0 ? (
                <Reveal className="mb-8">
                  <Eyebrow>Full directory</Eyebrow>
                  <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
                    {category ? 'Services in this category' : 'All services'}
                  </h2>
                </Reveal>
              ) : null}
              <div className="grid gap-x-14 sm:grid-cols-2">
                {directory.map((service, i) => (
                  <ServiceIndexItem key={service.id} service={service} index={i} />
                ))}
              </div>

              {pagination && pagination.totalPages > 1 ? (
                <div className="mt-12 flex items-center justify-center gap-3">
                  {pagination.hasPreviousPage ? (
                    <ButtonLink href={categoryHref(category, page - 1)} variant="secondary" size="sm">
                      <ChevronLeft className="size-4" aria-hidden />
                      Previous
                    </ButtonLink>
                  ) : (
                    <span className="inline-flex h-8 cursor-not-allowed items-center justify-center rounded-lg border border-field-border bg-surface px-3 text-xs font-semibold text-ink-subtle opacity-60">
                      Previous
                    </span>
                  )}
                  <span className="px-2 text-sm text-ink-muted">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  {pagination.hasNextPage ? (
                    <ButtonLink href={categoryHref(category, page + 1)} variant="secondary" size="sm">
                      Next
                      <ChevronRight className="size-4" aria-hidden />
                    </ButtonLink>
                  ) : (
                    <span className="inline-flex h-8 cursor-not-allowed items-center justify-center rounded-lg border border-field-border bg-surface px-3 text-xs font-semibold text-ink-subtle opacity-60">
                      Next
                    </span>
                  )}
                </div>
              ) : null}
            </>
          ) : (
            <EmptyState
              title={category ? 'No services in this category' : 'No services published yet'}
              description={
                category
                  ? 'Try another category or browse all services.'
                  : 'Check back soon — new services are added regularly.'
              }
            />
          )}
        </Container>
      </Section>
    </>
  );
}
