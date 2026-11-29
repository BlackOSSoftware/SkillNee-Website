import type { Metadata } from 'next';
import { ArrowRight, Building2, Handshake, Users } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';
import { PageHeader } from '@/components/ui/page-header';

export const metadata: Metadata = {
  title: 'Hire From SkillBee | Recruitment & Staffing Solutions',
  description:
    'SkillBee connects organizations with relevant candidates and professional talent across pharmaceutical, clinical research and medical device industries.',
  alternates: { canonical: '/hiring-from-us/' },
};

const POINTS = [
  {
    icon: Users,
    title: 'Relevant Talent',
    description: 'Candidates prepared through industry-oriented training and practical learning.',
  },
  {
    icon: Handshake,
    title: 'Recruitment Support',
    description: 'Candidate coordination, communication and follow-up assistance throughout the process.',
  },
  {
    icon: Building2,
    title: 'Industry Focus',
    description: 'Pharmaceutical, clinical research and medical device sector expertise.',
  },
];

export default function HiringFromUsPage() {
  return (
    <>
      <PageHeader
        title="Hire From SkillBee"
        description="Connecting organizations with relevant candidates and professional talent."
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Hire From SkillBee' },
        ]}
      />

      <Section>
        <Container className="max-w-4xl">
          <Reveal>
            <SectionHeading
              eyebrow="For Organizations"
              title="Looking for Skilled Professionals?"
              description="SkillBee works with organizations looking to connect with relevant candidates and professional talent across pharmaceutical, clinical research and medical device industries. If your organization has recruitment requirements, share your hiring needs with our team."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {POINTS.map((point, i) => (
              <Reveal key={point.title} delay={0.07 * i}>
                <Card className="h-full p-6">
                  <point.icon className="size-6 text-primary" aria-hidden />
                  <h3 className="mt-3 text-base font-semibold text-ink">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-ink-muted">{point.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2} className="mt-12">
            <Card className="flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center">
              <div>
                <h2 className="text-xl font-semibold tracking-tight text-ink">
                  Share Your Hiring Requirements
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-6 text-ink-muted">
                  Tell us about the roles you need to fill and our team will understand your
                  requirements and connect you with suitable candidates.
                </p>
              </div>
              <ButtonLink href="/contact" size="lg" className="shrink-0">
                Get in Touch
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </Card>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
