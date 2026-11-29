import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { BadgeCheck, Building2, MapPin, Users } from 'lucide-react';

const INFO_ITEMS = [
  { icon: BadgeCheck, label: 'Registration', value: 'Reg. No. INDO230821SE012926' },
  { icon: Building2, label: 'Affiliation', value: 'Life Sciences Sector Skills Council (SSC)' },
  { icon: MapPin, label: 'Presence', value: 'Hyderabad · Indore · Bangalore' },
];

export function OurStory() {
  return (
    <Section>
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Our Story"
            title="A Learning Partner Focused on Real-World Growth."
          />
          <div className="mt-6 space-y-4 text-base leading-7 text-ink-muted">
            <p>
              SkillBee Solution was established in 2023 with a clear purpose: making professional
              learning more accessible, relevant and practical.
            </p>
            <p>
              We believe education becomes more valuable when it connects knowledge with real
              industry requirements. Our approach brings together experienced professionals,
              structured training and industry-focused guidance to help individuals strengthen
              their capabilities.
            </p>
          </div>
          <Reveal delay={0.1} className="mt-8">
            <Card className="border-line/70 bg-surface-2/50 p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                Registered under the Registration Act, 1958, Government of India
              </p>
              <p className="mt-1 text-sm font-medium text-ink">
                Registration Number INDO230821SE012926
              </p>
            </Card>
          </Reveal>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-line/70 shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/why-skillbee/story-visual.svg"
                alt="Abstract illustration of learners, mentors and training connected in a network"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 right-4 rounded-2xl border border-line/70 bg-surface px-5 py-4 shadow-pop sm:right-8">
              <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                <Users className="size-4 text-primary" aria-hidden />
                Since 2023
              </p>
              <p className="mt-0.5 text-xs text-ink-muted">Serving learners across India</p>
            </div>
          </div>
        </Reveal>
      </Container>

      <Container className="mt-14">
        <Reveal>
          <div className="grid gap-4 sm:grid-cols-3">
            {INFO_ITEMS.map((item) => (
              <Card key={item.label} className="flex items-start gap-4 p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-subtle">{item.label}</p>
                  <p className="mt-1 text-sm font-medium leading-6 text-ink">{item.value}</p>
                </div>
              </Card>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
