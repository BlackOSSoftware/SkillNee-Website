import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import type { PublicServiceCard } from '@/lib/services';

/** Minimal numbered index row for the services directory. */
export function ServiceIndexItem({ service, index = 0 }: { service: PublicServiceCard; index?: number }) {
  return (
    <Reveal delay={(index % 4) * 0.05}>
      <Link
        href={`/services/${service.slug}`}
        className="group flex items-start gap-5 border-t border-line py-7 transition-colors hover:bg-surface-2/50"
      >
        <span className="pt-1 text-sm font-medium tabular-nums text-ink-subtle">
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="min-w-0 flex-1">
          {service.category ? (
            <p className="text-sm font-medium text-primary">{service.category.name}</p>
          ) : null}
          <h3 className="mt-1.5 text-xl font-semibold leading-snug tracking-tight text-ink transition-colors group-hover:text-primary sm:text-2xl">
            {service.title}
          </h3>
          {service.shortDescription ? (
            <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink-muted">{service.shortDescription}</p>
          ) : null}
        </div>
        <ArrowUpRight
          className="mt-1.5 size-5 shrink-0 text-ink-subtle transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
          aria-hidden
        />
      </Link>
    </Reveal>
  );
}
