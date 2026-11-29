'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { EASE_OUT_EXPO } from '@/lib/motion';
import { cn } from '@/lib/cn';

interface JobContact {
  name: string;
  email: string;
  phone: string;
}

interface Job {
  id: string;
  title: string;
  department: string;
  summary: string;
  visual: string;
  visualAlt: string;
  knowledge?: string[];
  qualifications: string[];
  responsibilities: string[];
  contact: JobContact;
}

const JOBS: Job[] = [
  {
    id: 'assistant-lecturer-clinical-research',
    title: 'Assistant Lecturer (Clinical Research)',
    department: 'Training & Education',
    summary:
      'We are looking for an Assistant Lecturer with a strong understanding of Clinical Research and Clinical Trial practices. The ideal candidate should have relevant academic knowledge and practical exposure to clinical activities, along with the ability to explain complex industry concepts in a structured and engaging manner.',
    visual: '/careers/job-clinical.svg',
    visualAlt: 'Abstract illustration of clinical research training and laboratory concepts',
    knowledge: [
      'Introduction to the Clinical Research Industry and fundamentals of Clinical Trials.',
      'Good Clinical Practice and Clinical Trial Guidelines: ICH-GCP E6 (R2), Indian GCP and Schedule Y.',
      'Regulatory Framework: history and fundamentals of national and international regulatory bodies, and regulations governing the Clinical Research Industry.',
      'Essential Clinical Trial Documents: Clinical Trial Protocol, Case Report Form (CRF), Informed Consent Form, Investigator\u2019s Brochure and Study Progress Reports.',
      'Regulatory Updates: New Drugs and Clinical Trials Rules, 2019 and relevant developments in clinical research regulations.',
      'Industry-Based Case Studies: practical examples, industry-oriented learning scenarios and application of clinical research concepts.',
    ],
    qualifications: [
      'M.Pharm (Pharmacology)',
      'M.Sc.',
      'B.Pharm',
      'PhD in Clinical Research or a relevant discipline',
    ],
    responsibilities: [
      'Deliver structured training sessions to students.',
      'Explain clinical research and clinical trial concepts.',
      'Help students understand relevant guidelines and regulatory requirements.',
      'Use practical examples and industry-based case studies.',
      'Support students in developing industry-relevant knowledge.',
    ],
    contact: {
      name: 'HR Department',
      email: 'info@skillbee.co.in',
      phone: '+91 8103635949',
    },
  },
  {
    id: 'junior-hr',
    title: 'Junior HR',
    department: 'Human Resources & Recruitment',
    summary:
      'We are seeking a motivated Junior HR professional with an understanding of recruitment processes and candidate coordination. The role involves supporting recruitment activities, identifying suitable candidates and assisting candidates throughout the recruitment process.',
    visual: '/careers/job-hr.svg',
    visualAlt: 'Abstract illustration of HR recruitment and candidate coordination',
    qualifications: ['MBA', 'M.Sc.', 'B.Pharm', 'Graduation in any stream'],
    responsibilities: [
      'Support candidate recruitment activities.',
      'Search and identify suitable candidates for pharmaceutical and clinical research industries.',
      'Coordinate with candidates throughout the recruitment process.',
      'Assist candidates with recruitment-related communication and follow-ups.',
      'Identify relevant job openings and vacancies in pharmaceutical and clinical industries.',
      'Maintain candidate-related recruitment information and coordination records.',
    ],
    contact: {
      name: 'HR Department',
      email: 'shilpa.goyal@companysconnects.com',
      phone: '+91 9691633901',
    },
  },
];

function JobDetails({ job }: { job: Job }) {
  return (
    <div className="grid gap-8 border-t border-line/70 pt-8 lg:grid-cols-[0.9fr_1.1fr]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={job.visual}
        alt={job.visualAlt}
        width={800}
        height={500}
        loading="lazy"
        className="h-52 w-full rounded-2xl border border-line/60 object-cover lg:h-full lg:min-h-64"
      />

      <div className="space-y-6">
        {job.knowledge ? (
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-subtle">
              Key Knowledge Areas
            </h4>
            <ul className="mt-3 space-y-2">
              {job.knowledge.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-ink-muted">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            Educational Qualifications
          </h4>
          <p className="mt-2 text-sm leading-6 text-ink-muted">
            Candidates with relevant qualifications such as:
          </p>
          <ul className="mt-2 flex flex-wrap gap-2">
            {job.qualifications.map((qual) => (
              <li
                key={qual}
                className="rounded-full border border-line/80 bg-surface-2/60 px-3 py-1 text-xs font-medium text-ink"
              >
                {qual}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            Key Responsibilities
          </h4>
          <ul className="mt-3 space-y-2">
            {job.responsibilities.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm leading-6 text-ink-muted">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-line/70 bg-surface-2/50 p-5">
          <h4 className="text-sm font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            Application Contact
          </h4>
          <p className="mt-2 text-sm font-medium text-ink">{job.contact.name}</p>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
            <a
              href={`mailto:${job.contact.email}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 rounded-sm"
            >
              <Mail className="size-4" aria-hidden />
              {job.contact.email}
            </a>
            <a
              href={`tel:${job.contact.phone.replace(/\s/g, '')}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 rounded-sm"
            >
              <Phone className="size-4" aria-hidden />
              {job.contact.phone}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OpenPositions() {
  const [openId, setOpenId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <Section id="open-positions" className="bg-surface">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Open Opportunities"
            title="Find Your Next Professional Opportunity."
            description="Explore the current openings at SkillBee Solution and review the qualifications, responsibilities and experience requirements before applying."
          />
        </Reveal>

        <div className="mx-auto mt-12 max-w-4xl space-y-5">
          {JOBS.map((job, i) => {
            const isOpen = openId === job.id;
            return (
              <Reveal key={job.id} delay={0.06 * i}>
                <article className="overflow-hidden rounded-2xl border border-line/80 bg-surface shadow-card">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : job.id)}
                    aria-expanded={isOpen}
                    aria-controls={`job-panel-${job.id}`}
                    className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-surface-2/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary/40 sm:px-8"
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                        <MapPin className="size-3.5" aria-hidden />
                        {job.department}
                      </p>
                      <h3 className="mt-1.5 text-lg font-semibold tracking-tight text-ink sm:text-xl">
                        {job.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-ink-muted">
                        {job.summary}
                      </p>
                    </div>
                    <span
                      className={cn(
                        'mt-1 flex size-9 shrink-0 items-center justify-center rounded-full border border-line/80 text-ink-muted transition-all duration-300',
                        isOpen && 'rotate-180 border-primary/40 bg-primary/10 text-primary'
                      )}
                      aria-hidden
                    >
                      <ChevronDown className="size-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`job-panel-${job.id}`}
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-8 sm:px-8">
                          <JobDetails job={job} />
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
