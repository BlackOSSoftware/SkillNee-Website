import { Reveal } from '@/components/motion/reveal';
import { CompanyStats } from '@/components/why-skillbee/company-stats';
import { Container, Eyebrow, Section } from '@/components/ui/section';

export function CompanyNumbers() {
  return (
    <Section className="bg-navy text-white">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <Eyebrow tone="brand" className="text-center">By The Numbers</Eyebrow>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-4xl">
            Real People. Real Outcomes.
          </h2>
          <p className="mt-4 text-base leading-7 text-white/60">
            Every figure below reflects actual learners, placements and programs delivered through
            SkillBee Solution.
          </p>
        </Reveal>
        <Reveal delay={0.15} className="mt-12">
          <CompanyStats />
        </Reveal>
      </Container>
    </Section>
  );
}
