import { ArrowDown, ArrowRight, Sparkles, TrendingUp, Users } from 'lucide-react';
import { GlassBadge, HeroChip, PremiumHero } from '@/components/about-kit/premium-hero';
import { PremiumLink } from '@/components/about-kit/primitives';

export function CareersHero() {
  return (
    <PremiumHero
      breadcrumb="Careers"
      eyebrow="Careers at SkillBee"
      title="Build Your Career. Share Your Expertise. *Make an Impact.*"
      description="At SkillBee Solution, we believe professional growth begins with the right people. We welcome passionate individuals who bring knowledge, dedication and a willingness to contribute to professional learning and industry development."
      note="Explore our current opportunities and become part of a team focused on training, industry expertise and meaningful career connections."
      actions={
        <>
          <PremiumLink href="#open-positions">
            Explore Open Positions
            <ArrowDown className="size-4 transition-transform group-hover/btn:translate-y-0.5" aria-hidden />
          </PremiumLink>
          <PremiumLink href="/hiring-from-us/" variant="glass">
            Hiring from SkillBee?
            <ArrowRight className="size-4" aria-hidden />
          </PremiumLink>
        </>
      }
      chips={
        <>
          <HeroChip icon={<Sparkles className="size-4 text-[#8DB9F0]" aria-hidden />}>Growth-minded team</HeroChip>
          <HeroChip icon={<Users className="size-4 text-[#F5B69E]" aria-hidden />}>Collaborative culture</HeroChip>
        </>
      }
      image={{ src: '/careers/hero-visual.jpg', alt: 'A growing professional team at SkillBee' }}
      badge={{ title: 'Grow with SkillBee', subtitle: 'Opportunities in training & HR' }}
      topBadge={<GlassBadge icon={<TrendingUp className="size-4" aria-hidden />} title="Open roles" subtitle="Training & Human Resources" />}
    />
  );
}
