import { ArrowRight, Phone } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';
import { Container, Eyebrow } from '@/components/ui/section';

export function CompanyHero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />

      <Container className="relative grid items-center gap-12 py-16 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
        <div>
          <Reveal>
            <Eyebrow tone="brand">The Company</Eyebrow>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
              SkillBee Solution — Learning, Industry Expertise and Career Growth Under One Roof.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
              We are a professional training and consultancy organization helping individuals and
              businesses across pharmaceutical, clinical research and medical device industries.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-white/55 sm:text-base">
              From structured certification programs to hands-on industry consultancy and placement
              support, our work is guided by practical knowledge, quality and long-term outcomes.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/about/our-business" size="lg">
                Explore Our Business
                <ArrowRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/contact" variant="outline-light" size="lg">
                <Phone className="size-4" aria-hidden />
                Talk to Our Team
              </ButtonLink>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-pop">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/our-business/hero-visual.svg"
                alt="Abstract illustration representing SkillBee Solution's learning, consultancy and career support ecosystem"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl border border-white/10 bg-navy-2/90 px-5 py-4 shadow-pop backdrop-blur sm:-left-8">
              <p className="text-2xl font-bold text-brand-soft">SkillBee Solution</p>
              <p className="text-xs text-white/60">Training · Consultancy · Career Support</p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
