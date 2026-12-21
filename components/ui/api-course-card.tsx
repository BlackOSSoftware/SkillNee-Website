import type { CourseCardData } from '@/lib/courses';
import { ApiCourseCardView, type ApiCourseCardVariant } from './api-course-card-view';

export { LEVEL_LABELS, TYPE_LABELS, formatDuration, formatPrice, typeBadgeTone } from './api-course-card-helpers';

export function ApiCourseCard({
  course,
  className,
  index = 0,
  variant,
}: {
  course: CourseCardData;
  className?: string;
  index?: number;
  variant?: ApiCourseCardVariant;
}) {
  return <ApiCourseCardView course={course} className={className} index={index} variant={variant} />;
}
