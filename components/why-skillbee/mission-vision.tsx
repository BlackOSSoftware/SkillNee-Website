import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { CheckCircle2, Eye, Target } from 'lucide-react';

const MISSION_POINTS = [
  'Support pharmaceutical and clinical research organizations with professional consultancy.',
  'Help candidates develop practical, industry-relevant skills.',
  'Provide professional training aligned with industry expectations.',
  'Support organizations with HR consulting and recruitment solutions.',
  'Understand individual requirements and provide suitable solutions.',
  'Maintain a structured quality management approach aligned with ISO 9001:2015 guidelines.',
];

export function MissionVision() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Direction"
            title="Our Mission & Vision"
            description="What drives us every day and where we are headed."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <Card className="flex h-full flex-col border-primary/20 bg-gradient-to-br from-primary/[0.04] to-transparent p-7">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <Target className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">Our Mission</h3>
              <p className="mt-3 text-sm leading-7 text-ink-muted">
                To deliver industry-relevant training and professional consultancy through
                experienced specialists, practical knowledge and a quality-focused approach.
              </p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                We aim to
              </p>
              <ul className="mt-3 flex-1 space-y-2.5">
                {MISSION_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm leading-6 text-ink-muted">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-lg bg-surface-2/60 px-3 py-2 text-xs leading-5 text-ink-subtle">
                We follow structured quality practices aligned with ISO 9001:2015 guidelines.
              </p>
            </Card>
          </Reveal>

          <Reveal delay={0.12}>
            <Card className="flex h-full flex-col border-accent/25 bg-gradient-to-br from-accent/[0.05] to-transparent p-7">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Eye className="size-6" aria-hidden />
              </span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-ink">Our Vision</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-ink-muted">
                To become a trusted professional learning and industry-support partner, connecting
                knowledge, talent and opportunities through continuous improvement and meaningful
                collaboration.
              </p>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[
                  { label: 'Knowledge', desc: 'Practical expertise' },
                  { label: 'Talent', desc: 'Skilled professionals' },
                  { label: 'Opportunities', desc: 'Real career paths' },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl border border-line/70 bg-surface px-3 py-4">
                    <p className="text-sm font-semibold text-ink">{item.label}</p>
                    <p className="mt-1 text-[11px] leading-4 text-ink-subtle">{item.desc}</p>
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
