import { ArrowRight } from 'lucide-react';
import { PremiumCta, PremiumLink } from '@/components/about-kit/primitives';

export function CareerCta() {
  return (
    <PremiumCta
      title="Ready to Take the *Next Step* in Your Career?"
      description="Explore industry-focused training programs, develop practical skills and move closer to your professional goals with SkillBee Solution."
      actions={
        <>
          <PremiumLink href="/courses">
            Explore Courses
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </PremiumLink>
          <PremiumLink href="/form" variant="glass">
            Apply Now
          </PremiumLink>
        </>
      }
    />
  );
}
