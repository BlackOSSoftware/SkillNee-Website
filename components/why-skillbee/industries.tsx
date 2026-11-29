import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { Cpu, FlaskConical, HeartPulse, Stethoscope, type LucideIcon } from 'lucide-react';

interface Industry {
  name: string;
  description: string;
  icon: LucideIcon;
  accent: string;
}

const INDUSTRIES: Industry[] = [
  {
    name: 'Pharmaceuticals',
    description:
      'Training and consultancy across drug development, manufacturing, quality assurance and regulatory functions.',
    icon: FlaskConical,
    accent: 'from-primary/15 to-primary/5 text-primary',
  },
  {
    name: 'Clinical Research & Clinical Trials',
    description:
      'Practical learning for clinical research associates, data managers and trial operations professionals.',
    icon: Stethoscope,
    accent: 'from-accent/15 to-accent/5 text-accent',
  },
  {
    name: 'Medical Device Industry',
    description:
      'Industry-focused programs covering device regulations, quality systems and professional practices.',
    icon: HeartPulse,
    accent: 'from-emerald-500/15 to-emerald-500/5 text-emerald-600',
  },
  {
    name: 'Information Technology',
    description:
      'Technology training aligned with modern workplace requirements and professional growth.',
    icon: Cpu,
    accent: 'from-violet-500/15 to-violet-500/5 text-violet-600',
  },
];

export function Industries() {
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Industry Expertise"
            title="Supporting Multiple Professional Domains."
            description="Focused learning and consultancy across the industries that power modern healthcare and technology."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {INDUSTRIES.map((industry, i) => (
            <Reveal key={industry.name} delay={0.07 * i}>
              <Card className="group relative h-full overflow-hidden p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                <div className={`pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-gradient-to-br ${industry.accent} blur-2xl opacity-60 transition-opacity duration-300 group-hover:opacity-100`} aria-hidden />
                <div className="relative">
                  <span className={`inline-flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br ${industry.accent}`}>
                    <industry.icon className="size-7" aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">{industry.name}</h3>
                  <p className="mt-2.5 max-w-md text-sm leading-7 text-ink-muted">{industry.description}</p>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
