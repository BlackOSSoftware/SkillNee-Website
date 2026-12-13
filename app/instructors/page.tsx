import type { Metadata } from 'next';
import { ArrowRight, BadgeCheck, HeartHandshake, Network, Share2, Users } from 'lucide-react';
import { InstructorApplicationForm } from '@/components/forms/instructor-application-form';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container, Eyebrow, Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Become an Instructor',
  description:
    'Share your knowledge and inspire learners — apply to become a SkillBee instructor and help students develop skills that matter.',
  alternates: { canonical: '/instructors' },
};

const BENEFITS = [
  {
    icon: Share2,
    title: 'Share Your Expertise',
    description: 'Turn your professional knowledge into structured courses that help learners grow.',
  },
  {
    icon: Users,
    title: 'Reach More Learners',
    description: 'Connect with students across industries who are eager to learn from practitioners.',
  },
  {
    icon: Network,
    title: 'Grow Your Professional Network',
    description: 'Collaborate with peers and build relationships within the SkillBee community.',
  },
  {
    icon: HeartHandshake,
    title: 'Make an Impact',
    description: 'Shape how the next generation of professionals learns and develops real skills.',
  },
  {
    icon: BadgeCheck,
    title: 'Build Your Teaching Profile',
    description: 'Establish yourself as a trusted instructor and grow your teaching career.',
  },
];

export default function InstructorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />
        <Container className="relative grid items-center gap-12 py-10 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-14">
          <Reveal>
            <Eyebrow tone="brand">Join our instructor community</Eyebrow>
            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-balance sm:text-5xl">
              Become an Instructor at SkillBee
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              Share your knowledge, inspire learners, and build your teaching career with SkillBee. Join our
              instructor community and help students develop skills that matter.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#apply" size="lg">
                Apply as an Instructor
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/courses" variant="outline-light" size="lg">
                Explore courses
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative">
              <div className="overflow-hidden rounded-3xl border border-white/10 shadow-pop">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/instructors/instructor-hero.jpg"
                  alt="Professional instructor teaching a class"
                  className="h-64 w-full object-cover sm:h-80 lg:h-96"
                  loading="eager"
                />
              </div>
              <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-white/10 bg-navy-2/90 px-5 py-4 shadow-pop backdrop-blur sm:-left-8 sm:block">
                <p className="text-sm font-bold text-brand-soft">Expert-led learning</p>
                <p className="text-xs text-white/60">SkillBee Instructor Program</p>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Benefits */}
      <Section className="bg-white">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <Eyebrow className="text-center">Why teach with us</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
              What you get as a SkillBee instructor
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-muted">
              Teaching with SkillBee means sharing your expertise with motivated learners and growing alongside a
              community that values practical, real-world skills.
            </p>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {BENEFITS.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 0.06} className="h-full">
                <div className="flex h-full flex-col rounded-2xl border border-line/70 bg-surface p-5 shadow-card">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <benefit.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-base font-semibold text-ink">{benefit.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-ink-muted">{benefit.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Application form */}
      <Section id="apply" className="bg-canvas">
        <Container className="max-w-3xl">
          <Reveal className="mb-8 text-center">
            <Eyebrow className="text-center">Apply now</Eyebrow>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance text-ink sm:text-4xl">
              Submit your instructor application
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink-muted">
              Fill in the form below and upload your resume. Our team will review your application and get back to
              you.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <InstructorApplicationForm />
          </Reveal>
        </Container>
      </Section>
    </>
  );
}
