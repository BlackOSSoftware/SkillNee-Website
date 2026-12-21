import { Award, BookOpen, Layers, Radio, ShieldCheck, Sparkles } from 'lucide-react';
import { HeroChip, PremiumHero } from '@/components/about-kit/premium-hero';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';

export function CoursesHero({ categoryCount }: { categoryCount: number }) {
  const stats = [
    { icon: Layers, value: String(categoryCount || '10+'), label: 'Course categories', tone: 'from-[#8DB9F0] to-[#b3cdf4] text-[#16233f]' },
    { icon: Radio, value: 'Live', label: 'Expert-led sessions', tone: 'from-[#F5B69E] to-[#f9d3c3] text-[#5b2a16]' },
    { icon: BookOpen, value: 'Recorded', label: 'Learn at your pace', tone: 'from-[#E9E8F8] to-[#cfd0f3] text-[#2b2f5c]' },
    { icon: Award, value: 'Certified', label: 'Industry certificates', tone: 'from-[#E9E8F8] to-[#F5B69E] text-[#16233f]' },
  ];

  return (
    <PremiumHero
      parent={null}
      breadcrumb="All Courses"
      eyebrow="SkillBee Courses"
      title="Industry-Ready Courses for *Your Next Career Move.*"
      description="Explore every SkillBee course — filter by category, level or type and start learning with practical, job-focused training."
      chips={
        <>
          <HeroChip icon={<ShieldCheck className="size-4 text-[#8DB9F0]" aria-hidden />}>ISO 9001:2015 certified</HeroChip>
          <HeroChip icon={<Sparkles className="size-4 text-[#F5B69E]" aria-hidden />}>Placement support</HeroChip>
        </>
      }
      aside={
        <Stagger className="grid grid-cols-2 gap-3 sm:gap-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label}>
              <div className="h-full rounded-2xl border border-white/15 bg-white/[0.07] p-4 backdrop-blur-xl transition-colors duration-300 hover:bg-white/[0.12] sm:p-5">
                <span className={`flex size-10 items-center justify-center rounded-xl bg-linear-to-br ${stat.tone}`}>
                  <stat.icon className="size-5" aria-hidden />
                </span>
                <p className="mt-3 text-xl font-extrabold text-white sm:text-2xl">{stat.value}</p>
                <p className="mt-0.5 text-xs text-white/70 sm:text-sm">{stat.label}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      }
    />
  );
}
