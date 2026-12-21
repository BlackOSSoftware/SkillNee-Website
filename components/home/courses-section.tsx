import { ArrowRight } from 'lucide-react';
import { FadeIn } from '@/components/about-kit/motion';
import { PremiumHeading, PremiumLink } from '@/components/about-kit/primitives';
import { TopPrograms } from '@/components/home/top-programs';
import { getPublicCategories, getPublicCourses, type CourseCardData, type CourseListParams } from '@/lib/courses';

const MAX_COURSES = 30;

function isPaidCourse(course: CourseCardData): boolean {
  return course.pricing?.type === 'paid' && course.courseType !== 'FREE';
}

export async function CoursesSection({ params }: { params: CourseListParams }) {
  const effectiveParams: CourseListParams = { ...params, pricingType: 'paid', limit: MAX_COURSES };
  const [categories, result] = await Promise.all([getPublicCategories(), getPublicCourses(effectiveParams)]);
  const courses = (result?.data ?? []).filter(isPaidCourse);

  return (
    <section className="relative overflow-hidden bg-[#f3f2fc] py-10 sm:py-12 lg:py-14">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(47_90_148/0.07)_1px,transparent_1px)] bg-size-[22px_22px]" aria-hidden />
      <div className="pointer-events-none absolute -left-40 -top-32 size-[460px] rounded-full bg-[#8DB9F0]/30 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-0 size-[420px] rounded-full bg-[#F5B69E]/25 blur-[110px]" aria-hidden />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <PremiumHeading
            eyebrow="Our Courses"
            title="Explore Our *Top Programs.*"
            description="Discover professional training programs designed to enhance your knowledge, develop industry-relevant skills and support your career growth."
          />
          <FadeIn delay={0.15} className="shrink-0">
            <PremiumLink href="/form/">
              How to Apply
              <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
            </PremiumLink>
          </FadeIn>
        </div>

        <div className="mt-8">
          <TopPrograms categories={categories} courses={courses} />
        </div>
      </div>
    </section>
  );
}
