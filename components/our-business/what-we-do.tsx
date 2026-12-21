import { GraduationCap, Handshake, Rocket } from 'lucide-react';
import { FadeIn, ImageFrame } from '@/components/about-kit/motion';
import { PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';

const FOCUS_AREAS = [
  { icon: GraduationCap, label: 'Professional Training' },
  { icon: Handshake, label: 'Consultancy' },
  { icon: Rocket, label: 'Career Support' },
];

export function WhatWeDo() {
  return (
    <PremiumSection>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <PremiumHeading eyebrow="What We Do" title="Professional Solutions Designed Around *Real Industry Needs.*" />
          <FadeIn delay={0.1} className="mt-6 space-y-4 text-base leading-7 text-slate-600 sm:text-[17px] sm:leading-8">
            <p>At SkillBee Solution, we focus on connecting professional knowledge with practical industry requirements.</p>
            <p>
              We work across professional training, consultancy and career support, helping learners build relevant capabilities while
              supporting organizations with specialized knowledge and suitable professional solutions.
            </p>
            <p>
              Our approach is built around understanding individual and organizational requirements, delivering structured support and
              maintaining a strong focus on quality, transparency and continuous improvement.
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="mt-8 flex flex-wrap gap-3">
            {FOCUS_AREAS.map((area) => (
              <span
                key={area.label}
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800 shadow-sm"
              >
                <area.icon className="size-4 text-[#3b6db3]" aria-hidden />
                {area.label}
              </span>
            ))}
          </FadeIn>
        </div>

        <FadeIn delay={0.1} x={30} y={0}>
          <ImageFrame src="/our-business/intro-visual.jpg" alt="Consultants understanding learner and organizational needs" />
        </FadeIn>
      </div>
    </PremiumSection>
  );
}
