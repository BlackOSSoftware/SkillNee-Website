import { Lightbulb, MessagesSquare, TrendingUp, Users } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import type { LucideIcon } from 'lucide-react';

const PRINCIPLES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: TrendingUp,
    title: 'Professional Growth',
    description: 'Opportunities to strengthen your knowledge and professional capabilities.',
  },
  {
    icon: Lightbulb,
    title: 'Knowledge Sharing',
    description: 'Contribute your experience and help others develop practical skills.',
  },
  {
    icon: MessagesSquare,
    title: 'Collaborative Work',
    description: 'Work with people who value communication, teamwork and shared objectives.',
  },
  {
    icon: Users,
    title: 'Meaningful Contribution',
    description: 'Support learners, candidates and organizations through your expertise.',
  },
];

export function WhyWorkWithUs() {
  return (
    <Section>
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <Reveal>
            <SectionHeading
              eyebrow="Why Work With Us"
              title="A Workplace Where Knowledge Meets Opportunity."
              description="SkillBee works across professional training, pharmaceutical and clinical research-related consultancy, and career development. We value people who are committed to learning, sharing expertise and delivering meaningful work. Our approach encourages professional responsibility, collaboration and continuous development."
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((principle, i) => (
              <Reveal key={principle.title} delay={0.07 * i}>
                <div className="h-full border-l-2 border-primary/30 pl-5">
                  <principle.icon className="size-6 text-primary" aria-hidden />
                  <h3 className="mt-3 text-base font-semibold text-ink">{principle.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink-muted">{principle.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
