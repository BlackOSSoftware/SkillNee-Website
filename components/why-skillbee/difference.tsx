import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import {
  Award,
  Briefcase,
  Compass,
  Gem,
  HeartHandshake,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  UserCheck,
  type LucideIcon,
} from 'lucide-react';

interface DifferenceItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

const DIFFERENCE: DifferenceItem[] = [
  {
    title: 'Industry-Focused Learning',
    description: 'Training designed around relevant professional and industry requirements.',
    icon: Compass,
  },
  {
    title: 'Experienced Professionals',
    description: 'Guidance and knowledge from people with practical industry experience.',
    icon: UserCheck,
  },
  {
    title: 'Practical Skill Development',
    description: 'Learning that helps candidates understand how professional work is performed.',
    icon: Sparkles,
  },
  {
    title: 'Career Development Support',
    description: 'Structured guidance to help candidates prepare for professional opportunities.',
    icon: Briefcase,
  },
  {
    title: 'Personalized Approach',
    description: 'Understanding individual and organizational requirements before recommending solutions.',
    icon: HeartHandshake,
  },
  {
    title: 'Quality-Driven Delivery',
    description: 'A commitment to professional standards, clear communication and continuous improvement.',
    icon: Award,
  },
];

const VALUES: { title: string; description: string; icon: LucideIcon }[] = [
  { title: 'Excellence', description: 'We aim to deliver quality work, maintain high standards and remain committed to continuous improvement.', icon: Gem },
  { title: 'Integrity', description: 'We value honesty, transparency and ethical decision-making in every professional relationship.', icon: ShieldCheck },
  { title: 'Passion', description: 'We bring enthusiasm and dedication to helping learners and organizations achieve their objectives.', icon: Sparkles },
  { title: 'Respect', description: 'We respect individual perspectives, diversity and the unique requirements of every client and candidate.', icon: HeartHandshake },
  { title: 'Clarity', description: 'We believe in clear communication, realistic expectations and transparent collaboration.', icon: MessagesSquare },
  { title: 'Accountability', description: 'We take responsibility for our decisions, actions and commitments.', icon: UserCheck },
  { title: 'Community', description: 'We believe in supporting one another, building meaningful professional relationships and contributing positively to the communities around us.', icon: Award },
];

export function Difference() {
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="The SkillBee Difference"
            title="What Makes SkillBee Different?"
            description="Six principles that shape every training program, consultancy engagement and career conversation."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DIFFERENCE.map((item, i) => (
            <Reveal key={item.title} delay={0.06 * i}>
              <Card className="group h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:bg-primary/15">
                  <item.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{item.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

export function CoreValues() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Our Core Values"
            title="The Principles Behind Everything We Do."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((value, i) => (
            <Reveal key={value.title} delay={0.05 * i}>
              <Card className="h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-pop">
                <span className="flex size-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <value.icon className="size-5" aria-hidden />
                </span>
                <h3 className="mt-3 text-base font-semibold text-ink">{value.title}</h3>
                <p className="mt-1.5 text-xs leading-5 text-ink-muted">{value.description}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
