import { ArrowRight } from 'lucide-react';
import { PremiumCta, PremiumLink } from '@/components/about-kit/primitives';

export function CompanyCta() {
  return (
    <PremiumCta
      title="Ready to Build Skills That *Move Your Career Forward?*"
      description="Explore our training programs, consultancy services or career support — or reach out and tell us what you need."
      actions={
        <>
          <PremiumLink href="/services">
            View Services
            <ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" aria-hidden />
          </PremiumLink>
          <PremiumLink href="/contact" variant="glass">
            Contact Us
          </PremiumLink>
        </>
      }
    />
  );
}
