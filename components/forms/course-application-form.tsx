'use client';

import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { useMemo, useState, type FormEvent } from 'react';
import { Field, Input, Select, Textarea } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  applicationTypeForCourse,
  REFERRAL_SOURCES,
  submitCourseApplication,
  type ApplicationCourseOption,
} from '@/lib/applications';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9][0-9\s\-()]{6,19}$/;

interface Props {
  liveCourses: ApplicationCourseOption[];
  prerecordedCourses: ApplicationCourseOption[];
  preselectedCourseId?: string;
}

type Status = 'idle' | 'loading' | 'success' | 'error';

export function CourseApplicationForm({ liveCourses, prerecordedCourses, preselectedCourseId }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('');
  const [courseId, setCourseId] = useState(preselectedCourseId ?? '');
  const [source, setSource] = useState('');
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [reference, setReference] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  const allCourses = useMemo(
    () => [...liveCourses, ...prerecordedCourses],
    [liveCourses, prerecordedCourses]
  );

  const selectedCourse = allCourses.find((c) => c.id === courseId);

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your full name.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (!PHONE_RE.test(whatsapp.trim())) next.whatsapp = 'Please enter a valid WhatsApp number.';
    if (!city.trim()) next.city = 'Please enter your current city.';
    if (!courseId) next.course = 'Please select a course.';
    if (!source) next.source = 'Please tell us how you heard about us.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading' || !validate() || !selectedCourse) return;

    setStatus('loading');
    setMessage('');
    try {
      const result = await submitCourseApplication({
        name: name.trim(),
        email: email.trim(),
        whatsappNumber: whatsapp.trim(),
        currentCompany: company.trim(),
        currentCity: city.trim(),
        liveCourse: selectedCourse.id,
        applicationType: applicationTypeForCourse(selectedCourse.courseType),
        referralSource: source,
        comment: comment.trim(),
      });
      setReference(result.applicationReference);
      setStatus('success');
    } catch (err) {
      setStatus('error');
      setMessage(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
    }
  }

  if (status === 'success') {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center sm:p-12">
        <CheckCircle2 className="mx-auto size-12 text-emerald-600" aria-hidden />
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">Application Submitted</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-muted">
          Thank you, {name.trim().split(' ')[0]}. Your application has been received and our team will contact you
          shortly.
        </p>
        <p className="mt-4 inline-flex rounded-lg border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700">
          Reference: {reference}
        </p>
      </div>
    );
  }

  const inputClass = 'h-11';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="overflow-hidden rounded-2xl border border-line/70 bg-white shadow-card"
    >
      <div className="border-b border-line/60 bg-gradient-to-br from-navy via-navy-2 to-[#232b52] px-6 py-6 sm:px-8">
        <h2 className="text-lg font-semibold tracking-tight text-white">Course Application</h2>
        <p className="mt-1 text-sm text-white/60">
          Fill in your details and choose a course — our admissions team will contact you.
        </p>
      </div>
      <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
        <Field id="app-name" label="Full Name" required error={errors.name}>
          <Input
            id="app-name"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            disabled={status === 'loading'}
            aria-invalid={Boolean(errors.name)}
            className={inputClass}
          />
        </Field>
        <Field id="app-email" label="Email Address" required error={errors.email}>
          <Input
            id="app-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={status === 'loading'}
            aria-invalid={Boolean(errors.email)}
            className={inputClass}
          />
        </Field>
        <Field id="app-whatsapp" label="WhatsApp Number" required error={errors.whatsapp} hint="With country code, e.g. +91 98765 43210">
          <Input
            id="app-whatsapp"
            type="tel"
            autoComplete="tel"
            value={whatsapp}
            onChange={(e) => setWhatsapp(e.target.value)}
            disabled={status === 'loading'}
            aria-invalid={Boolean(errors.whatsapp)}
            className={inputClass}
          />
        </Field>
        <Field id="app-company" label="Current Company" hint="Optional">
          <Input
            id="app-company"
            autoComplete="organization"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            disabled={status === 'loading'}
            className={inputClass}
          />
        </Field>
        <Field id="app-city" label="Current City" required error={errors.city}>
          <Input
            id="app-city"
            autoComplete="address-level2"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            disabled={status === 'loading'}
            aria-invalid={Boolean(errors.city)}
            className={inputClass}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="app-course" label="Interested Course" required error={errors.course}>
            <Select
              id="app-course"
              value={courseId}
              onChange={(e) => setCourseId(e.target.value)}
              disabled={status === 'loading'}
              aria-invalid={Boolean(errors.course)}
              className={`${inputClass} h-12 text-base font-medium`}
            >
              <option value="">Choose a course…</option>
              {liveCourses.length ? (
                <optgroup label="Live Sessions">
                  {liveCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </optgroup>
              ) : null}
              {prerecordedCourses.length ? (
                <optgroup label="Recorded Courses">
                  {prerecordedCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </optgroup>
              ) : null}
            </Select>
          </Field>
        </div>
        <Field id="app-source" label="How did you hear about us?" required error={errors.source}>
          <Select
            id="app-source"
            value={source}
            onChange={(e) => setSource(e.target.value)}
            disabled={status === 'loading'}
            aria-invalid={Boolean(errors.source)}
            className={inputClass}
          >
            <option value="">Select source…</option>
            {REFERRAL_SOURCES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="app-comment" label="Message" hint="Optional — questions, batch preference, etc.">
          <Textarea
            id="app-comment"
            rows={3}
            maxLength={2000}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            disabled={status === 'loading'}
          />
          </Field>
        </div>
      </div>

      {status === 'error' ? (
        <p role="alert" className="mx-6 mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:mx-8">
          {message}
        </p>
      ) : null}

      <div className="flex flex-col items-start gap-3 border-t border-line/60 bg-surface-2/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-xs leading-5 text-ink-subtle">
          By submitting this form you agree to be contacted by the SkillBee team regarding your application.
        </p>
        <Button type="submit" size="lg" disabled={status === 'loading' || allCourses.length === 0} className="shrink-0">
          {status === 'loading' ? (
            <Loader2 className="size-4 animate-spin" aria-hidden />
          ) : (
            <Send className="size-4" aria-hidden />
          )}
          {status === 'loading' ? 'Submitting…' : 'Submit Application'}
        </Button>
      </div>
    </form>
  );
}
