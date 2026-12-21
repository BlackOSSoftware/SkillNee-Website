import { BadgeCheck, CheckCircle2, Eye, Target } from 'lucide-react';
import { FadeIn, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { DarkBackdrop, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';

const MISSION_POINTS = [
  'Support pharmaceutical and clinical research organizations with professional consultancy.',
  'Help candidates develop practical, industry-relevant skills.',
  'Provide professional training aligned with industry expectations.',
  'Support organizations with HR consulting and recruitment solutions.',
  'Understand individual requirements and provide suitable solutions.',
  'Maintain a structured quality management approach aligned with ISO 9001:2015 guidelines.',
];

const VISION_TILES = [
  { label: 'Knowledge', desc: 'Practical expertise' },
  { label: 'Talent', desc: 'Skilled professionals' },
  { label: 'Opportunities', desc: 'Real career paths' },
];

export function MissionVision() {
  return (
    <PremiumSection>
      <PremiumHeading align="center" eyebrow="Direction" title="Our *Mission & Vision*" description="What drives us every day and where we are headed." />

      <div className="mt-8 grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <FadeIn x={-24} y={0}>
          <div className="relative h-full overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-7 shadow-[0_30px_60px_-40px_rgb(15_23_42/0.45)] sm:p-9">
            <div className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full bg-[#8DB9F0]/30 blur-3xl" aria-hidden />
            <div className="relative">
              <div className="flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#8DB9F0] to-[#b3cdf4] text-[#16233f] shadow-[0_14px_28px_-12px_rgb(70_110_180/0.8)]">
                  <Target className="size-7" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#3b6db3]">Why we exist</p>
                  <h3 className="text-2xl font-extrabold tracking-tight text-slate-950">Our Mission</h3>
                </div>
              </div>
              <p className="mt-6 text-[15px] leading-7 text-slate-600">
                To deliver industry-relevant training and professional consultancy through experienced specialists, practical knowledge and a
                quality-focused approach.
              </p>
              <p className="mt-6 text-sm font-bold text-slate-900">We aim to</p>
              <Stagger as="ul" className="mt-3 grid gap-3 sm:grid-cols-2">
                {MISSION_POINTS.map((point) => (
                  <StaggerItem
                    as="li"
                    key={point}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm leading-6 text-slate-600"
                  >
                    <CheckCircle2 className="mt-0.5 size-[18px] shrink-0 text-emerald-500" aria-hidden />
                    {point}
                  </StaggerItem>
                ))}
              </Stagger>
              <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3.5 py-1.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-100">
                <BadgeCheck className="size-3.5" aria-hidden />
                Structured quality practices aligned with ISO 9001:2015 guidelines.
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn x={24} y={0} delay={0.1}>
          <div className="nav-aurora relative flex h-full flex-col overflow-hidden rounded-[28px] p-7 text-white shadow-[0_40px_80px_-40px_rgb(30_58_138/0.9)] sm:p-9">
            <DarkBackdrop />
            <div className="relative flex flex-1 flex-col">
              <div className="flex items-center gap-4">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#F5B69E] to-[#f9d3c3] text-[#5b2a16] shadow-[0_14px_28px_-12px_rgb(214_120_84/0.6)]">
                  <Eye className="size-7" aria-hidden />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B69E]">Where we are headed</p>
                  <h3 className="text-2xl font-extrabold tracking-tight">Our Vision</h3>
                </div>
              </div>
              <p className="mt-6 flex-1 text-lg leading-8 text-white/80">
                To become a trusted professional learning and industry-support partner, connecting knowledge, talent and opportunities through
                continuous improvement and meaningful collaboration.
              </p>
              <Stagger className="mt-8 grid grid-cols-3 gap-2.5">
                {VISION_TILES.map((item) => (
                  <StaggerItem key={item.label}>
                    <div className="rounded-2xl border border-white/10 bg-white/[0.06] px-2 py-4 text-center backdrop-blur transition-colors duration-300 hover:bg-white/[0.12]">
                      <p className="text-sm font-bold">{item.label}</p>
                      <p className="mt-1 text-[11px] leading-4 text-white/60">{item.desc}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </FadeIn>
      </div>
    </PremiumSection>
  );
}
