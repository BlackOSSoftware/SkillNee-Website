import type { Metadata } from 'next';
import { WhySkillBeeHero } from '@/components/why-skillbee/hero';
import { OurStory } from '@/components/why-skillbee/story';
import { OurPurpose } from '@/components/why-skillbee/purpose';
import { MissionVision } from '@/components/why-skillbee/mission-vision';
import { Difference, CoreValues } from '@/components/why-skillbee/difference';
import { Industries } from '@/components/why-skillbee/industries';
import { Services } from '@/components/why-skillbee/services';
import { Transparency } from '@/components/why-skillbee/transparency';
import { WhySkillBeeCta } from '@/components/why-skillbee/cta';
import { CompanyStats } from '@/components/why-skillbee/company-stats';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Why Choose SkillBee Solution | Professional Training & Consultancy',
  description:
    'Discover SkillBee Solution, a professional training and consultancy partner supporting pharmaceutical, clinical research, medical device and IT professionals through industry-focused learning and guidance.',
  alternates: { canonical: '/about/why-skillbee' },
  openGraph: {
    title: 'Why Choose SkillBee Solution | Professional Training & Consultancy',
    description:
      'Professional training and consultancy for pharmaceutical, clinical research, medical device and IT professionals.',
    url: '/about/why-skillbee',
    type: 'website',
  },
};

export default function WhySkillBeePage() {
  return (
    <>
      <WhySkillBeeHero />
      <OurStory />
      <OurPurpose />
      <MissionVision />
      <Difference />
      <CoreValues />
      <Industries />
      <Services />
      <Transparency />

      <Section className="bg-navy">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-soft">
              Our Journey in Numbers
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Our Journey in Numbers.
            </h2>
            <p className="mt-4 text-base leading-7 text-white/65">
              Every number represents the people, learning experiences and professional
              relationships that contribute to the SkillBee journey.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-12">
            <CompanyStats />
          </Reveal>
        </Container>
      </Section>

      <WhySkillBeeCta />
    </>
  );
}
