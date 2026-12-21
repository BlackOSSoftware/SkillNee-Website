import { ArrowRight, Briefcase, CheckCircle2, GraduationCap, MonitorPlay, Target, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumLink, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';
import { ABOUT_SERVICES, type AboutServiceIconName } from '@/lib/about';

const ICONS: Record<AboutServiceIconName, LucideIcon> = {
  briefcase: Briefcase,
  graduation: GraduationCap,
  target: Target,
  monitor: MonitorPlay,
};

const TONES = ['brand', 'accent', 'violet', 'emerald'] as const;

export function ServicesOverview() {
  return (
    <PremiumSection>
      <PremiumHeading
        align="center"
        eyebrow="What We Do"
        title="Training & Consultancy *Built for Industry.*"
        description="We provide specialized training and consultancy solutions across pharmaceutical, clinical research, medical device and information technology sectors."
      />

      <Stagger className="mt-8 grid gap-5 lg:grid-cols-2">
        {ABOUT_SERVICES.map((service, i) => {
          const Icon = ICONS[service.icon];
          return (
            <StaggerItem key={service.title}>
              <SpotlightCard className="flex h-full flex-col p-6" glow={i % 2 ? 'rgb(245 182 158 / 0.3)' : undefined}>
                <div className="flex items-center gap-4">
                  <IconTile tone={TONES[i % TONES.length]}>
                    <Icon className="size-5" aria-hidden />
                  </IconTile>
                  <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-700">{service.description}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">{service.highlightLabel}</p>
                <ul className="mt-2.5 grid flex-1 gap-2 sm:grid-cols-2">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-800">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#2f5a94]" aria-hidden />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <PremiumLink href={service.title === 'Industry Consultancy' ? '/services' : '/courses'} variant="outline" className="h-10 px-5 text-sm">
                    Learn more
                    <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
                  </PremiumLink>
                </div>
              </SpotlightCard>
            </StaggerItem>
          );
        })}
      </Stagger>
    </PremiumSection>
  );
}
