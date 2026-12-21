import type { Metadata } from 'next';
import { PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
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
import { FadeIn } from '@/components/about-kit/motion';

export const metadata: Metadata = {
  title: 'Why Choose SkillBee Solution | Professional Training & Consultancy',
  description:
    'Discover SkillBee Solution, a professional training and consultancy partner supporting pharmaceutical, clinical research, medical device and IT professionals through industry-focused learning and guidance.',
  alternates: { canonical: '/about/why-skillbee' },
  openGraph: {
    title: 'Why Choose SkillBee Solution | Professional Training & Consultancy',
    description: 'Professional training and consultancy for pharmaceutical, clinical research, medical device and IT professionals.',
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

      <PremiumSection>
        <PremiumHeading
          align="center"
          eyebrow="Our Journey in Numbers"
          title="Every Number Tells a *Story of Growth.*"
          description="Each figure represents the people, learning experiences and professional relationships that make up the SkillBee journey."
        />
        <FadeIn delay={0.15} className="mt-8">
          <CompanyStats />
        </FadeIn>
      </PremiumSection>

      <WhySkillBeeCta />
    </>
  );
}
