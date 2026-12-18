import { BadgeCheck, Eye, FlaskConical, HeartHandshake } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import type { LucideIcon } from 'lucide-react';

const PRINCIPLES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: BadgeCheck,
    title: 'Quality First',
    description:
      'Every program, session and engagement is reviewed against industry standards before it reaches learners or clients.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    description:
      'Clear communication on outcomes, expectations and progress — no inflated claims, no hidden fine print.',
  },
  {
    icon: FlaskConical,
    title: 'Practical Learning',
    description:
      'We teach what industries actually do — compliance workflows, validation practices and real workplace scenarios.',
  },
  {
    icon: HeartHandshake,
    title: 'Long-Term Relationships',
    description:
      'We stay engaged after certification — supporting placements, career moves and ongoing professional growth.',
  },
];

export function CompanyPrinciples() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How We Work"
            title="Principles That Shape Every Decision."
          />
        </Reveal>
        <div className="mt-8 grid gap-px overflow-hidden rounded-3xl border border-line/70 bg-line/60 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="h-full">
              <div className="h-full bg-white p-6 transition-colors duration-300 hover:bg-surface-2/50">
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <item.icon className="size-5" aria-hidden />
                  </span>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand">0{i + 1}</p>
                </div>
                <h3 className="mt-4 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
