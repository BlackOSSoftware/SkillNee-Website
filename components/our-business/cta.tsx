import { ArrowRight, Phone } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section } from '@/components/ui/section';

export function OurBusinessCta() {
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center text-white sm:px-12">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" aria-hidden />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Let&apos;s Build the Next Opportunity Together.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70">
                Whether you are looking for professional training, industry consultancy or
                career-related support, SkillBee is ready to understand your requirements and help
                you take the next step.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/contact" size="lg">
                  <Phone className="size-4" aria-hidden />
                  Get in Touch
                </ButtonLink>
                <ButtonLink href="/courses" variant="outline-light" size="lg">
                  Explore Our Courses
                  <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
