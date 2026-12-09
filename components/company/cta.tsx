import { ArrowRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/button';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section } from '@/components/ui/section';

export function CompanyCta() {
  return (
    <Section className="bg-navy text-white">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to Build Skills That Move Your Career Forward?
          </h2>
          <p className="mt-4 text-base leading-7 text-white/60">
            Explore our training programs, consultancy services or career support — or reach out and
            tell us what you need.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/services" size="lg">
              View Services
              <ArrowRight className="size-4" aria-hidden />
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline-light" size="lg">
              Contact Us
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
