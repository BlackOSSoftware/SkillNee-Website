import { ArrowRight, BadgeCheck, CalendarDays, MapPin, Phone } from 'lucide-react';
import { GlassBadge, HeroChip, PremiumHero } from '@/components/about-kit/premium-hero';
import { PremiumLink } from '@/components/about-kit/primitives';

export function WhySkillBeeHero() {
  return (
    <PremiumHero
      breadcrumb="Why SkillBee"
      eyebrow="Why SkillBee"
      title="Building Skills. Creating Opportunities. *Empowering Futures.*"
      description="SkillBee brings professional education, industry expertise and career-focused learning together to help individuals develop practical skills and prepare for meaningful professional opportunities."
      note="From industry-oriented training to professional consultancy, we focus on delivering knowledge that creates real value for individuals and organizations."
      actions={
        <>
          <PremiumLink href="/courses">
            Explore Our Courses
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </PremiumLink>
          <PremiumLink href="/contact" variant="glass">
            <Phone className="size-4" aria-hidden />
            Contact Our Team
          </PremiumLink>
        </>
      }
      chips={
        <>
          <HeroChip icon={<CalendarDays className="size-4 text-[#8DB9F0]" aria-hidden />}>Since 2023</HeroChip>
          <HeroChip icon={<MapPin className="size-4 text-[#F5B69E]" aria-hidden />}>Hyderabad · Indore · Bangalore</HeroChip>
        </>
      }
      image={{ src: '/why-skillbee/hero-visual.jpg', alt: 'Professionals collaborating and growing their careers together' }}
      badge={{ title: 'SkillBee Solution', subtitle: 'Professional learning, made practical' }}
      topBadge={<GlassBadge icon={<BadgeCheck className="size-4" aria-hidden />} title="ISO 9001:2015" subtitle="Quality-aligned practices" />}
    />
  );
}
