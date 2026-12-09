import type { Metadata } from 'next';
import { AboutSection } from '@/components/home/about-section';
import { CoursesSection } from '@/components/home/courses-section';
import { HeroSection } from '@/components/home/hero-section';
import { StudentPlacementSection } from '@/components/placements/student-placement-section';
import { StudentTestimonialsSection } from '@/components/testimonials/student-testimonials-section';
import { WhyChooseSkillBeeSection } from '@/components/why-choose/why-choose-section';
import { SeoJsonLd } from '@/components/seo/json-ld';
import { resolveSeo, seoToMetadata } from '@/lib/seo';

const FALLBACK_METADATA: Metadata = {
  title: 'Home',
  description: 'SkillBee public website homepage layout',
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo('/');
  return seoToMetadata(seo, FALLBACK_METADATA);
}

export default async function HomePage() {
  const seo = await resolveSeo('/');
  return (
    <>
      <SeoJsonLd seo={seo} />
      <HeroSection />
      <AboutSection />
      <CoursesSection />
      <StudentPlacementSection />
      <WhyChooseSkillBeeSection />
      <StudentTestimonialsSection />
    </>
  );
}

