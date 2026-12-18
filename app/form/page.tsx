import type { Metadata } from 'next';
import { BookOpen } from 'lucide-react';
import { CourseApplicationForm } from '@/components/forms/course-application-form';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/section';
import type { ApplicationCourseOption } from '@/lib/applications';
import { getPublicCourses } from '@/lib/courses';

export const metadata: Metadata = {
  title: 'Apply Now',
  description:
    'Apply for SkillBee live session and prerecorded courses — submit your enquiry and our team will contact you.',
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function toOption(course: {
  id: string;
  title: string;
  slug: string;
  courseType?: string;
}): ApplicationCourseOption {
  return { id: course.id, title: course.title, slug: course.slug, courseType: course.courseType ?? '' };
}

export default async function FormPage({ searchParams }: { searchParams: SearchParams }) {
  const sp = await searchParams;
  const preselectedCourseId = first(sp.courseId);

  const all = await getPublicCourses({ limit: 100 });
  const paidCourses = (all?.data ?? [])
    .filter((course) => course.courseType !== 'FREE')
    .map(toOption);

  const liveCourses = paidCourses.filter((c) => c.courseType === 'LIVE_SESSION');
  const prerecordedCourses = paidCourses.filter((c) => c.courseType !== 'LIVE_SESSION');
  const totalCourses = paidCourses.length;

  return (
    <>
      <PageHeader
        title="Apply Now"
        description="Choose your course and submit an application — our admissions team will get back to you."
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Apply Now' }]}
      />
      <Section className="bg-canvas">
        <Container className="max-w-3xl">
          {totalCourses > 0 ? (
            <CourseApplicationForm
              liveCourses={liveCourses}
              prerecordedCourses={prerecordedCourses}
              preselectedCourseId={preselectedCourseId}
            />
          ) : (
            <div className="rounded-2xl border border-dashed border-line bg-surface p-10 text-center">
              <span className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <BookOpen className="size-6" aria-hidden />
              </span>
              <p className="mt-4 text-base font-semibold text-ink">No courses open for applications right now</p>
              <p className="mt-2 text-sm text-ink-muted">
                Please check back soon or{' '}
                <a href="/contact" className="font-medium text-primary hover:underline">
                  contact us
                </a>{' '}
                for assistance.
              </p>
            </div>
          )}
          <p className="mt-6 text-center text-xs text-ink-subtle">
            Applications are available for Live Session and Recorded courses only.
          </p>
        </Container>
      </Section>
    </>
  );
}
