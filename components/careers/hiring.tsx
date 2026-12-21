import { ArrowRight, Building2 } from 'lucide-react';
import { FadeIn, ImageFrame } from '@/components/about-kit/motion';
import { Kicker, PremiumLink, PremiumSection } from '@/components/about-kit/primitives';

export function HiringFromUs() {
  return (
    <PremiumSection tone="canvas" className="pt-0">
      <FadeIn>
        <div className="relative overflow-hidden rounded-[32px] border border-white bg-white/80 p-6 shadow-[0_40px_80px_-50px_rgb(15_23_42/0.5)] backdrop-blur-xl sm:p-10">
          <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-[#8DB9F0]/30 blur-3xl" aria-hidden />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <Kicker>
                <Building2 className="size-3" aria-hidden />
                For Organizations
              </Kicker>
              <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                Looking for <span className="bg-linear-to-r from-[#2f5f9e] via-[#4d5aa6] to-[#b5583a] bg-clip-text text-transparent">Skilled Professionals?</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                SkillBee also works with organizations looking to connect with relevant candidates and professional talent. If your organization
                has recruitment requirements, share your hiring needs with our team.
              </p>
              <div className="mt-8">
                <PremiumLink href="/hiring-from-us/">
                  Hire From SkillBee
                  <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
                </PremiumLink>
              </div>
            </div>
            <ImageFrame src="/careers/hiring-visual.jpg" alt="Organizations connecting with skilled professionals" />
          </div>
        </div>
      </FadeIn>
    </PremiumSection>
  );
}
