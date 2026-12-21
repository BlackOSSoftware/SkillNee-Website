import { ArrowRight, Award, GraduationCap } from 'lucide-react';
import Image from 'next/image';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container, Eyebrow, Section } from '@/components/ui/section';

const ABOUT_IMAGE = '/about/training.webp';

export function AboutSection() {
  return (
    <Section className="bg-canvas">
      <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <Reveal>
          <Eyebrow>About Us</Eyebrow>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Why Skillbee Solution
          </h2>
          <div className="mt-5 space-y-6 text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
            <p className="relative pl-9">
              <span
                className="pointer-events-none absolute -left-0.5 -top-2 select-none font-serif text-5xl font-bold leading-none text-primary-strong/70"
                aria-hidden
              >
                &ldquo;
              </span>
              We&rsquo;re Skillbee Solution Company, and we&rsquo;re here to help your Skills &amp; Business to grow,
              Providing Consultancy in the field of Pharma &amp; Clinical Research.
            </p>
            <p className="relative pl-9">
              We provide{' '}
              <span className="font-semibold text-primary-strong">Training &amp; certification</span> on Computerized
              System Validation, Quality Assurance &amp; Quality Control, Regulatory Affairs&rsquo; and Clinical Research
              &amp; Pharmacovigilance. We also Provide{' '}
              <span className="font-semibold text-primary-strong">Job Placement</span> for job Seekers.
              <span
                className="pointer-events-none ml-1.5 inline-block select-none font-serif text-4xl font-bold leading-none text-primary-strong/70 align-middle"
                aria-hidden
              >
                &rdquo;
              </span>
            </p>
          </div>
          <div className="mt-8">
            <ButtonLink href="/form/" size="lg" className="group">
              How to Apply
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" aria-hidden />
            </ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="relative py-6 sm:px-4">
          {/* Soft ambient glow */}
          <div
            className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-linear-to-br from-primary/20 via-transparent to-accent/15 blur-2xl"
            aria-hidden
          />

          <div className="group relative mx-auto max-w-xl">
            {/* Secondary soft accent shape peeking on the left */}
            <div
              className="pointer-events-none absolute -left-3 bottom-6 h-28 w-24 -rotate-12 rounded-3xl bg-primary/25 transition-transform duration-500 group-hover:-rotate-6"
              aria-hidden
            />

            {/* Counter-tilted primary backdrop card */}
            <div
              className="pointer-events-none absolute inset-0 -rotate-3 rounded-[2rem] bg-linear-to-tr from-primary/80 via-brand-soft/85 to-primary/65 shadow-card transition-transform duration-500 group-hover:-rotate-2"
              aria-hidden
            />

            {/* Main framed image */}
            <div className="relative rotate-1 overflow-hidden rounded-[1.75rem] border-[5px] border-surface bg-surface shadow-pop transition-transform duration-500 group-hover:rotate-0">
              <Image
                src={ABOUT_IMAGE}
                alt="SkillBee professional training and workshop session"
                width={1400}
                height={933}
                className="h-auto w-full object-cover"
              />
            </div>

            {/* Top-left floating badge */}
            <div className="absolute -left-2 -top-3 z-10 flex items-center gap-2.5 rounded-2xl border border-line/80 bg-surface/95 px-4 py-2.5 shadow-pop backdrop-blur-md sm:-left-5 sm:top-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-amber-400/20 text-amber-500">
                <Award className="size-5" aria-hidden />
              </span>
              <div className="leading-tight">
                <p className="text-xs font-bold text-ink sm:text-sm">Trusted Training</p>
                <p className="text-xs font-bold text-ink sm:text-sm">Partner</p>
              </div>
            </div>

            {/* Bottom-right floating stat card */}
            <div className="absolute -bottom-4 -right-2 z-10 flex items-center gap-3.5 rounded-2xl border border-primary/35 bg-surface/95 px-5 py-3.5 shadow-pop backdrop-blur-md sm:-bottom-5 sm:-right-4">
              <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary ring-1 ring-primary/20">
                <GraduationCap className="size-6" aria-hidden />
              </span>
              <div>
                <p className="text-2xl font-extrabold leading-none text-primary">500+</p>
                <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">Students Trained</p>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
