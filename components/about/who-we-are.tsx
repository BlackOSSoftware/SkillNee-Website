import { Award, Building2, MapPin, Target } from 'lucide-react';
import { FadeIn, Float, ImageFrame, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { DarkBackdrop, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';

const branches = ['Hyderabad', 'Indore', 'Bangalore'];

export function WhoWeAre() {
  return (
    <PremiumSection>
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.9fr] lg:gap-12">
        <div>
          <PremiumHeading eyebrow="Who We Are" title="A Team Making *Quality Education* Accessible." />
          <FadeIn delay={0.1} className="mt-5 space-y-4 text-base leading-7 text-slate-700">
            <p>
              We at SkillBee Solution are a team of passionate entrepreneurs who believe that everyone should have access to quality education.
              Established in 2023, our goal is to make professional learning more affordable and accessible.
            </p>
            <p>
              SkillBee Solution is registered under the Registration Act, 1958 with the Government of India, Registration Number
              INDO230821SE012926, and is affiliated with the Life Sciences Sector Skills Council (SSC).
            </p>
            <p>
              We were inspired to start our company after witnessing the challenges people face while accessing quality education. We wanted to
              create a better learning experience that makes professional knowledge, practical training and career opportunities more accessible.
            </p>
          </FadeIn>
          <Stagger as="ul" className="mt-6 flex flex-wrap gap-2.5">
            {branches.map((city) => (
              <StaggerItem as="li" key={city}>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8DB9F0]/50 bg-white px-3.5 py-1.5 text-sm font-semibold text-slate-800 shadow-sm">
                  <MapPin className="size-3.5 text-[#2f5a94]" aria-hidden />
                  {city}
                </span>
              </StaggerItem>
            ))}
          </Stagger>
        </div>

        <FadeIn delay={0.1} x={30} y={0}>
          <ImageFrame src="/about/lab-training.jpg" alt="Professional laboratory training environment">
            <Float className="absolute -bottom-6 left-4 right-4 sm:left-6 sm:right-auto sm:w-80">
              <div className="flex items-center gap-3 rounded-2xl border border-white bg-white/95 p-4 shadow-[0_24px_48px_-20px_rgb(15_23_42/0.45)] backdrop-blur-xl">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#8DB9F0] to-[#b3cdf4] text-[#16233f]">
                  <Award className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-900">Registered Organization</p>
                  <p className="text-xs leading-5 text-slate-600">Reg. No. INDO230821SE012926 · Life Sciences SSC</p>
                </div>
              </div>
            </Float>
          </ImageFrame>
        </FadeIn>
      </div>
    </PremiumSection>
  );
}

export function OurAim() {
  return (
    <PremiumSection tone="surface">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <FadeIn x={-24} y={0}>
          <div className="relative">
            <div className="nav-aurora relative overflow-hidden rounded-[28px] p-7 text-white shadow-[0_40px_80px_-40px_rgb(30_58_138/0.9)] sm:p-9">
              <DarkBackdrop />
              <div className="relative">
                <span className="flex size-14 items-center justify-center rounded-2xl bg-linear-to-br from-[#F5B69E] to-[#f9d3c3] text-[#5b2a16]">
                  <Target className="size-7" aria-hidden />
                </span>
                <p className="mt-5 text-2xl font-bold leading-snug sm:text-3xl">
                  Connecting the Right Candidates with the{' '}
                  <span className="bg-linear-to-r from-[#8DB9F0] via-[#E9E8F8] to-[#F5B69E] bg-clip-text text-transparent">Right Companies.</span>
                </p>
              </div>
            </div>
            <Float className="absolute -right-3 -top-4 hidden sm:block" distance={6}>
              <p className="flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-4 py-2.5 text-xs font-bold text-slate-900 shadow-xl">
                <Building2 className="size-4 text-[#2f5a94]" aria-hidden />
                Talent · Training · Consultancy
              </p>
            </Float>
          </div>
        </FadeIn>
        <div>
          <PremiumHeading eyebrow="Our Aim" title="Building *Meaningful* Professional Relationships." />
          <FadeIn delay={0.1}>
            <p className="mt-4 text-base leading-7 text-slate-700 sm:text-[17px] sm:leading-8">
              Our aim is to connect skilled candidates with suitable industry opportunities. We strive to support every candidate in their
              professional journey while helping industries find capable talent. Our focus is on building meaningful relationships, delivering
              value and creating positive experiences for our clients and candidates.
            </p>
          </FadeIn>
        </div>
      </div>
    </PremiumSection>
  );
}
