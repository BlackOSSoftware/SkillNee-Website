import { ArrowRight, Phone } from 'lucide-react';
import { PremiumCta, PremiumLink } from '@/components/about-kit/primitives';

export function OurBusinessCta() {
  return (
    <PremiumCta
      title="Let's Build the *Next Opportunity* Together."
      description="Whether you are looking for professional training, industry consultancy or career-related support, SkillBee is ready to understand your requirements and help you take the next step."
      actions={
        <>
          <PremiumLink href="/contact">
            <Phone className="size-4" aria-hidden />
            Get in Touch
          </PremiumLink>
          <PremiumLink href="/courses" variant="glass">
            Explore Our Courses
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </PremiumLink>
        </>
      }
    />
  );
}
