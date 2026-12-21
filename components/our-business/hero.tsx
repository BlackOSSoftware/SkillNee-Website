import { ArrowRight, Award, Briefcase, GraduationCap } from 'lucide-react';
import { GlassBadge, HeroChip, PremiumHero } from '@/components/about-kit/premium-hero';
import { PremiumLink } from '@/components/about-kit/primitives';

export function OurBusinessHero() {
  return (
    <PremiumHero
      breadcrumb="Our Business"
      eyebrow="Our Business"
      title="Building Industry Skills. Supporting Businesses. *Creating Career Opportunities.*"
      description="SkillBee Solution brings professional training, industry-focused consultancy and career support together to help individuals strengthen their capabilities and help organizations access relevant expertise."
      note="Through structured learning programs, practical industry knowledge and professional guidance, we aim to create meaningful value for learners, candidates and business organizations."
      actions={
        <>
          <PremiumLink href="/services">
            Explore Our Services
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </PremiumLink>
          <PremiumLink href="/contact" variant="glass">
            Get in Touch
          </PremiumLink>
        </>
      }
      chips={
        <>
          <HeroChip icon={<GraduationCap className="size-4 text-[#8DB9F0]" aria-hidden />}>Training</HeroChip>
          <HeroChip icon={<Briefcase className="size-4 text-[#F5B69E]" aria-hidden />}>Consultancy</HeroChip>
          <HeroChip icon={<Award className="size-4 text-[#F5B69E]" aria-hidden />}>Career Support</HeroChip>
        </>
      }
      image={{ src: '/our-business/hero-visual.jpg', alt: 'SkillBee team delivering training, consultancy and career support' }}
      badge={{ title: 'SkillBee Solution', subtitle: 'Training · Consultancy · Career Support' }}
      topBadge={<GlassBadge icon={<Award className="size-4" aria-hidden />} title="CSV Certification" subtitle="Computer System Validation" />}
    />
  );
}
