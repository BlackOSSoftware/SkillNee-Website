import { ArrowRight, BadgeCheck, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { GlassBadge, HeroChip, PremiumHero } from '@/components/about-kit/premium-hero';
import { PremiumLink } from '@/components/about-kit/primitives';

export function AboutHero() {
  return (
    <PremiumHero
      breadcrumb="About Us"
      eyebrow="About SkillBee Solution"
      title="Empowering People. Connecting Talent. *Building Better Careers.*"
      description="SkillBee Solution is a professional training, consultancy and career development organization focused on empowering individuals and supporting businesses across the pharmaceutical, clinical research and medical device industries."
      actions={
        <>
          <PremiumLink href="/services">
            Explore Our Services
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </PremiumLink>
          <PremiumLink href="/contact" variant="glass">
            <Phone className="size-4" aria-hidden />
            Contact Us
          </PremiumLink>
        </>
      }
      chips={
        <>
          <HeroChip icon={<ShieldCheck className="size-4 text-[#8DB9F0]" aria-hidden />}>Registered since 2023</HeroChip>
          <HeroChip icon={<MapPin className="size-4 text-[#F5B69E]" aria-hidden />}>Hyderabad · Indore · Bangalore</HeroChip>
        </>
      }
      image={{ src: '/about/team-collaboration.jpg', alt: 'SkillBee team of professionals collaborating' }}
      badge={{ title: 'Est. 2023', subtitle: 'Established in India' }}
      topBadge={<GlassBadge icon={<BadgeCheck className="size-4" aria-hidden />} title="Life Sciences SSC" subtitle="Affiliated organization" />}
    />
  );
}
