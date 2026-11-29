import { ArrowRight, Phone } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container, Section } from '@/components/ui/section';

export function WhySkillBeeCta() {
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center text-white sm:px-12">
            <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-brand/25 blur-3xl" aria-hidden />
            <div className="relative">
              <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                Your Next Chapter Starts with SkillBee.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-white/70">
                Build relevant skills, learn from industry professionals and take the next step
                towards your professional goals with SkillBee.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href="/courses" size="lg">
                  Explore Courses
                  <ArrowRight className="size-4" aria-hidden />
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline-light" size="lg">
                  <Phone className="size-4" aria-hidden />
                  Get in Touch
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
