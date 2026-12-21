import { GraduationCap, MapPin, Quote, Star } from 'lucide-react';
import { FadeIn, Float } from '@/components/about-kit/motion';
import { PremiumHero, HeroChip } from '@/components/about-kit/premium-hero';

export function TestimonialHero() {
  return (
    <PremiumHero
      breadcrumb="Testimonial"
      eyebrow="Student & Customer Experiences"
      title="Real Experiences. Genuine Feedback. *Meaningful Learning.*"
      description="Discover what students and customers say about their experiences with SkillBee. From industry-focused training to professional guidance, their feedback reflects the learning experiences and relationships we work hard to build."
      chips={
        <>
          <HeroChip icon={<GraduationCap className="size-4 text-[#8DB9F0]" aria-hidden />}>SkillBee Student Reviews</HeroChip>
          <HeroChip icon={<MapPin className="size-4 text-[#F5B69E]" aria-hidden />}>Google Reviews</HeroChip>
        </>
      }
      aside={
        <FadeIn y={0} scale={0.94} className="relative mx-auto w-full max-w-md">
          <div className="pointer-events-none absolute -inset-6 rounded-[40px] bg-linear-to-br from-[#8DB9F0]/30 via-[#E9E8F8]/10 to-[#F5B69E]/25 blur-3xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-white/[0.06] p-8 shadow-[0_50px_100px_-40px_rgb(0_0_0/0.8)] backdrop-blur-2xl">
            <Quote className="size-10 text-[#8DB9F0]/60" aria-hidden />
            <p className="mt-5 text-xl font-semibold leading-relaxed text-white">
              &ldquo;Great experience to learn with SkillBee. Well structured and practical.&rdquo;
            </p>
            <div className="mt-6 flex items-center gap-1" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-amber-400 text-amber-400" aria-hidden />
              ))}
            </div>
          </div>
          <Float className="absolute -bottom-6 -left-4 sm:-left-8" delay={0.6}>
            <div className="rounded-2xl border border-white/15 bg-slate-950/60 px-5 py-3.5 backdrop-blur-xl">
              <p className="text-sm font-bold text-white">Verified feedback</p>
              <p className="text-[11px] text-white/60">Student and Google reviews</p>
            </div>
          </Float>
        </FadeIn>
      }
    />
  );
}
