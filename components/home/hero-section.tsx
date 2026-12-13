import { getPublicCategories, getPublicCourses } from '@/lib/courses';
import { HeroSlider, type HeroStats } from './hero-slider';

export async function HeroSection() {
  const [coursesResult, categories] = await Promise.all([
    getPublicCourses({ limit: 1 }),
    getPublicCategories(),
  ]);

  const stats: HeroStats = {
    courses: coursesResult?.pagination.total ?? 0,
    categories: categories.length,
  };

  return <HeroSlider stats={stats} />;
}
