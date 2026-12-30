import { env } from './env';

export type ApplicationType = 'LIVE_SESSION' | 'PRERECORDED';

export interface ApplicationCourseOption {
  id: string;
  title: string;
  slug: string;
  courseType: string;
}

export interface CourseApplicationInput {
  name: string;
  email: string;
  whatsappNumber: string;
  currentCompany?: string;
  currentCity: string;
  courseInterested?: string;
  liveCourse: string;
  applicationType: ApplicationType;
  referralSource: string;
  comment?: string;
}

export interface CourseApplicationResult {
  id: string;
  applicationReference: string;
  status: string;
}

/** Mirrors backend LIVE_COURSE_REFERRAL_SOURCES (config/security.js). */
export const REFERRAL_SOURCES = [
  'LinkedIn',
  'Website',
  'Referral',
  'Training Institute / Partner',
  'Google Search',
  'Friend / Colleague',
  'Existing Student / Alumni',
  'Company / Employer',
  'YouTube',
  'WhatsApp',
  'Advertisement',
  'Instagram',
  'Facebook',
  'Other',
] as const;

export function applicationTypeForCourse(courseType: string | undefined): ApplicationType {
  return courseType === 'LIVE_SESSION' ? 'LIVE_SESSION' : 'PRERECORDED';
}

export async function submitCourseApplication(
  input: CourseApplicationInput
): Promise<CourseApplicationResult> {
  const res = await fetch(`${env.apiBaseUrl}/live-course-applications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    credentials: 'include',
    body: JSON.stringify(input),
  });
  const json = (await res.json().catch(() => null)) as
    | { success?: boolean; data?: { application?: CourseApplicationResult }; message?: string; error?: { message?: string } }
    | null;
  if (!res.ok || !json?.success) {
    const message =
      json?.error?.message ||
      json?.message ||
      (res.status === 409 ? 'An application already exists for this course.' : 'Submission failed. Please try again.');
    throw new Error(message);
  }
  const application = json.data?.application;
  if (!application?.applicationReference) {
    throw new Error('Submission failed. Please try again.');
  }
  return application;
}
