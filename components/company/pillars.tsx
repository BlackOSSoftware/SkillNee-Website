import { Briefcase, GraduationCap, LineChart, type LucideIcon } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';

interface Pillar {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
}

const PILLARS: Pillar[] = [
  {
    icon: GraduationCap,
    title: 'Professional Training',
    description:
      'Structured certification and skill programs designed around real industry requirements — from CSV and GxP awareness to hands-on practical learning.',
    points: ['Industry-aligned curricula', 'Practical, job-ready focus', 'Recognized certifications'],
  },
  {
    icon: LineChart,
    title: 'Industry Consultancy',
    description:
      'Specialized knowledge and guidance for organizations that need expertise in validation, compliance and regulated-industry operations.',
    points: ['Domain specialists', 'Compliance-aware guidance', 'Tailored engagements'],
  },
  {
    icon: Briefcase,
    title: 'Career Support',
    description:
      'End-to-end support for learners and candidates — from skill building and resume readiness to interview preparation and placement assistance.',
    points: ['Placement assistance', 'Interview readiness', 'Long-term career guidance'],
  },
];

export function CompanyPillars() {
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What We Do"
            title="Three Connected Pillars, One Standard of Quality."
            description="Each area of SkillBee Solution is built to support the others — so learners gain skills, businesses gain expertise and careers move forward."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={i * 0.1}>
              <article className="flex h-full flex-col rounded-3xl border border-line/70 bg-white p-7 shadow-card transition-shadow duration-300 hover:shadow-pop">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                  <pillar.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink-muted">{pillar.description}</p>
                <ul className="mt-5 space-y-2 border-t border-line/60 pt-5">
                  {pillar.points.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-sm text-ink">
                      <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-brand" aria-hidden />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
