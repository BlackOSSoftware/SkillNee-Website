import { GraduationCap } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section } from '@/components/ui/section';
import { HowToApplyButton } from '@/components/courses/how-to-apply-button';
import { TopPrograms } from '@/components/home/top-programs';
import { getPublicCategories, getPublicCourses, type CourseCardData, type CourseListParams } from '@/lib/courses';

const MAX_COURSES = 30;

function isPaidCourse(course: CourseCardData): boolean {
  return course.pricing?.type === 'paid' && course.courseType !== 'FREE';
}

export async function CoursesSection({ params }: { params: CourseListParams }) {
  const effectiveParams: CourseListParams = { ...params, pricingType: 'paid', limit: MAX_COURSES };
  const [categories, result] = await Promise.all([
    getPublicCategories(),
    getPublicCourses(effectiveParams),
  ]);
  const courses = (result?.data ?? []).filter(isPaidCourse);

  return (
    <Section className="relative overflow-hidden bg-surface">
      <div
        className="pointer-events-none absolute -left-32 -top-24 size-[420px] rounded-full bg-primary/15 blur-3xl"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-32 top-40 size-[380px] rounded-full bg-accent/15 blur-3xl"
        aria-hidden
      />

      <Container className="relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
              <GraduationCap className="size-4" aria-hidden />
              Our Courses
            </span>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              Explore Our <span className="text-primary">Top Programs</span>
            </h2>
            <p className="mt-3 text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
              Discover professional training programs designed to enhance your knowledge, develop
              industry-relevant skills and support your career growth.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="shrink-0">
            <HowToApplyButton className="rounded-full! px-7!" />
          </Reveal>
        </div>

        <div className="mt-10">
          <TopPrograms categories={categories} courses={courses} />
        </div>
      </Container>
    </Section>
  );
}
