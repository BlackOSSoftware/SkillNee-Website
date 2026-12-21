import { BadgeCheck, Building2, MapPin, ShieldCheck, Users } from 'lucide-react';
import { FadeIn, Float, ImageFrame, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

const INFO_ITEMS = [
  { icon: BadgeCheck, label: 'Registration', value: 'Reg. No. INDO230821SE012926' },
  { icon: Building2, label: 'Affiliation', value: 'Life Sciences Sector Skills Council (SSC)' },
  { icon: MapPin, label: 'Presence', value: 'Hyderabad · Indore · Bangalore' },
];

export function OurStory() {
  return (
    <PremiumSection>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <PremiumHeading eyebrow="Our Story" title="A Learning Partner Focused on *Real-World Growth.*" />
          <FadeIn delay={0.1} className="mt-6 space-y-4 text-base leading-7 text-slate-600 sm:text-[17px] sm:leading-8">
            <p>
              SkillBee Solution was established in 2023 with a clear purpose: making professional learning more accessible,
              relevant and practical.
            </p>
            <p>
              We believe education becomes more valuable when it connects knowledge with real industry requirements. Our
              approach brings together experienced professionals, structured training and industry-focused guidance to help
              individuals strengthen their capabilities.
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="mt-8">
            <div className="relative overflow-hidden rounded-2xl border border-[#8DB9F0]/40 bg-linear-to-r from-[#E9E8F8] via-white to-[#fdeee8] p-5">
              <div className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-[#1592ca] to-[#7c3aed]" aria-hidden />
              <div className="flex items-start gap-4">
                <ShieldCheck className="mt-0.5 size-6 shrink-0 text-[#3b6db3]" aria-hidden />
                <div>
                  <p className="text-sm font-medium text-slate-500">Registered under the Registration Act, 1958, Government of India</p>
                  <p className="mt-1 text-sm font-bold tracking-wide text-slate-900">Registration Number INDO230821SE012926</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1} x={30} y={0}>
          <ImageFrame src="/why-skillbee/story-visual.jpg" alt="Students and mentors learning together in a training environment">
            <Float className="absolute -bottom-6 right-4 sm:right-8">
              <div className="rounded-2xl border border-white bg-white/90 px-5 py-4 shadow-[0_24px_48px_-20px_rgb(15_23_42/0.45)] backdrop-blur-xl">
                <p className="flex items-center gap-2 text-sm font-bold text-slate-900">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-linear-to-br from-[#8DB9F0] to-[#b3cdf4] text-[#16233f]">
                    <Users className="size-3.5" aria-hidden />
                  </span>
                  Since 2023
                </p>
                <p className="mt-1 text-xs text-slate-500">Serving learners across India</p>
              </div>
            </Float>
          </ImageFrame>
        </FadeIn>
      </div>

      <Stagger className="mt-10 grid gap-4 sm:grid-cols-3">
        {INFO_ITEMS.map((item) => (
          <StaggerItem key={item.label}>
            <SpotlightCard className="p-5">
              <div className="flex items-start gap-4">
                <IconTile className="size-11 rounded-xl">
                  <item.icon className="size-5" aria-hidden />
                </IconTile>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-400">{item.label}</p>
                  <p className="mt-1.5 text-sm font-semibold leading-6 text-slate-900">{item.value}</p>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
