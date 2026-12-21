import { ClipboardCheck, Compass, LineChart, Rocket, type LucideIcon } from 'lucide-react';
import { FadeIn, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';

const STEPS: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Compass, title: 'Understand Requirements', description: 'Identify the learning, consultancy or career-related requirements.' },
  { icon: ClipboardCheck, title: 'Plan the Right Approach', description: 'Define a suitable training or professional support approach.' },
  { icon: Rocket, title: 'Deliver With Expertise', description: 'Apply relevant knowledge and structured execution.' },
  { icon: LineChart, title: 'Continuous Improvement', description: 'Encourage feedback, learning and quality-focused improvement.' },
];

export function Approach() {
  return (
    <PremiumSection tone="dark">
      <PremiumHeading
        align="center"
        tone="dark"
        eyebrow="Our Approach"
        title="Understanding First. *Solutions That Matter.*"
      />

      <div className="relative mt-10">
        {/* connector line, desktop only: draws in from left to right */}
        <FadeIn y={0} className="pointer-events-none absolute left-[12%] right-[12%] top-7 hidden lg:block" delay={0.2}>
          <div className="h-px w-full bg-linear-to-r from-transparent via-[#8DB9F0]/60 to-transparent" />
        </FadeIn>

        <Stagger as="ol" className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {STEPS.map((step, i) => (
            <StaggerItem as="li" key={step.title} className="relative flex flex-col items-center text-center">
              <span className="relative z-10">
                <IconTile tone="glass" className="size-14 rounded-2xl">
                  <step.icon className="size-6" aria-hidden />
                </IconTile>
                <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-white text-[11px] font-black text-slate-900 shadow-lg">
                  {i + 1}
                </span>
              </span>
              <h3 className="mt-6 text-base font-bold text-white">{step.title}</h3>
              <p className="mt-2 max-w-xs text-sm leading-6 text-white/60">{step.description}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </PremiumSection>
  );
}
