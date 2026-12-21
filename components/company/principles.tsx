import { BadgeCheck, Eye, FlaskConical, HeartHandshake, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

const PRINCIPLES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: BadgeCheck,
    title: 'Quality First',
    description: 'Every program, session and engagement is reviewed against industry standards before it reaches learners or clients.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description: 'Clear communication on outcomes, expectations and progress — no inflated claims, no hidden fine print.',
  },
  {
    icon: FlaskConical,
    title: 'Practical Learning',
    description: 'We teach what industries actually do — compliance workflows, validation practices and real workplace scenarios.',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Relationships',
    description: 'We stay engaged after certification — supporting placements, career moves and ongoing professional growth.',
  },
];

export function CompanyPrinciples() {
  return (
    <PremiumSection>
      <PremiumHeading eyebrow="How We Work" title="Principles That *Shape Every Decision.*" />
      <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {PRINCIPLES.map((item, i) => (
          <StaggerItem key={item.title}>
            <SpotlightCard className="h-full p-6">
              <div className="flex items-center justify-between">
                <IconTile tone="glass" className="size-11 rounded-xl text-[#3b6db3] ring-[#8DB9F0]/30 bg-[#E9E8F8]">
                  <item.icon className="size-5" aria-hidden />
                </IconTile>
                <span className="text-xs font-black tracking-[0.2em] text-slate-300">0{i + 1}</span>
              </div>
              <h3 className="mt-6 text-base font-bold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
