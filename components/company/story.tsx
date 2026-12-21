import { ArrowUpRight, Briefcase, GraduationCap, Handshake, Rocket } from 'lucide-react';
import { FadeIn, ImageFrame, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';

const FOCUS_AREAS = [
  { icon: GraduationCap, label: 'Professional Training' },
  { icon: Handshake, label: 'Industry Consultancy' },
  { icon: Rocket, label: 'Career Support' },
];

export function CompanyStory() {
  return (
    <PremiumSection>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <PremiumHeading eyebrow="Our Story" title="Built on *Industry Experience,* Focused on People." />
          <FadeIn delay={0.1} className="mt-6 space-y-4 text-base leading-7 text-slate-600 sm:text-[17px] sm:leading-8">
            <p>
              SkillBee Solution was founded with a simple observation — skilled professionals are everywhere, but structured,
              industry-relevant learning opportunities are not always easy to find.
            </p>
            <p>
              Working closely with pharmaceutical, clinical research and medical device organizations, we saw how quickly domain knowledge,
              compliance awareness and practical hands-on experience can change a career trajectory.
            </p>
            <p>
              Today, SkillBee Solution operates across three connected areas — professional training, industry consultancy and career support —
              so that learners, candidates and businesses all work from the same standard of quality.
            </p>
          </FadeIn>
          <Stagger as="ul" className="mt-8 flex flex-wrap gap-3">
            {FOCUS_AREAS.map((area) => (
              <StaggerItem as="li" key={area.label}>
                <span className="group inline-flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#8DB9F0] hover:shadow-[0_12px_24px_-14px_rgb(70_110_180/0.5)]">
                  <span className="flex size-6 items-center justify-center rounded-full bg-linear-to-br from-[#8DB9F0] to-[#F5B69E] text-[#16233f]">
                    <area.icon className="size-3.5" aria-hidden />
                  </span>
                  {area.label}
                  <ArrowUpRight className="size-3.5 text-slate-400 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#3b6db3]" aria-hidden />
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <FadeIn delay={0.1} x={30} y={0}>
          <ImageFrame src="/company/story-visual.jpg" alt="SkillBee's learner-first consulting approach in action">
            <div className="pointer-events-none absolute -left-5 -top-5 hidden rounded-2xl border border-white bg-white/90 p-3 shadow-xl backdrop-blur sm:block">
              <Briefcase className="size-5 text-[#3b6db3]" aria-hidden />
            </div>
          </ImageFrame>
        </FadeIn>
      </div>
    </PremiumSection>
  );
}
