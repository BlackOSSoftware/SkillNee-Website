import Link from 'next/link';
import { ArrowRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/cn';
import type { LucideIcon } from 'lucide-react';

interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  highlights: string[];
  cta: { label: string; href: string };
  visual: string;
  visualAlt: string;
}

const SERVICES: Service[] = [
  {
    icon: GraduationCap,
    title: 'Online Training & Certification',
    description:
      'Develop practical knowledge through structured online training programs designed around relevant industry requirements. SkillBee supports professional learning in areas such as Computer System Validation (CSV), helping candidates understand important concepts, processes and industry practices.',
    highlights: [
      'Online professional training',
      'Computer System Validation (CSV) learning',
      'Industry-oriented course content',
      'Structured learning experience',
      'Certification according to the applicable program and its requirements',
    ],
    cta: { label: 'Explore Courses', href: '/courses' },
    visual: '/our-business/service-training.svg',
    visualAlt: 'Abstract illustration of online training and certification',
  },
  {
    icon: Briefcase,
    title: 'Industry Consultancy Services',
    description:
      'We provide professional consultancy support through industry-focused expertise, helping organizations address relevant operational, quality and compliance requirements. Our consultancy approach focuses on understanding project requirements, applying suitable professional knowledge and supporting organizations in achieving their defined objectives.',
    highlights: [
      'Computer System Validation',
      'Pharmaceutical industry consultancy',
      'Clinical research-related consultancy',
      'Medical device industry support',
      'Quality and compliance-related project support',
    ],
    cta: { label: 'Discuss Your Requirements', href: '/contact' },
    visual: '/our-business/service-consultancy.svg',
    visualAlt: 'Abstract illustration of industry consultancy and advisory',
  },
  {
    icon: Award,
    title: 'Career & Job Placement Support',
    description:
      'We help candidates prepare for professional opportunities by connecting relevant skills, career guidance and recruitment-related support. Our focus is on understanding candidate capabilities and professional requirements to support suitable career opportunities.',
    highlights: [
      'Career guidance',
      'Candidate preparation',
      'Industry-oriented skill development',
      'Recruitment-related assistance',
      'Professional opportunity connections',
    ],
    cta: { label: 'Connect With Us', href: '/contact' },
    visual: '/our-business/service-placement.svg',
    visualAlt: 'Abstract illustration of career guidance and job placement support',
  },
];

export function Services() {
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="What We Offer"
            title="Three Core Services. One Purpose: Professional Growth."
            description="Training, consultancy and career support — each designed around real industry needs."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={0.08 * i}>
              <Card className="group flex h-full flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-pop">
                <div className="relative overflow-hidden border-b border-line/60">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={service.visual}
                    alt={service.visualAlt}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-4 top-4 flex size-11 items-center justify-center rounded-xl bg-navy/85 text-white shadow-pop backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
                    <service.icon className="size-5" aria-hidden />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-semibold tracking-tight text-ink">{service.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-muted">{service.description}</p>
                  <ul className="mt-4 flex-1 space-y-2">
                    {service.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-ink-muted">
                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={service.cta.href}
                    className={cn(
                      'mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary',
                      'transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 rounded-sm'
                    )}
                  >
                    {service.cta.label}
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
