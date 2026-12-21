import { ArrowRight, Briefcase, GraduationCap, LineChart } from 'lucide-react';
import { GlassBadge, HeroChip, PremiumHero } from '@/components/about-kit/premium-hero';
import { PremiumLink } from '@/components/about-kit/primitives';

export function CompanyHero() {
  return (
    <PremiumHero
      breadcrumb="Company"
      eyebrow="The Company"
      title="Learning, Industry Expertise and *Career Growth* Under One Roof."
      description="We are a professional training and consultancy organization helping individuals and businesses across pharmaceutical, clinical research and medical device industries."
      note="From structured certification programs to hands-on industry consultancy and placement support, our work is guided by practical knowledge, quality and long-term outcomes."
      actions={
        <>
          <PremiumLink href="/about/our-business">
            Explore Our Business
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </PremiumLink>
          <PremiumLink href="/contact" variant="glass">
            Talk to Our Team
          </PremiumLink>
        </>
      }
      chips={
        <>
          <HeroChip icon={<GraduationCap className="size-4 text-[#8DB9F0]" aria-hidden />}>Training</HeroChip>
          <HeroChip icon={<LineChart className="size-4 text-[#F5B69E]" aria-hidden />}>Consultancy</HeroChip>
          <HeroChip icon={<Briefcase className="size-4 text-[#F5B69E]" aria-hidden />}>Career Support</HeroChip>
        </>
      }
      image={{ src: '/company/hero-visual.jpg', alt: "SkillBee's learning, consultancy and career support team at work" }}
      badge={{ title: 'SkillBee Solution', subtitle: 'Training · Consultancy · Career Support' }}
      topBadge={<GlassBadge icon={<LineChart className="size-4" aria-hidden />} title="Three connected pillars" subtitle="One standard of quality" />}
    />
  );
}
