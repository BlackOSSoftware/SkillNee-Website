import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';
import { Container, Eyebrow, Section } from '@/components/ui/section';
import { mediaUrl } from '@/lib/media';
import { serviceSectionImage } from '@/lib/service-images';
import type { PublicServiceSection } from '@/lib/services';
import { itemDescription, itemTitle, ServiceIcon } from './service-icon';

function SectionShell({
  section,
  children,
  dark = false,
  hideHeading = false,
}: {
  section: PublicServiceSection;
  children: React.ReactNode;
  dark?: boolean;
  hideHeading?: boolean;
}) {
  const bg =
    section.background === 'navy'
      ? 'bg-navy text-white'
      : section.background === 'brand'
        ? 'bg-primary/5'
        : section.background === 'surface'
          ? 'bg-surface'
          : 'bg-white';
  const headingColor = dark || section.background === 'navy' ? 'text-white' : 'text-ink';
  const subColor = dark || section.background === 'navy' ? 'text-white/60' : 'text-ink-muted';

  return (
    <Section className={bg}>
      <Container>
        {!hideHeading && (section.heading || section.subtitle) ? (
          <Reveal className={section.align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
            {section.subtitle ? (
              <Eyebrow tone={dark || section.background === 'navy' ? 'brand' : 'primary'} className={section.align === 'center' ? 'text-center' : undefined}>
                {section.subtitle}
              </Eyebrow>
            ) : null}
            {section.heading ? (
              <h2 className={`mt-3 text-balance text-2xl font-semibold tracking-tight sm:text-3xl ${headingColor}`}>
                {section.heading}
              </h2>
            ) : null}
            {section.description ? (
              <p className={`mt-4 whitespace-pre-line text-base leading-7 ${subColor}`}>{section.description}</p>
            ) : null}
          </Reveal>
        ) : null}
        <div className={!hideHeading && (section.heading || section.subtitle || section.description) ? 'mt-8' : ''}>{children}</div>
      </Container>
    </Section>
  );
}

function TextImage({ section, serviceSlug }: { section: PublicServiceSection; serviceSlug?: string }) {
  const imageFirst = section.imagePosition === 'left';
  const imageSrc = mediaUrl(serviceSectionImage(section.image, serviceSlug ?? ''));
  const image = imageSrc ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageSrc}
      alt={section.imageAlt || section.heading || 'Service section image'}
      className="aspect-[4/3] w-full rounded-3xl border border-line/60 object-cover shadow-card"
      loading="lazy"
    />
  ) : null;
  const text = (
    <div className="flex flex-col justify-center">
      {section.heading ? (
        <h2 className="text-balance text-2xl font-semibold tracking-tight text-ink sm:text-3xl">{section.heading}</h2>
      ) : null}
      {section.subtitle ? <p className="mt-2 text-sm font-medium text-primary">{section.subtitle}</p> : null}
      {section.description ? (
        <p className="mt-4 whitespace-pre-line text-base leading-7 text-ink-muted">{section.description}</p>
      ) : null}
    </div>
  );
  if (!image) return <div>{text}</div>;
  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      {imageFirst ? <>{image}{text}</> : <>{text}{image}</>}
    </div>
  );
}

function ItemCard({ item, dark }: { item: PublicServiceSection['items'][number]; dark: boolean }) {
  const bullets = item.bullets ?? [];
  return (
    <div className={`flex h-full flex-col rounded-2xl border p-6 ${dark ? 'border-white/10 bg-white/5' : 'border-line/70 bg-white shadow-card'}`}>
      {item.icon ? (
        <span className={`flex size-11 items-center justify-center rounded-xl ${dark ? 'bg-white/10 text-brand-soft' : 'bg-primary/10 text-primary'}`}>
          <ServiceIcon name={item.icon} className="size-5" />
        </span>
      ) : null}
      {itemTitle(item) ? <h3 className={`mt-4 text-base font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{itemTitle(item)}</h3> : null}
      {itemDescription(item) ? (
        <p className={`mt-2 text-sm leading-6 ${dark ? 'text-white/65' : 'text-ink-muted'}`}>{itemDescription(item)}</p>
      ) : null}
      {bullets.length ? (
        <ul className="mt-4 space-y-2">
          {bullets.map((b) => (
            <li key={b} className={`flex items-start gap-2 text-sm ${dark ? 'text-white/75' : 'text-ink'}`}>
              <Check className={`mt-0.5 size-4 shrink-0 ${dark ? 'text-brand-soft' : 'text-primary'}`} aria-hidden />
              {b}
            </li>
          ))}
        </ul>
      ) : null}
      {item.link ? (
        <Link href={item.link} className={`mt-auto inline-flex items-center gap-1 pt-4 text-sm font-medium ${dark ? 'text-brand-soft hover:text-white' : 'text-primary hover:text-primary/80'}`}>
          {item.linkText || 'Learn more'}
          <ArrowRight className="size-3.5" aria-hidden />
        </Link>
      ) : null}
    </div>
  );
}

function FeaturesGrid({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${section.items.length > 2 ? 'lg:grid-cols-3' : ''}`}>
      {section.items.map((item, i) => (
        <Reveal key={i} delay={i * 0.06} className="h-full">
          <ItemCard item={item} dark={dark} />
        </Reveal>
      ))}
    </div>
  );
}

function IconGrid({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  const cols = section.layout === 'timeline' ? 'lg:grid-cols-4' : section.items.length <= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4';
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${cols}`}>
      {section.items.map((item, i) => (
        <Reveal key={i} delay={i * 0.05} className="h-full">
          <ItemCard item={item} dark={dark} />
        </Reveal>
      ))}
    </div>
  );
}

function ProcessSteps({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  return (
    <div className="relative">
      <div className="absolute left-[27px] top-4 bottom-4 w-px bg-line/70 lg:hidden" aria-hidden />
      <ol className="space-y-8">
        {section.items.map((item, i) => (
          <Reveal key={i} delay={i * 0.1}>
            <li className="relative flex gap-5">
              <span className={`relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl border text-lg font-bold ${dark ? 'border-white/15 bg-white/10 text-brand-soft' : 'border-line bg-white text-primary shadow-card'}`}>
                {item.step || i + 1}
              </span>
              <div className="pt-1">
                <h3 className={`text-lg font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{itemTitle(item)}</h3>
                {itemDescription(item) ? (
                  <p className={`mt-1.5 max-w-2xl text-sm leading-6 ${dark ? 'text-white/65' : 'text-ink-muted'}`}>{itemDescription(item)}</p>
                ) : null}
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

function ServicesGrid({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {section.items.map((item, i) => (
        <Reveal key={i} delay={i * 0.06} className="h-full">
          <ItemCard item={item} dark={dark} />
        </Reveal>
      ))}
    </div>
  );
}

function Columns({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  const cols = section.items.length <= 2 ? 'lg:grid-cols-2' : section.items.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4';
  return (
    <div className={`grid gap-6 ${cols}`}>
      {section.items.map((item, i) => (
        <Reveal key={i} delay={i * 0.07} className="h-full">
          <div className={`flex h-full flex-col rounded-2xl border p-6 ${dark ? 'border-white/10 bg-white/5' : 'border-line/70 bg-white shadow-card'}`}>
            {item.icon ? (
              <span className={`flex size-10 items-center justify-center rounded-xl ${dark ? 'bg-white/10 text-brand-soft' : 'bg-primary/10 text-primary'}`}>
                <ServiceIcon name={item.icon} className="size-5" />
              </span>
            ) : null}
            <h3 className={`mt-4 text-base font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{itemTitle(item)}</h3>
            {itemDescription(item) ? (
              <p className={`mt-2 text-sm leading-6 ${dark ? 'text-white/65' : 'text-ink-muted'}`}>{itemDescription(item)}</p>
            ) : null}
            {(item.bullets ?? []).length ? (
              <ul className="mt-4 space-y-2">
                {(item.bullets ?? []).map((b) => (
                  <li key={b} className={`flex items-start gap-2 text-sm ${dark ? 'text-white/75' : 'text-ink'}`}>
                    <Check className={`mt-0.5 size-4 shrink-0 ${dark ? 'text-brand-soft' : 'text-primary'}`} aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function Checklist({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  return (
    <div className={`rounded-3xl border p-6 sm:p-8 ${dark ? 'border-white/10 bg-white/5' : 'border-line/70 bg-surface shadow-card'}`}>
      <ul className="grid gap-3 sm:grid-cols-2">
        {section.items.map((item, i) => (
          <li key={i} className={`flex items-center gap-3 text-sm font-medium ${dark ? 'text-white/85' : 'text-ink'}`}>
            <span className={`flex size-6 shrink-0 items-center justify-center rounded-full ${dark ? 'bg-brand-soft/20 text-brand-soft' : 'bg-primary/10 text-primary'}`}>
              <Check className="size-3.5" aria-hidden />
            </span>
            {itemTitle(item)}
          </li>
        ))}
      </ul>
    </div>
  );
}

function CtaBlock({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  const cta = section.cta;
  if (!cta?.text && !cta?.url) return null;
  return (
    <div className={`rounded-3xl border p-6 text-center sm:p-8 ${dark ? 'border-white/10 bg-white/5' : 'border-line/70 bg-gradient-to-br from-primary/5 to-accent/5'}`}>
      {section.heading ? <h3 className={`text-2xl font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{section.heading}</h3> : null}
      {section.description ? <p className={`mx-auto mt-3 max-w-xl text-sm leading-6 ${dark ? 'text-white/65' : 'text-ink-muted'}`}>{section.description}</p> : null}
      {cta?.text && cta?.url ? (
        <div className="mt-6">
          <ButtonLink href={cta.url} size="lg">
            {cta.text}
            <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      ) : null}
    </div>
  );
}

function StatsBlock({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {section.stats.map((stat, i) => (
        <Reveal key={i} delay={i * 0.06} className="h-full">
          <div className={`h-full rounded-2xl border p-6 text-center ${dark ? 'border-white/10 bg-white/5' : 'border-line/70 bg-white shadow-card'}`}>
            <p className="text-3xl font-bold tracking-tight text-primary">{stat.value}</p>
            <p className={`mt-2 text-sm font-semibold ${dark ? 'text-white' : 'text-ink'}`}>{stat.label}</p>
            {stat.description ? <p className={`mt-1 text-xs ${dark ? 'text-white/55' : 'text-ink-muted'}`}>{stat.description}</p> : null}
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function FaqBlock({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {section.faqs.map((faq, i) => (
        <details key={i} className={`group rounded-2xl border ${dark ? 'border-white/10 bg-white/5' : 'border-line/70 bg-white shadow-card'}`}>
          <summary className={`flex cursor-pointer items-center justify-between gap-4 px-6 py-4 text-sm font-semibold ${dark ? 'text-white' : 'text-ink'}`}>
            {faq.question}
            <span className={`text-lg transition-transform group-open:rotate-45 ${dark ? 'text-brand-soft' : 'text-primary'}`}>+</span>
          </summary>
          <div className={`px-6 pb-5 text-sm leading-6 ${dark ? 'text-white/65' : 'text-ink-muted'}`}>{faq.answer}</div>
        </details>
      ))}
    </div>
  );
}

function RichTextBlock({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  return (
    <div className={`prose-service mx-auto max-w-3xl ${dark ? 'text-white/75' : 'text-ink-muted'}`}>
      {/* Sanitized server-side by the backend before storage */}
      <div dangerouslySetInnerHTML={{ __html: section.richText }} />
    </div>
  );
}

function CustomBlock({ section, dark }: { section: PublicServiceSection; dark: boolean }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {section.items.map((item, i) => (
        <Reveal key={i} delay={i * 0.05} className="h-full">
          <ItemCard item={item} dark={dark} />
        </Reveal>
      ))}
    </div>
  );
}

export function ServiceSectionRenderer({ section, serviceSlug }: { section: PublicServiceSection; serviceSlug?: string }) {
  if (section.visible === false) return null;
  const dark = section.background === 'navy';

  let body: React.ReactNode = null;
  switch (section.type) {
    case 'text-image':
      body = <TextImage section={section} serviceSlug={serviceSlug} />;
      break;
    case 'features':
      body = <FeaturesGrid section={section} dark={dark} />;
      break;
    case 'icon-grid':
      body = <IconGrid section={section} dark={dark} />;
      break;
    case 'process':
      body = <ProcessSteps section={section} dark={dark} />;
      break;
    case 'services-grid':
      body = <ServicesGrid section={section} dark={dark} />;
      break;
    case 'columns':
      body = <Columns section={section} dark={dark} />;
      break;
    case 'checklist':
      body = <Checklist section={section} dark={dark} />;
      break;
    case 'cta':
      body = <CtaBlock section={section} dark={dark} />;
      break;
    case 'stats':
      body = <StatsBlock section={section} dark={dark} />;
      break;
    case 'faq':
      body = <FaqBlock section={section} dark={dark} />;
      break;
    case 'rich-text':
      body = <RichTextBlock section={section} dark={dark} />;
      break;
    case 'testimonial':
      body = (
        <p className={`text-center text-sm ${dark ? 'text-white/60' : 'text-ink-muted'}`}>
          Testimonials are managed centrally and will appear here once configured.
        </p>
      );
      break;
    case 'custom':
    default:
      body = <CustomBlock section={section} dark={dark} />;
      break;
  }

  // Sections that render their own heading inside body blocks still go through shell for bg/spacing.
  const selfHeading = section.type === 'text-image' || section.type === 'cta';
  return <SectionShell section={section} dark={dark} hideHeading={selfHeading}>{body}</SectionShell>;
}
