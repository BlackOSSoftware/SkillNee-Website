import { ChevronLeft, ChevronRight, SearchX } from 'lucide-react';
import { Button, ButtonLink } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/states';
import { ApiCourseCard } from '@/components/ui/api-course-card';
import { CourseDiscovery } from '@/components/catalog/course-discovery';
import { getPublicCourses, type CourseCategory, type CourseListParams } from '@/lib/courses';
import { Container } from '@/components/ui/section';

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
    <section className="relative overflow-hidden bg-[#f3f2fc] py-8 sm:py-10 lg:py-12">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(47_90_148/0.07)_1px,transparent_1px)] bg-size-[22px_22px]" aria-hidden />
      <div className="pointer-events-none absolute -left-40 top-20 size-[420px] rounded-full bg-[#8DB9F0]/25 blur-[110px]" aria-hidden />
      <div className="pointer-events-none absolute -right-40 bottom-10 size-[420px] rounded-full bg-[#F5B69E]/20 blur-[110px]" aria-hidden />
      <Container className="relative">
        <CourseDiscovery
          categories={categories}
          params={params}
          showTypeFilter={showTypeFilter}
          total={total}
        >
          {courses.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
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
            <div className="mx-auto mt-8 flex w-fit items-center justify-center gap-2 rounded-full border border-white bg-white/80 p-1.5 shadow-[0_18px_40px_-30px_rgb(30_41_80/0.5)] backdrop-blur-xl">
              {pagination.hasPreviousPage ? (
                <ButtonLink href={buildHref(params, pagination.page - 1)} variant="secondary" size="sm" className="rounded-full!">
                  <ChevronLeft className="size-4" aria-hidden />
                  Previous
                </ButtonLink>
              ) : (
                <Button type="button" variant="secondary" size="sm" disabled>
                  Previous
                </Button>
              )}
              <span className="px-2 text-sm font-semibold text-slate-700">
                Page {pagination.page} of {pagination.totalPages}
              </span>
              {pagination.hasNextPage ? (
                <ButtonLink href={buildHref(params, pagination.page + 1)} variant="secondary" size="sm" className="rounded-full!">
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
    </section>
  );
}
