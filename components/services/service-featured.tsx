import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { mediaUrl } from '@/lib/media';
import { serviceHeroImage } from '@/lib/service-images';
import type { PublicServiceCard } from '@/lib/services';
import { ServiceIcon } from './service-icon';

/** Large editorial split row for featured services — alternating image/content. */
export function ServiceFeaturedRow({ service, index = 0 }: { service: PublicServiceCard; index?: number }) {
  const image = mediaUrl(serviceHeroImage(service.heroImage, service.slug));
  const flip = index % 2 === 1;

  return (
    <Reveal>
      <Link
        href={`/services/${service.slug}`}
        className="group grid items-center gap-8 border-t border-line py-10 transition-colors first:border-t-0 hover:bg-surface-2/40 lg:grid-cols-2 lg:gap-12 lg:py-12"
      >
        <div className={`relative ${flip ? 'lg:order-2' : ''}`}>
          {image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={service.heroImageAlt || service.title}
              className="aspect-[4/3] w-full rounded-2xl border border-line/60 object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              loading="lazy"
            />
          ) : (
            <div className="flex aspect-[4/3] w-full items-center justify-center rounded-2xl border border-line/60 bg-gradient-to-br from-primary/[0.07] to-accent/[0.07]">
              <ServiceIcon name="briefcase" className="size-14 text-primary/40" />
            </div>
          )}
        </div>
        <div className={flip ? 'lg:order-1' : ''}>
          <div className="flex items-center gap-3">
            {service.category ? (
              <span className="text-sm font-medium text-primary">{service.category.name}</span>
            ) : null}
            <span className="text-sm font-medium tabular-nums text-ink-subtle">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
          <h3 className="mt-4 text-3xl font-semibold leading-[1.15] tracking-tight text-balance text-ink transition-colors group-hover:text-primary sm:text-4xl">
            {service.title}
          </h3>
          {service.shortDescription ? (
            <p className="mt-5 max-w-xl text-base leading-7 text-ink-muted">{service.shortDescription}</p>
          ) : null}
          <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Explore service
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
