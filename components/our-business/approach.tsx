import { ClipboardCheck, Compass, LineChart, Rocket } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import type { LucideIcon } from 'lucide-react';

const STEPS: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Compass,
    title: 'Understand Requirements',
    description: 'Identify the learning, consultancy or career-related requirements.',
  },
  {
    icon: ClipboardCheck,
    title: 'Plan the Right Approach',
    description: 'Define a suitable training or professional support approach.',
  },
  {
    icon: Rocket,
    title: 'Deliver With Expertise',
    description: 'Apply relevant knowledge and structured execution.',
  },
  {
    icon: LineChart,
    title: 'Focus on Continuous Improvement',
    description: 'Encourage feedback, learning and quality-focused improvement.',
  },
];

export function Approach() {
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Our Approach"
            title="Understanding First. Solutions That Matter."
          />
        </Reveal>

        <div className="relative mt-14">
          {/* connector line — desktop */}
          <div className="absolute left-0 right-0 top-7 hidden border-t-2 border-dashed border-primary/25 lg:block" aria-hidden />

          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={0.08 * i}>
                <li className="relative flex flex-col items-center text-center">
                  <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl bg-navy text-white shadow-pop">
                    <step.icon className="size-6" aria-hidden />
                  </span>
                  <span className="absolute left-1/2 top-0 z-0 -translate-x-1/2 text-5xl font-bold text-primary/10" aria-hidden>
                    {i + 1}
                  </span>
                  <h3 className="mt-5 text-base font-semibold text-ink">{step.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-ink-muted">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
