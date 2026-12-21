import Link from 'next/link';
import { ArrowRight, Award, Briefcase, GraduationCap, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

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
      'Develop practical knowledge through structured online training programs designed around relevant industry requirements. SkillBee supports professional learning in areas such as Computer System Validation (CSV).',
    highlights: [
      'Online professional training',
      'Computer System Validation (CSV) learning',
      'Industry-oriented course content',
      'Structured learning experience',
      'Certification according to the applicable program',
    ],
    cta: { label: 'Explore Courses', href: '/courses' },
    visual: '/our-business/service-training.jpg',
    visualAlt: 'Professional online training and certification session',
  },
  {
    icon: Briefcase,
    title: 'Industry Consultancy Services',
    description:
      'Professional consultancy support through industry-focused expertise, helping organizations address relevant operational, quality and compliance requirements.',
    highlights: [
      'Computer System Validation',
      'Pharmaceutical industry consultancy',
      'Clinical research-related consultancy',
      'Medical device industry support',
      'Quality and compliance-related project support',
    ],
    cta: { label: 'Discuss Your Requirements', href: '/contact' },
    visual: '/our-business/service-consultancy.jpg',
    visualAlt: 'Industry consultancy and advisory professionals in a meeting',
  },
  {
    icon: Award,
    title: 'Career & Job Placement Support',
    description:
      'Helping candidates prepare for professional opportunities by connecting relevant skills, career guidance and recruitment-related support.',
    highlights: ['Career guidance', 'Candidate preparation', 'Industry-oriented skill development', 'Recruitment-related assistance', 'Professional opportunity connections'],
    cta: { label: 'Connect With Us', href: '/contact' },
    visual: '/our-business/service-placement.jpg',
    visualAlt: 'Career guidance and professional job placement support',
  },
];

export function Services() {
  return (
    <PremiumSection tone="surface">
      <PremiumHeading
        align="center"
        eyebrow="What We Offer"
        title="Three Core Services. *One Purpose: Professional Growth.*"
        description="Training, consultancy and career support — each designed around real industry needs."
      />

      <Stagger className="mt-8 grid gap-6 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <StaggerItem key={service.title}>
            <SpotlightCard className="flex h-full flex-col overflow-hidden">
              <div className="relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={service.visual}
                  alt={service.visualAlt}
                  width={800}
                  height={600}
                  loading="lazy"
                  className="h-48 w-full object-cover transition-transform duration-700 group-hover/spot:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-white via-white/10 to-transparent" aria-hidden />
                <span className="absolute bottom-0 left-6 translate-y-1/2">
                  <IconTile>
                    <service.icon className="size-5" aria-hidden />
                  </IconTile>
                </span>
              </div>
              <div className="flex flex-1 flex-col p-7 pt-9">
                <h3 className="text-lg font-extrabold tracking-tight text-slate-950">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                <ul className="mt-5 flex-1 space-y-2.5">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-linear-to-r from-[#8DB9F0] to-[#F5B69E]" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href={service.cta.href}
                  className="group/link mt-7 inline-flex items-center gap-1.5 text-sm font-bold text-[#2f5a94] transition-colors hover:text-[#16233f]"
                >
                  {service.cta.label}
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover/link:translate-x-1" aria-hidden />
                </Link>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
