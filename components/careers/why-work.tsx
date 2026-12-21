import { Lightbulb, MessagesSquare, TrendingUp, Users, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

const PRINCIPLES: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: TrendingUp, title: 'Professional Growth', description: 'Opportunities to strengthen your knowledge and professional capabilities.' },
  { icon: Lightbulb, title: 'Knowledge Sharing', description: 'Contribute your experience and help others develop practical skills.' },
  { icon: MessagesSquare, title: 'Collaborative Work', description: 'Work with people who value communication, teamwork and shared objectives.' },
  { icon: Users, title: 'Meaningful Contribution', description: 'Support learners, candidates and organizations through your expertise.' },
];

export function WhyWorkWithUs() {
  return (
    <PremiumSection>
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-32">
          <PremiumHeading
            eyebrow="Why Work With Us"
            title="A Workplace Where *Knowledge Meets Opportunity.*"
            description="SkillBee works across professional training, pharmaceutical and clinical research-related consultancy, and career development. We value people who are committed to learning, sharing expertise and delivering meaningful work."
          />
        </div>

        <Stagger className="grid gap-4 sm:grid-cols-2">
          {PRINCIPLES.map((principle) => (
            <StaggerItem key={principle.title}>
              <SpotlightCard className="h-full p-6">
                <IconTile className="size-11 rounded-xl">
                  <principle.icon className="size-5" aria-hidden />
                </IconTile>
                <h3 className="mt-5 text-base font-bold text-slate-950">{principle.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{principle.description}</p>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </PremiumSection>
  );
}
