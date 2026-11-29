import { ArrowDown, ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container } from '@/components/ui/section';

export function CareersHero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />

      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-soft">
              <span className="h-px w-8 bg-brand-soft/70" aria-hidden />
              Careers at SkillBee
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              Build Your Career. Share Your Expertise. Make an Impact.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              At SkillBee Solution, we believe professional growth begins with the right people. We
              welcome passionate individuals who bring knowledge, dedication and a willingness to
              contribute to professional learning and industry development.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/55 sm:text-base">
              Explore our current opportunities and become part of a team focused on training,
              industry expertise and meaningful career connections.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="#open-positions" size="lg">
                Explore Open Positions
                <ArrowDown className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/hiring-from-us/" variant="outline-light" size="lg">
                Hiring from SkillBee?
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-pop">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/careers/hero-visual.svg"
                alt="Abstract illustration of a professional team growing together at SkillBee"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
