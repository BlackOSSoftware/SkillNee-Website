import { ArrowRight, Briefcase, GraduationCap, LineChart } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumLink, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';
import { FadeIn } from '@/components/about-kit/motion';

const SERVICES = [
  {
    icon: GraduationCap,
    title: 'Professional Training',
    description: 'Industry-oriented learning programs designed to build practical, job-relevant knowledge.',
    items: ['Pharmaceuticals', 'Medical Devices', 'Clinical Research', 'Information Technology'],
  },
  {
    icon: LineChart,
    title: 'Industry Consultancy',
    description: 'Professional consultancy and support in relevant areas of pharmaceutical, clinical research and medical device operations.',
    items: ['Pharmaceutical operations', 'Clinical research', 'Medical device operations'],
  },
  {
    icon: Briefcase,
    title: 'Career & Placement Support',
    description: 'Career-oriented guidance, candidate preparation and recruitment-related support to connect suitable talent with opportunities.',
    items: ['Career guidance', 'Candidate preparation', 'Recruitment support'],
  },
];

export function Services() {
  return (
    <PremiumSection tone="surface">
      <PremiumHeading
        align="center"
        eyebrow="Our Services"
        title="Professional Solutions for *Learning and Industry.*"
        description="From classroom to consultancy — one partner for skills, guidance and opportunity."
      />
      <Stagger className="mt-8 grid gap-6 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <StaggerItem key={service.title}>
            <SpotlightCard className="flex h-full flex-col p-7">
              <IconTile>
                <service.icon className="size-5" aria-hidden />
              </IconTile>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-slate-950">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
              <ul className="mt-5 flex-1 space-y-2.5 border-t border-slate-100 pt-5">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-700">
                    <span className="size-1.5 rounded-full bg-linear-to-r from-[#8DB9F0] to-[#F5B69E]" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
      <FadeIn delay={0.2} className="mt-8 flex justify-center">
        <PremiumLink href="/services">
          Explore Our Services
          <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
        </PremiumLink>
      </FadeIn>
    </PremiumSection>
  );
}
