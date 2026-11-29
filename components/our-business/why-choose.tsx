import { Award, Compass, Crosshair, Users } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import type { LucideIcon } from 'lucide-react';

const FEATURES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: Compass,
    title: 'Industry-Relevant Knowledge',
    description: 'Learning and consultancy aligned with relevant professional requirements.',
  },
  {
    icon: Users,
    title: 'Experienced Expertise',
    description: 'Guidance supported by industry knowledge and professional experience.',
  },
  {
    icon: Crosshair,
    title: 'Focused Solutions',
    description: 'Support based on the actual needs of learners, candidates and organizations.',
  },
  {
    icon: Award,
    title: 'Commitment to Quality',
    description: 'A focus on clear communication, responsible delivery and continuous improvement.',
  },
];

export function WhyChoose() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Why SkillBee"
            title="A Practical Approach to Professional Growth."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={0.06 * i}>
              <Card className="group h-full p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-pop">
                <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/15">
                  <feature.icon className="size-7" aria-hidden />
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{feature.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
