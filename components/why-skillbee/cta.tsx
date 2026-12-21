import { ArrowRight, Phone } from 'lucide-react';
import { PremiumCta } from '@/components/about-kit/primitives';
import { PremiumLink } from '@/components/about-kit/primitives';

export function WhySkillBeeCta() {
  return (
    <PremiumCta
      title="Your Next *Chapter Starts* with SkillBee."
      description="Build relevant skills, learn from industry professionals and take the next step towards your professional goals with SkillBee."
      actions={
        <>
          <PremiumLink href="/courses">
            Explore Courses
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </PremiumLink>
          <PremiumLink href="/contact" variant="glass">
            <Phone className="size-4" aria-hidden />
            Get in Touch
          </PremiumLink>
        </>
      }
    />
  );
}
