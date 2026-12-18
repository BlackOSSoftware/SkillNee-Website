import { Briefcase } from 'lucide-react';
import { Container, Section } from '@/components/ui/section';
import { Reveal } from '@/components/motion/reveal';
import { CompanyLogoMarquee } from './company-logo-marquee';
import { PLACEMENT_COMPANIES } from '@/lib/placements';

export function StudentPlacementSection() {
  return (
    <Section className="bg-canvas">
      <Container>
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <Briefcase className="size-6" aria-hidden />
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Our Students Placed With
          </h2>
        </Reveal>

        <Reveal delay={0.15} className="mt-8">
          <CompanyLogoMarquee companies={PLACEMENT_COMPANIES} />
        </Reveal>
      </Container>
    </Section>
  );
}
