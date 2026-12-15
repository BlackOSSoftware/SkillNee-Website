import type { Metadata } from 'next';
import { AboutSection } from '@/components/home/about-section';
import { CoursesSection } from '@/components/home/courses-section';
import { HeroSection } from '@/components/home/hero-section';
import { StudentPlacementSection } from '@/components/placements/student-placement-section';
import { StudentTestimonialsSection } from '@/components/testimonials/student-testimonials-section';
import { WhyChooseSkillBeeSection } from '@/components/why-choose/why-choose-section';
import { SeoJsonLd } from '@/components/seo/json-ld';
import { resolveSeo, seoToMetadata } from '@/lib/seo';
import type { CourseListParams } from '@/lib/courses';

const FALLBACK_METADATA: Metadata = {
  title: 'Home',
  description: 'SkillBee public website homepage layout',
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo('/');
  return seoToMetadata(seo, FALLBACK_METADATA);
}

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function HomePage({ searchParams }: { searchParams: SearchParams }) {
  const seo = await resolveSeo('/');
  const sp = await searchParams;
  const courseParams: CourseListParams = {
    search: first(sp.search) || undefined,
    categoryId: first(sp.categoryId) || undefined,
    level: first(sp.level) || undefined,
    courseType: first(sp.courseType) || undefined,
    page: Number(first(sp.page)) || 1,
  };
  return (
    <>
      <SeoJsonLd seo={seo} />
      <HeroSection />
      <AboutSection />
      <CoursesSection params={courseParams} />
      <StudentPlacementSection />
      <WhyChooseSkillBeeSection />
      <StudentTestimonialsSection />
    </>
  );
}

