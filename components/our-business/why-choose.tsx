import { Award, Compass, Crosshair, Users, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

const FEATURES: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Compass, title: 'Industry-Relevant Knowledge', description: 'Learning and consultancy aligned with relevant professional requirements.' },
  { icon: Users, title: 'Experienced Expertise', description: 'Guidance supported by industry knowledge and professional experience.' },
  { icon: Crosshair, title: 'Focused Solutions', description: 'Support based on the actual needs of learners, candidates and organizations.' },
  { icon: Award, title: 'Commitment to Quality', description: 'A focus on clear communication, responsible delivery and continuous improvement.' },
];

export function WhyChoose() {
  return (
    <PremiumSection>
      <PremiumHeading align="center" eyebrow="Why SkillBee" title="A Practical Approach to *Professional Growth.*" />
      <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((feature) => (
          <StaggerItem key={feature.title}>
            <SpotlightCard className="h-full p-7 text-center">
              <span className="mx-auto flex w-fit">
                <IconTile>
                  <feature.icon className="size-5" aria-hidden />
                </IconTile>
              </span>
              <h3 className="mt-6 text-base font-bold text-slate-950">{feature.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
