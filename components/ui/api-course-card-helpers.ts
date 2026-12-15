import type { CourseCardData } from '@/lib/courses';

export const LEVEL_LABELS: Record<string, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
  all_levels: 'All levels',
};

export const TYPE_LABELS: Record<string, string> = {
  FREE: 'Free',
  PRE_RECORDED: 'Recorded',
  LIVE_SESSION: 'Live',
};

export function formatDuration(value?: number, unit?: string) {
  if (!value || !unit) return '';
  return `${value} ${unit}`;
}

export function formatPrice(course: CourseCardData) {
  const pricing = course.pricing;
  if (course.courseType === 'FREE' || pricing?.type === 'free') return 'Free';
  const amount = pricing?.salePrice ?? pricing?.regularPrice;
  if (amount == null) return course.actionLabel || 'View';
  const currency = pricing?.currency || 'INR';
  try {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

export function typeBadgeTone(courseType?: string) {
  if (courseType === 'FREE') return 'success' as const;
  if (courseType === 'LIVE_SESSION') return 'violet' as const;
  return 'info' as const;
}
