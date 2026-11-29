import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { Compass, Handshake, LineChart } from 'lucide-react';

const PILLARS = [
  {
    icon: Compass,
    title: 'Understand first',
    text: 'We start by understanding the needs of learners and organizations before recommending any solution.',
  },
  {
    icon: Handshake,
    title: 'Connect with relevance',
    text: 'We connect people with relevant training, industry guidance and professional support.',
  },
  {
    icon: LineChart,
    title: 'Grow together',
    text: 'We focus on meaningful learning experiences and long-term relationships built on trust.',
  },
];

export function OurPurpose() {
  return (
    <Section className="bg-surface">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-line/70 shadow-card">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/why-skillbee/purpose-visual.svg"
                  alt="Abstract illustration of purpose, direction and meaningful impact"
                  width={1200}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <SectionHeading eyebrow="Our Purpose" title="Knowledge That Moves Careers Forward." />
              <div className="mt-6 space-y-4 text-base leading-7 text-ink-muted">
                <p>
                  Our purpose is to help individuals build the knowledge, confidence and practical
                  expertise required to grow professionally.
                </p>
                <p>
                  We work to understand the needs of learners and organizations, then connect them
                  with relevant training, industry guidance and professional support.
                </p>
                <p>
                  Our focus is on creating meaningful learning experiences and long-term
                  relationships built on trust, quality and mutual growth.
                </p>
              </div>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {PILLARS.map((pillar, i) => (
                <Reveal key={pillar.title} delay={0.08 * (i + 1)}>
                  <Card className="h-full p-5">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <pillar.icon className="size-5" aria-hidden />
                    </span>
                    <h3 className="mt-3 text-sm font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-1.5 text-xs leading-5 text-ink-muted">{pillar.text}</p>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
