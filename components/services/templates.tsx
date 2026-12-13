import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';
import { Container, Eyebrow, Section } from '@/components/ui/section';
import { mediaUrl } from '@/lib/media';
import { serviceHeroImage } from '@/lib/service-images';
import type { PublicServiceCard, PublicServiceDetail } from '@/lib/services';
import { ServiceSectionRenderer } from './section-renderer';
import { ServiceIcon } from './service-icon';

function HeroImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  const url = mediaUrl(src);
  if (!url) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={url} alt={alt} className={className} loading="eager" />
  );
}

/** Resolve the effective hero image: CMS value first, local fallback second. */
function heroImg(service: PublicServiceDetail): string {
  return mediaUrl(serviceHeroImage(service.heroImage, service.slug));
}

function CtaButtons({
  primary,
  secondary,
  onDark = true,
}: {
  primary?: { text: string; url: string };
  secondary?: { text: string; url: string };
  onDark?: boolean;
}) {
  if (!primary?.text && !secondary?.text) return null;
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      {primary?.text && primary?.url ? (
        <ButtonLink href={primary.url} size="lg">
          {primary.text}
          <ArrowRight className="size-4" aria-hidden />
        </ButtonLink>
      ) : null}
      {secondary?.text && secondary?.url ? (
        <ButtonLink href={secondary.url} variant={onDark ? 'outline-light' : 'secondary'} size="lg">
          <Phone className="size-4" aria-hidden />
          {secondary.text}
        </ButtonLink>
      ) : null}
    </div>
  );
}

function CorporateHero({ service }: { service: PublicServiceDetail }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />
      <Container className="relative grid items-center gap-12 py-10 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
        <Reveal>
          {service.heroSubtitle ? <Eyebrow tone="brand">{service.heroSubtitle}</Eyebrow> : null}
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl">{service.title}</h1>
          {service.heroDescription ? (
            <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              {service.heroDescription}
            </p>
          ) : service.shortDescription ? (
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg">{service.shortDescription}</p>
          ) : null}
          <CtaButtons primary={service.primaryCTA} secondary={service.secondaryCTA} />
        </Reveal>
        <Reveal delay={0.15}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-pop">
              <HeroImage
                src={heroImg(service)}
                alt={service.heroImageAlt || service.title}
                className="h-64 w-full object-cover sm:h-80 lg:h-96"
              />
            </div>
            {service.category ? (
              <div className="absolute -bottom-5 -left-4 rounded-2xl border border-white/10 bg-navy-2/90 px-5 py-4 shadow-pop backdrop-blur sm:-left-8">
                <p className="text-sm font-bold text-brand-soft">{service.category.name}</p>
                <p className="text-xs text-white/60">SkillBee Service</p>
              </div>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function HealthcareHero({ service }: { service: PublicServiceDetail }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-surface">
      <div className="pointer-events-none absolute inset-0 opacity-[0.5]" aria-hidden>
        <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(141 185 240 / 0.14) 1px, transparent 0)', backgroundSize: '28px 28px' }} />
      </div>
      <div className="pointer-events-none absolute -top-24 right-10 h-72 w-72 rounded-full bg-[#8db9f0]/10 blur-3xl" aria-hidden />
      <Container className="relative grid items-center gap-12 py-10 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
        <Reveal>
          {service.heroSubtitle ? <Eyebrow tone="primary">{service.heroSubtitle}</Eyebrow> : null}
          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-balance text-ink sm:text-5xl">{service.title}</h1>
          {service.heroDescription ? (
            <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-7 text-ink-muted sm:text-lg">
              {service.heroDescription}
            </p>
          ) : service.shortDescription ? (
            <p className="mt-6 max-w-xl text-base leading-7 text-ink-muted sm:text-lg">{service.shortDescription}</p>
          ) : null}
          <div className="mt-8">
            <CtaButtons primary={service.primaryCTA} secondary={service.secondaryCTA} onDark={false} />
          </div>
        </Reveal>
        {heroImg(service) ? (
          <Reveal delay={0.15}>
            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-line/70 shadow-card">
                <HeroImage src={heroImg(service)} alt={service.heroImageAlt || service.title} className="h-64 w-full object-cover sm:h-80 lg:h-96" />
              </div>
              {service.category ? (
                <div className="absolute -bottom-4 left-6 rounded-lg border border-line/70 bg-white px-4 py-2.5 shadow-card">
                  <p className="text-sm font-semibold text-info">{service.category.name}</p>
                </div>
              ) : null}
            </div>
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}

function ConsultingHero({ service }: { service: PublicServiceDetail }) {
  return (
    <section className="border-b border-line bg-white">
      <Container className="py-10 sm:py-12 lg:py-14">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            {service.heroSubtitle ? <Eyebrow>{service.heroSubtitle}</Eyebrow> : null}
            <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl">
              {service.title}
            </h1>
            {service.heroDescription ? (
              <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-7 text-ink-muted sm:text-lg">
                {service.heroDescription}
              </p>
            ) : service.shortDescription ? (
              <p className="mt-6 max-w-xl text-base leading-7 text-ink-muted">{service.shortDescription}</p>
            ) : null}
            <CtaButtons primary={service.primaryCTA} secondary={service.secondaryCTA} onDark={false} />
          </Reveal>
          <Reveal delay={0.15}>
            <div className="border-l-2 border-primary/60 pl-6">
              {service.category ? (
                <p className="text-sm font-medium text-ink-subtle">{service.category.name}</p>
              ) : null}
              {heroImg(service) ? (
                <div className="mt-4 overflow-hidden rounded-2xl border border-line/70 shadow-card">
                  <HeroImage src={heroImg(service)} alt={service.heroImageAlt || service.title} className="h-48 w-full object-cover" />
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function MinimalHero({ service }: { service: PublicServiceDetail }) {
  return (
    <section className="bg-white">
      <Container className="py-10 sm:py-12 lg:py-14">
        <Reveal className="mx-auto max-w-3xl text-center">
          {service.heroSubtitle ? <Eyebrow className="text-center">{service.heroSubtitle}</Eyebrow> : null}
          <h1 className="mt-6 text-4xl font-bold leading-[1.05] tracking-tight text-balance text-ink sm:text-6xl">{service.title}</h1>
          {service.heroDescription ? (
            <p className="mx-auto mt-8 max-w-2xl whitespace-pre-line text-base leading-8 text-ink-muted sm:text-lg">
              {service.heroDescription}
            </p>
          ) : service.shortDescription ? (
            <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-ink-muted sm:text-lg">{service.shortDescription}</p>
          ) : null}
          <CtaButtons primary={service.primaryCTA} secondary={service.secondaryCTA} onDark={false} />
        </Reveal>
        {heroImg(service) ? (
          <Reveal delay={0.15} className="mx-auto mt-16 max-w-4xl">
            <HeroImage
              src={heroImg(service)}
              alt={service.heroImageAlt || service.title}
              className="h-72 w-full rounded-3xl object-cover sm:h-96"
            />
          </Reveal>
        ) : null}
      </Container>
    </section>
  );
}

function ProcessHero({ service }: { service: PublicServiceDetail }) {
  const steps = service.sections.find((s) => s.type === 'process')?.items ?? [];
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden />
      <Container className="relative grid items-center gap-12 py-10 sm:py-12 lg:grid-cols-[1fr_0.9fr] lg:py-14">
        <Reveal>
          {service.heroSubtitle ? <Eyebrow tone="brand">{service.heroSubtitle}</Eyebrow> : null}
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl">{service.title}</h1>
          {service.heroDescription ? (
            <p className="mt-6 max-w-xl whitespace-pre-line text-base leading-7 text-white/70 sm:text-lg">
              {service.heroDescription}
            </p>
          ) : service.shortDescription ? (
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70">{service.shortDescription}</p>
          ) : null}
          <CtaButtons primary={service.primaryCTA} secondary={service.secondaryCTA} />
        </Reveal>
        <Reveal delay={0.15}>
          {steps.length ? (
            <ol className="space-y-3">
              {steps.slice(0, 4).map((step, i) => (
                <li key={i} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft/15 text-sm font-bold text-brand-soft">
                    {step.step || i + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-white">{step.title || step.heading}</p>
                    {step.description ? <p className="truncate text-xs text-white/55">{step.description}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          ) : heroImg(service) ? (
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-pop">
              <HeroImage src={heroImg(service)} alt={service.heroImageAlt || service.title} className="h-72 w-full object-cover" />
            </div>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}

function CustomHero({ service }: { service: PublicServiceDetail }) {
  const layout = service.designSettings?.heroLayout ?? 'split';
  if (layout === 'centered') return <MinimalHero service={service} />;
  if (layout === 'minimal') return <MinimalHero service={service} />;
  return <CorporateHero service={service} />;
}

function RelatedServices({ related }: { related: PublicServiceCard[] }) {
  if (!related.length) return null;
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">Related Services</h2>
          <p className="mt-2 text-sm text-ink-muted">Explore more from SkillBee Solution.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((r, i) => (
            <Reveal key={r.id} delay={i * 0.06}>
              <Link
                href={`/services/${r.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-white shadow-card transition-shadow hover:shadow-pop"
              >
                {mediaUrl(serviceHeroImage(r.heroImage, r.slug)) ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={mediaUrl(serviceHeroImage(r.heroImage, r.slug))} alt={r.heroImageAlt || r.title} className="aspect-video w-full object-cover" loading="lazy" />
                ) : (
                  <div className="flex aspect-video items-center justify-center bg-surface-2">
                    <ServiceIcon name="briefcase" className="size-8 text-ink-subtle" />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="line-clamp-2 text-base font-semibold leading-snug text-ink transition-colors group-hover:text-primary">{r.title}</h3>
                  {r.shortDescription ? <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-muted">{r.shortDescription}</p> : null}
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium text-primary">
                    View service
                    <ArrowRight className="size-3.5" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function FinalCta({ service }: { service: PublicServiceDetail }) {
  const primary = service.primaryCTA;
  const secondary = service.secondaryCTA;
  if (!primary?.text && !secondary?.text) return null;
  return (
    <Section className="bg-navy text-white">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Ready to Get Started?</h2>
          <p className="mt-4 text-base leading-7 text-white/60">
            Talk to our team about how {service.title} can support your organization.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {primary?.text && primary?.url ? (
              <ButtonLink href={primary.url} size="lg">
                {primary.text}
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            ) : null}
            {secondary?.text && secondary?.url ? (
              <ButtonLink href={secondary.url} variant="outline-light" size="lg">
                {secondary.text}
              </ButtonLink>
            ) : null}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export function ServiceTemplateRenderer({
  service,
  related,
}: {
  service: PublicServiceDetail;
  related: PublicServiceCard[];
}) {
  const sections = [...(service.sections ?? [])].sort((a, b) => a.order - b.order);

  const hero = (() => {
    switch (service.template) {
      case 'healthcare':
        return <HealthcareHero service={service} />;
      case 'consulting':
        return <ConsultingHero service={service} />;
      case 'minimal':
        return <MinimalHero service={service} />;
      case 'process':
        return <ProcessHero service={service} />;
      case 'custom':
        return <CustomHero service={service} />;
      case 'corporate':
      default:
        return <CorporateHero service={service} />;
    }
  })();

  return (
    <>
      {hero}
      {sections.map((section) => (
        <ServiceSectionRenderer key={section._id ?? `${section.type}-${section.order}`} section={section} serviceSlug={service.slug} />
      ))}
      <RelatedServices related={related} />
      <FinalCta service={service} />
    </>
  );
}
