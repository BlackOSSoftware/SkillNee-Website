import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Smile } from 'lucide-react';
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
      <section className="relative overflow-hidden border-b border-line/60 bg-white text-ink">
        <Container className="relative pt-10 pb-8 sm:pt-12 sm:pb-10 lg:pt-14 lg:pb-10">
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
            <Reveal>
              <h1 className="max-w-xl text-4xl font-extrabold uppercase leading-[1.06] tracking-[-0.025em] text-ink sm:text-5xl lg:text-[3.5rem]">
                {heroHeading}
              </h1>
              <p className="mt-4 max-w-lg text-sm leading-6 text-ink-muted sm:text-base sm:leading-7">
                {heroDescription}
              </p>
            </Reveal>

            <Reveal delay={0.12} className="relative flex flex-col items-start lg:items-end">
              {/* Speech-bubble CTA card */}
              <div className="relative z-10 w-full max-w-[300px] rounded-2xl border-[1.5px] border-ink/80 bg-white px-6 py-5 shadow-sm lg:mr-20">
                <p className="text-sm font-bold leading-snug text-ink sm:text-[15px]">
                  Validation &amp; compliance for regulated teams?
                </p>
                <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Link
                    href="#services-directory"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-primary-strong"
                  >
                    <span className="inline-flex size-6 items-center justify-center rounded-full border border-ink/70 bg-[#E9E8F8] text-ink transition-colors group-hover:border-primary group-hover:bg-primary/25">
                      <ChevronRight className="size-3.5" aria-hidden />
                    </span>
                    See our services
                  </Link>
                  <Link
                    href="/contact"
                    className="text-xs font-semibold text-ink-subtle underline underline-offset-4 transition-colors hover:text-primary-strong"
                  >
                    Talk to an expert
                  </Link>
                </div>
                {/* Speech-bubble pointer */}
                <svg
                  className="pointer-events-none absolute -bottom-[15px] right-10 h-4 w-6 text-white"
                  viewBox="0 0 24 16"
                  fill="none"
                  aria-hidden
                >
                  <path d="M2 0L16 14L20 0" fill="white" />
                  <path d="M2 0L16 14L20 0" stroke="currentColor" className="text-ink/80" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
              </div>

              {/* Minimal editorial line-art illustration */}
              <div className="mt-2 w-full max-w-[340px] self-end">
                <svg
                  viewBox="0 0 360 220"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full"
                  aria-hidden
                >
                  {/* Round table */}
                  <ellipse cx="268" cy="148" rx="48" ry="12" fill="#E9E8F8" stroke="#1c2340" strokeWidth="1.6" />
                  <path d="M268 160V200" stroke="#1c2340" strokeWidth="1.6" />
                  <ellipse cx="268" cy="202" rx="22" ry="6" fill="#E9E8F8" stroke="#1c2340" strokeWidth="1.6" />

                  {/* Laptop on table */}
                  <path d="M235 120L244 144H286L294 120H235Z" fill="#ffffff" stroke="#1c2340" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M230 144H296" stroke="#1c2340" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M248 128H278M250 134H270" stroke="#8DB9F0" strokeWidth="2" strokeLinecap="round" />

                  {/* Right specialist standing */}
                  <circle cx="294" cy="48" r="14" fill="#ffffff" stroke="#1c2340" strokeWidth="1.6" />
                  <path d="M283 41C286 33 302 33 306 42" stroke="#1c2340" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="290" cy="47" r="1.4" fill="#1c2340" />
                  <circle cx="298" cy="47" r="1.4" fill="#1c2340" />
                  <path d="M291 53C293 55 296 55 298 53" stroke="#1c2340" strokeWidth="1.4" strokeLinecap="round" />
                  <path d="M266 74C272 64 282 62 294 62C308 62 318 68 324 84L332 104L312 108L306 94V120H276V92L262 96L266 74Z" fill="#E9E8F8" stroke="#1c2340" strokeWidth="1.6" strokeLinejoin="round" />

                  {/* Validation checklist sheet */}
                  <path d="M214 54C224 50 236 52 246 50L238 100C228 102 216 100 206 104L214 54Z" fill="#ffffff" stroke="#1c2340" strokeWidth="1.6" strokeLinejoin="round" />
                  <circle cx="225" cy="82" r="9" fill="#8DB9F0" fillOpacity="0.35" stroke="#1c2340" strokeWidth="1.5" />
                  <path d="M221 82L224 85L230 78" stroke="#1c2340" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M218 63H236M216 69H232" stroke="#1c2340" strokeWidth="1.4" strokeLinecap="round" />

                  {/* Left specialist seated */}
                  <path d="M96 108H126L138 186H104L96 108Z" fill="#ffffff" stroke="#1c2340" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M112 186L106 208M132 186L142 208" stroke="#1c2340" strokeWidth="1.6" strokeLinecap="round" />
                  <circle cx="152" cy="80" r="14" fill="#ffffff" stroke="#1c2340" strokeWidth="1.6" />
                  <path d="M138 78C136 66 150 60 162 66C168 70 168 80 162 84" fill="#E9E8F8" stroke="#1c2340" strokeWidth="1.6" />
                  <path d="M126 102C132 94 144 92 156 94C166 96 176 102 186 112L198 104L204 114L184 128L164 118V140H122L116 124C116 114 120 106 126 102Z" fill="#E9E8F8" stroke="#1c2340" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M122 140H174C186 140 194 148 194 160L188 194L174 192L176 164H132L122 140Z" fill="#ffffff" stroke="#1c2340" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="M188 194L204 202L200 210L174 204L174 192" fill="#E9E8F8" stroke="#1c2340" strokeWidth="1.6" strokeLinejoin="round" />
                </svg>
              </div>
            </Reveal>
          </div>

          {/* Bottom horizontal editorial trust bar */}
          <div className="mt-6 flex items-center gap-4">
            <div className="h-px w-6 shrink-0 bg-ink/25" aria-hidden />
            <div className="flex items-center gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border-[1.5px] border-ink/80 text-ink">
                <Smile className="size-5" aria-hidden />
              </span>
              <p className="text-xs font-medium leading-snug text-ink-muted sm:text-sm">
                We&rsquo;ve guided pharma &amp; clinical teams — with{' '}
                <span className="font-bold text-ink">{pagination?.total ?? services.length}+ specialist services</span>.
              </p>
            </div>
            <div className="h-px flex-1 bg-ink/25" aria-hidden />
          </div>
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
