import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { mediaUrl } from '@/lib/media';
import type { PublicServiceCard } from '@/lib/services';
import { ServiceIcon } from './service-icon';

export function ServiceCard({ service, index = 0 }: { service: PublicServiceCard; index?: number }) {
  const image = mediaUrl(service.heroImage);
  return (
    <Reveal delay={(index % 6) * 0.05} className="h-full">
      <Link
        href={`/services/${service.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line/70 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-pop"
      >
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={service.heroImageAlt || service.title}
            className="aspect-[16/9] w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
            <ServiceIcon name="briefcase" className="size-10 text-primary/50" />
          </div>
        )}
        <div className="flex flex-1 flex-col p-6">
          {service.category ? (
            <span className="text-sm font-medium text-primary">{service.category.name}</span>
          ) : null}
          <h3 className="mt-2 line-clamp-2 text-base font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-primary">
            {service.title}
          </h3>
          {service.shortDescription ? (
            <p className="mt-2 line-clamp-3 text-sm leading-6 text-ink-muted">{service.shortDescription}</p>
          ) : null}
          <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-medium text-primary">
            Explore service
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
