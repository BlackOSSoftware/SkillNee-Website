import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';

export function WhatWeDo() {
  return (
    <Section>
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading eyebrow="What We Do" title="Professional Solutions Designed Around Real Industry Needs." />
          <div className="mt-6 space-y-4 text-base leading-7 text-ink-muted">
            <p>
              At SkillBee Solution, we focus on connecting professional knowledge with practical
              industry requirements.
            </p>
            <p>
              We work across professional training, consultancy and career support, helping
              learners build relevant capabilities while supporting organizations with specialized
              knowledge and suitable professional solutions.
            </p>
            <p>
              Our approach is built around understanding individual and organizational requirements,
              delivering structured support and maintaining a strong focus on quality, transparency
              and continuous improvement.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-line/70 shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/our-business/intro-visual.svg"
                alt="Abstract illustration of understanding learner and organizational needs"
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
