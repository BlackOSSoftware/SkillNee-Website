import { Briefcase, Check, GraduationCap, LineChart, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
  tone: 'brand' | 'accent' | 'violet';
  glow: string;
}

const PILLARS: Pillar[] = [
  {
    icon: GraduationCap,
    title: 'Professional Training',
    description:
      'Structured certification and skill programs designed around real industry requirements — from CSV and GxP awareness to hands-on practical learning.',
    points: ['Industry-aligned curricula', 'Practical, job-ready focus', 'Recognized certifications'],
    tone: 'brand',
    glow: 'rgb(14 165 233 / 0.18)',
  },
  {
    icon: LineChart,
    title: 'Industry Consultancy',
    description:
      'Specialized knowledge and guidance for organizations that need expertise in validation, compliance and regulated-industry operations.',
    points: ['Domain specialists', 'Compliance-aware guidance', 'Tailored engagements'],
    tone: 'accent',
    glow: 'rgb(245 158 11 / 0.18)',
  },
  {
    icon: Briefcase,
    title: 'Career Support',
    description:
      'End-to-end support for learners and candidates — from skill building and resume readiness to interview preparation and placement assistance.',
    points: ['Placement assistance', 'Interview readiness', 'Long-term career guidance'],
    tone: 'violet',
    glow: 'rgb(139 92 246 / 0.18)',
  },
];

export function CompanyPillars() {
  return (
    <PremiumSection tone="surface">
      <PremiumHeading
        align="center"
        eyebrow="What We Do"
        title="Three Connected Pillars, *One Standard of Quality.*"
        description="Each area of SkillBee Solution is built to support the others — so learners gain skills, businesses gain expertise and careers move forward."
      />
      <Stagger className="mt-8 grid gap-6 md:grid-cols-3">
        {PILLARS.map((pillar) => (
          <StaggerItem key={pillar.title}>
            <SpotlightCard className="flex h-full flex-col p-7" glow={pillar.glow}>
              <IconTile tone={pillar.tone}>
                <pillar.icon className="size-5" aria-hidden />
              </IconTile>
              <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-950">{pillar.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{pillar.description}</p>
              <ul className="mt-6 space-y-2.5 border-t border-slate-100 pt-6">
                {pillar.points.map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-slate-800">
                    <span className="flex size-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-inset ring-emerald-100">
                      <Check className="size-3" aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
