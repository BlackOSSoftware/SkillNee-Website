'use client';

import { CheckCircle2, FileText, Loader2, Send, UploadCloud, X } from 'lucide-react';
import { useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Field, Input, Select, Textarea } from '@/components/ui/input';
import { cn } from '@/lib/cn';
import {
  EXPERTISE_LEVELS,
  EXPERT_SUBJECTS,
  RESUME_ACCEPT,
  RESUME_MAX_BYTES,
  submitInstructorApplication,
} from '@/lib/instructor-applications';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9][0-9\s\-()]{6,19}$/;
const URL_RE = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+([/?#].*)?$/i;
const RESUME_EXT_RE = /\.(pdf|doc|docx)$/i;

type Status = 'idle' | 'loading' | 'success' | 'error';

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function isAllowedResume(file: File): boolean {
  return RESUME_EXT_RE.test(file.name);
}

export function InstructorApplicationForm() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [expertSubject, setExpertSubject] = useState('');
  const [expertiseLevel, setExpertiseLevel] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [comments, setComments] = useState('');
  const [resume, setResume] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [reference, setReference] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  function validate(): boolean {
    const next: Record<string, string> = {};
    if (fullName.trim().length < 2) next.fullName = 'Please enter your full name.';
    if (!EMAIL_RE.test(email.trim())) next.email = 'Please enter a valid email address.';
    if (!PHONE_RE.test(phone.trim())) next.phone = 'Please enter a valid phone number.';
    if (!expertSubject) next.expertSubject = 'Please select your area of expertise.';
    if (!expertiseLevel) next.expertiseLevel = 'Please select your expertise level.';
    if (linkedin.trim() && !URL_RE.test(linkedin.trim())) next.linkedin = 'Please enter a valid URL.';
    if (!resume) {
      next.resume = 'Please upload your resume.';
    } else if (!isAllowedResume(resume)) {
      next.resume = 'Resume must be a PDF, DOC or DOCX file.';
    } else if (resume.size > RESUME_MAX_BYTES) {
      next.resume = 'Resume must be 5 MB or smaller.';
    } else if (resume.size === 0) {
      next.resume = 'The selected file is empty.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function pickFile(file: File | undefined | null) {
    if (!file) return;
    setResume(file);
    setErrors((current) => {
      if (!current.resume) return current;
      const next = { ...current };
      delete next.resume;
      return next;
    });
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    pickFile(event.target.files?.[0]);
    event.target.value = '';
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    pickFile(event.dataTransfer.files?.[0]);
  }

  function clearResume() {
    setResume(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'loading' || !validate() || !resume) return;

    setStatus('loading');
    setMessage('');
    try {
      const result = await submitInstructorApplication({
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        expertSubject,
        expertiseLevel,
        linkedinProfileUrl: linkedin.trim(),
        comments: comments.trim(),
        resume,
      });
      setReference(result.reference);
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
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-ink">Application Submitted Successfully!</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-ink-muted">
          Thank you for your interest in joining SkillBee as an instructor. Your application has been submitted
          successfully and our team will review it shortly.
        </p>
        <p className="mt-4 inline-flex rounded-lg border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold text-emerald-700">
          Reference: {reference}
        </p>
      </div>
    );
  }

  const inputClass = 'h-11';
  const disabled = status === 'loading';

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="overflow-hidden rounded-2xl border border-line/70 bg-white shadow-card"
    >
      <div className="border-b border-line/60 bg-gradient-to-br from-navy via-navy-2 to-[#232b52] px-6 py-6 sm:px-8">
        <h2 className="text-lg font-semibold tracking-tight text-white">Instructor Application</h2>
        <p className="mt-1 text-sm text-white/60">
          Tell us about yourself and your expertise — our team will review your application.
        </p>
      </div>

      <div className="space-y-8 p-6 sm:p-8">
        {/* Personal Information */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wide text-primary">Personal Information</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field id="ins-name" label="Full Name" required error={errors.fullName}>
              <Input
                id="ins-name"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                disabled={disabled}
                aria-invalid={Boolean(errors.fullName)}
                className={inputClass}
              />
            </Field>
            <Field id="ins-email" label="Email Address" required error={errors.email}>
              <Input
                id="ins-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={disabled}
                aria-invalid={Boolean(errors.email)}
                className={inputClass}
              />
            </Field>
            <Field id="ins-phone" label="Phone Number" required error={errors.phone} hint="With country code, e.g. +91 98765 43210">
              <Input
                id="ins-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={disabled}
                aria-invalid={Boolean(errors.phone)}
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        {/* Expertise */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wide text-primary">Expertise</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field id="ins-subject" label="Area of Expertise" required error={errors.expertSubject}>
              <Select
                id="ins-subject"
                value={expertSubject}
                onChange={(e) => setExpertSubject(e.target.value)}
                disabled={disabled}
                aria-invalid={Boolean(errors.expertSubject)}
                className={inputClass}
              >
                <option value="">Select subject…</option>
                {EXPERT_SUBJECTS.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject}
                  </option>
                ))}
              </Select>
            </Field>
            <Field id="ins-level" label="Expertise Level" required error={errors.expertiseLevel}>
              <Select
                id="ins-level"
                value={expertiseLevel}
                onChange={(e) => setExpertiseLevel(e.target.value)}
                disabled={disabled}
                aria-invalid={Boolean(errors.expertiseLevel)}
                className={inputClass}
              >
                <option value="">Select level…</option>
                {EXPERTISE_LEVELS.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </section>

        {/* Resume */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wide text-primary">Resume</h3>
          <div className="mt-4">
            <input
              ref={fileInputRef}
              type="file"
              accept={RESUME_ACCEPT}
              className="sr-only"
              onChange={onFileChange}
              disabled={disabled}
              aria-label="Upload resume"
            />
            {resume ? (
              <div className="flex items-center justify-between gap-4 rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700">
                    <FileText className="size-5" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-ink">{resume.name}</p>
                    <p className="text-xs text-ink-muted">{formatBytes(resume.size)}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={clearResume}
                  disabled={disabled}
                  aria-label="Remove resume"
                  className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition hover:bg-white hover:text-ink"
                >
                  <X className="size-4" aria-hidden />
                </button>
              </div>
            ) : (
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                className={cn(
                  'flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed px-6 py-8 text-center transition',
                  dragging
                    ? 'border-primary bg-primary/5'
                    : 'border-line bg-surface hover:border-primary/50 hover:bg-surface-2',
                  errors.resume ? 'border-red-300' : ''
                )}
              >
                <UploadCloud className="size-8 text-primary" aria-hidden />
                <p className="mt-3 text-sm font-semibold text-ink">Drag & drop your resume here</p>
                <p className="mt-1 text-xs text-ink-muted">PDF, DOC or DOCX · up to 5 MB</p>
                <span className="mt-4 inline-flex h-9 items-center rounded-lg border border-field-border bg-white px-4 text-sm font-semibold text-ink shadow-sm transition hover:bg-surface-2">
                  Browse File
                </span>
              </div>
            )}
            {errors.resume ? (
              <p role="alert" className="mt-2 text-sm text-red-600">
                {errors.resume}
              </p>
            ) : null}
          </div>
        </section>

        {/* Additional Information */}
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wide text-primary">Additional Information</h3>
          <div className="mt-4 grid gap-5 sm:grid-cols-2">
            <Field id="ins-linkedin" label="LinkedIn Profile URL" error={errors.linkedin} hint="Optional">
              <Input
                id="ins-linkedin"
                type="url"
                inputMode="url"
                placeholder="https://linkedin.com/in/yourname"
                value={linkedin}
                onChange={(e) => setLinkedin(e.target.value)}
                disabled={disabled}
                aria-invalid={Boolean(errors.linkedin)}
                className={inputClass}
              />
            </Field>
            <div className="sm:col-span-2">
              <Field id="ins-comments" label="Tell us about your teaching experience" hint="Optional">
                <Textarea
                  id="ins-comments"
                  rows={4}
                  maxLength={2000}
                  placeholder="Share your background, courses you've taught, or anything you'd like us to know…"
                  value={comments}
                  onChange={(e) => setComments(e.target.value)}
                  disabled={disabled}
                />
              </Field>
            </div>
          </div>
        </section>
      </div>

      {status === 'error' ? (
        <p role="alert" className="mx-6 mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 sm:mx-8">
          {message}
        </p>
      ) : null}

      <div className="flex flex-col items-start gap-3 border-t border-line/60 bg-surface-2/40 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <p className="text-xs leading-5 text-ink-subtle">
          By submitting this form you agree to be contacted by the SkillBee team regarding your instructor application.
        </p>
        <Button type="submit" size="lg" disabled={disabled} className="shrink-0">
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
