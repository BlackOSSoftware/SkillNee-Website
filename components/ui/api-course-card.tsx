import type { CourseCardData } from '@/lib/courses';
import { ApiCourseCardView } from './api-course-card-view';

export { LEVEL_LABELS, TYPE_LABELS, formatDuration, formatPrice, typeBadgeTone } from './api-course-card-helpers';

export function ApiCourseCard({
  course,
  className,
  index = 0,
}: {
  course: CourseCardData;
  className?: string;
  index?: number;
}) {
  return <ApiCourseCardView course={course} className={className} index={index} />;
}
