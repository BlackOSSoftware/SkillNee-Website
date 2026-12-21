import type { Metadata } from 'next';
import { AboutHero } from '@/components/about/about-hero';
import { CareerCta } from '@/components/about/career-cta';
import { ClientLogos } from '@/components/about/client-logos';
import { CoreValues } from '@/components/about/core-values';
import { LiveProjects } from '@/components/about/live-projects';
import { OurMission } from '@/components/about/mission';
import { ServicesOverview } from '@/components/about/services';
import { OurAim, WhoWeAre } from '@/components/about/who-we-are';
import { PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SeoJsonLd } from '@/components/seo/json-ld';
import { resolveSeo, seoToMetadata } from '@/lib/seo';

const FALLBACK_METADATA: Metadata = {
  title: 'About Us',
  description:
    'SkillBee Solution — professional training, consultancy and career development organization across pharmaceutical, clinical research and medical device industries.',
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo('/about');
  return seoToMetadata(seo, FALLBACK_METADATA);
}

export default async function AboutPage() {
  const seo = await resolveSeo('/about');
  return (
    <>
      <SeoJsonLd seo={seo} />
      <AboutHero />
      <WhoWeAre />
      <OurAim />
      <OurMission />

      <PremiumSection tone="surface">
        <PremiumHeading
          align="center"
          eyebrow="Our Core Values"
          title="Principles That *Guide Us.*"
          description="The principles that guide our relationships, decisions and commitment to quality."
        />
        <div className="mt-8">
          <CoreValues />
        </div>
      </PremiumSection>

      <ServicesOverview />
      <LiveProjects />
      <ClientLogos />
      <CareerCta />
    </>
  );
}
