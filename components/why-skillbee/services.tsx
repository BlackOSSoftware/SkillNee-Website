import { ArrowRight, Briefcase, GraduationCap, LineChart } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';

const SERVICES = [
  {
    icon: GraduationCap,
    title: 'Professional Training',
    description:
      'Industry-oriented learning programs designed to build practical, job-relevant knowledge.',
    items: ['Pharmaceuticals', 'Medical Devices', 'Clinical Research', 'Information Technology'],
  },
  {
    icon: LineChart,
    title: 'Industry Consultancy',
    description:
      'Professional consultancy and support in relevant areas of pharmaceutical, clinical research and medical device operations.',
    items: ['Pharmaceutical operations', 'Clinical research', 'Medical device operations'],
  },
  {
    icon: Briefcase,
    title: 'Career & Placement Support',
    description:
      'Career-oriented guidance, candidate preparation and recruitment-related support to connect suitable talent with professional opportunities.',
    items: ['Career guidance', 'Candidate preparation', 'Recruitment support'],
  },
];

export function Services() {
  return (
    <Section>
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Our Services"
            title="Professional Solutions for Learning and Industry."
            description="From classroom to consultancy — one partner for skills, guidance and opportunity."
          />
        </Reveal>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={0.08 * i}>
              <Card className="group flex h-full flex-col p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                <span className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                  <service.icon className="size-6" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-muted">{service.description}</p>
                <ul className="mt-4 flex-1 space-y-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-ink-muted">
                      <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2} className="mt-10 text-center">
          <ButtonLink href="/services" size="lg">
            Explore Our Services
            <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </Reveal>
      </Container>
    </Section>
  );
}
