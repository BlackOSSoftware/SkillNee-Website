import { env } from './env';

/**
 * Public "Become an Instructor" application.
 *
 * Contract verified against the live backend (POST /public/instructor-applications,
 * multipart/form-data). The backend validates `expertSubject` against a fixed
 * enum and `resume` as a PDF/DOC/DOCX file up to 5MB.
 */

export const EXPERTISE_LEVELS = ['Expert', 'Proficient', 'Competent', 'Beginner'] as const;
export type ExpertiseLevel = (typeof EXPERTISE_LEVELS)[number];

/** Exact enum accepted by the backend for `expertSubject`. */
export const EXPERT_SUBJECTS = [
  'Computerized System Validation',
  'Laboratory Information Management System',
  'Manufacturing Execution System',
  'Drug Regulatory Affairs',
  'Pharmacovigilance',
  'Clinical Research and Clinical Trial',
  'Medical Writing',
  'Clinical Data Management System',
  'Pharmaceutical Validation (Process, Cleaning, HVAC, Water System etc.)',
  'Pharmaceutical GMP',
  'Pharmaceutical Quality Management System',
  'SAP S4 HANA',
  'QMS',
  'Cleaning Validation',
  'Pharmaceutical Engineering',
  'C, C++, JAVA, Python, other development languages',
  'SQL',
  'Any Other Course',
] as const;
export type ExpertSubject = (typeof EXPERT_SUBJECTS)[number];

export const RESUME_ACCEPT = '.pdf,.doc,.docx';
export const RESUME_MAX_BYTES = 5 * 1024 * 1024; // 5MB
export const RESUME_TYPES = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];

export interface InstructorApplicationInput {
  fullName: string;
  phone: string;
  email: string;
  expertSubject: string;
  expertiseLevel: string;
  linkedinProfileUrl?: string;
  comments?: string;
  resume: File;
}

export interface InstructorApplicationResult {
  message: string;
  reference: string;
  status: string;
  submittedAt?: string;
}

interface ApiErrorBody {
  success?: boolean;
  message?: string;
  error?: { code?: string; message?: string; details?: { path?: string; message?: string }[] };
}

export async function submitInstructorApplication(
  input: InstructorApplicationInput
): Promise<InstructorApplicationResult> {
  const form = new FormData();
  form.append('fullName', input.fullName.trim());
  form.append('phone', input.phone.trim());
  form.append('email', input.email.trim());
  form.append('expertSubject', input.expertSubject);
  form.append('expertiseLevel', input.expertiseLevel);
  if (input.linkedinProfileUrl?.trim()) form.append('linkedinProfileUrl', input.linkedinProfileUrl.trim());
  if (input.comments?.trim()) form.append('comments', input.comments.trim());
  form.append('resume', input.resume);

  const res = await fetch(`${env.apiBaseUrl}/public/instructor-applications`, {
    method: 'POST',
    headers: { Accept: 'application/json' },
    body: form,
  });

  const json = (await res.json().catch(() => null)) as (ApiErrorBody & { data?: InstructorApplicationResult }) | null;

  if (!res.ok || !json?.success) {
    // Surface backend validation details when present.
    const details = json?.error?.details;
    if (Array.isArray(details) && details.length) {
      const first = details[0];
      const field = first?.path ? `${first.path}: ` : '';
      throw new Error(`${json?.error?.message || 'Validation failed'} — ${field}${first?.message ?? ''}`.trim());
    }
    if (res.status === 409) {
      throw new Error(json?.error?.message || 'A recent application already exists. Please try again later.');
    }
    throw new Error(json?.error?.message || json?.message || 'Submission failed. Please try again.');
  }

  const data = json.data;
  if (!data?.reference) {
    throw new Error('Submission failed. Please try again.');
  }
  return data;
}
