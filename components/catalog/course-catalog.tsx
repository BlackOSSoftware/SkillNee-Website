import { ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/states';
import { ApiCourseCard } from '@/components/ui/api-course-card';
import { CourseDiscovery } from '@/components/catalog/course-discovery';
import { getPublicCourses, type CourseCategory, type CourseListParams } from '@/lib/courses';
import { Container, Section } from '@/components/ui/section';

function buildHref(params: CourseListParams, page: number) {
  const sp = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    if (key === 'page' || key === 'limit') continue;
    sp.set(key, String(value));
  }
  if (page > 1) sp.set('page', String(page));
  const qs = sp.toString();
  return qs ? `?${qs}` : '';
}

export async function CourseCatalog({
  params,
  categories,
  showTypeFilter = true,
}: {
  params: CourseListParams;
  categories: CourseCategory[];
  showTypeFilter?: boolean;
}) {
  const result = await getPublicCourses(params);
  const courses = result?.data ?? [];
  const pagination = result?.pagination;
  const total = pagination?.total ?? courses.length;

  return (
    <Section>
      <Container>
        <CourseDiscovery
          categories={categories}
          params={params}
          showTypeFilter={showTypeFilter}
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
              icon={SearchX}
              title="No courses found"
              description="Try changing your search or filters to see more courses."
            />
          )}

          {pagination && pagination.totalPages > 1 ? (
            <div className="mt-10 flex items-center justify-center gap-2">
              {pagination.hasPreviousPage ? (
                <ButtonLink href={buildHref(params, pagination.page - 1)} variant="secondary" size="sm">
                  <ChevronLeft className="size-4" aria-hidden />
                  Previous
                </ButtonLink>
              ) : (
                <Button type="button" variant="secondary" size="sm" disabled>
                  Previous
                </Button>
              )}
              <span className="px-2 text-sm text-ink-muted">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              {pagination.hasNextPage ? (
                <ButtonLink href={buildHref(params, pagination.page + 1)} variant="secondary" size="sm">
                  Next
                  <ChevronRight className="size-4" aria-hidden />
                </ButtonLink>
              ) : (
                <Button type="button" variant="secondary" size="sm" disabled>
                  Next
                </Button>
              )}
            </div>
          ) : null}
        </CourseDiscovery>
      </Container>
    </Section>
  );
}
