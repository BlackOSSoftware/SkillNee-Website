import { MessagesSquare, ShieldCheck, Users } from 'lucide-react';
import { FadeIn, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

const missionAreas = [
  {
    icon: MessagesSquare,
    title: 'Industry Consultancy',
    tone: 'brand' as const,
    description:
      'We bring together experts from various industries to provide consultancy to pharmaceutical and clinical research organizations, completing assignments within stipulated timelines while improving quality and compliance.',
  },
  {
    icon: Users,
    title: 'Practical Learning',
    tone: 'accent' as const,
    description:
      "We utilize our experts' knowledge to train candidates seeking industrial practical knowledge and professional skills to help them pursue careers in their dream companies.",
  },
  {
    icon: ShieldCheck,
    title: 'Professional Excellence',
    tone: 'violet' as const,
    description:
      'A professional, enthusiastic and innovative team dedicated to providing HR consulting services and evolving recruitment solutions that help our customers become more productive and successful.',
  },
];

export function OurMission() {
  return (
    <PremiumSection>
      <PremiumHeading align="center" eyebrow="Our Mission" title="Expertise That *Delivers Results.*" />

      <Stagger className="mt-8 grid gap-5 md:grid-cols-3">
        {missionAreas.map((area) => (
          <StaggerItem key={area.title}>
            <SpotlightCard className="p-6">
              <IconTile tone={area.tone}>
                <area.icon className="size-5" aria-hidden />
              </IconTile>
              <h3 className="mt-5 text-lg font-bold text-slate-950">{area.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{area.description}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>

      <FadeIn delay={0.15} className="mx-auto mt-8 max-w-3xl">
        <div className="relative overflow-hidden rounded-3xl border border-[#8DB9F0]/40 bg-linear-to-r from-white via-[#f3f2fc] to-[#fdeee8] p-6 text-center sm:p-7">
          <p className="text-base leading-7 text-slate-700">
            Together, we communicate on a personal level, listen to individual needs and provide suitable solutions.
          </p>
          <p className="mt-3 inline-flex items-center justify-center gap-2 text-sm font-semibold text-slate-900">
            <ShieldCheck className="size-4 shrink-0 text-[#2f5a94]" aria-hidden />
            Quality Management System in accordance with ISO 9001:2015 guidelines.
          </p>
        </div>
      </FadeIn>
    </PremiumSection>
  );
}
