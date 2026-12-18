import { ArrowRight, GraduationCap } from 'lucide-react';
import { EmptyState } from '@/components/ui/states';
import { Reveal } from '@/components/motion/reveal';
import { Container, Eyebrow, Section } from '@/components/ui/section';
import { ApiCourseCard } from '@/components/ui/api-course-card';
import { ButtonLink } from '@/components/ui/button';
import { CourseDiscovery } from '@/components/catalog/course-discovery';
import { HowToApplyButton } from '@/components/courses/how-to-apply-button';
import { getPublicCategories, getPublicCourses, type CourseCardData, type CourseListParams } from '@/lib/courses';

const MAX_COURSES = 12;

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
  const total = result?.pagination?.total ?? courses.length;

  return (
    <Section className="bg-surface">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal className="max-w-2xl">
            <Eyebrow>Our Courses</Eyebrow>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              Explore Our Professional Courses
            </h2>
            <p className="mt-4 text-base leading-7 text-ink-muted sm:text-lg sm:leading-8">
              Discover professional training programs designed to enhance your knowledge, develop
              industry-relevant skills and support your career growth.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="shrink-0">
            <HowToApplyButton />
          </Reveal>
        </div>

        <div className="mt-8">
          <CourseDiscovery
            categories={categories}
            params={effectiveParams}
            showTypeFilter={false}
            total={total}
          >
            {courses.length ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {courses.map((course, index) => (
                  <ApiCourseCard key={course.id} course={course} index={index} />
                ))}
              </div>
            ) : (
              <EmptyState
                icon={GraduationCap}
                title="No courses available yet"
                description="Paid courses will appear here once they are published."
              />
            )}
          </CourseDiscovery>
        </div>

        <div className="mt-10 flex justify-center">
          <ButtonLink href="/courses" variant="secondary">
            View all courses
            <ArrowRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
