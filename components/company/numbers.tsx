import { CompanyStats } from '@/components/why-skillbee/company-stats';
import { FadeIn } from '@/components/about-kit/motion';
import { PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';

export function CompanyNumbers() {
  return (
    <PremiumSection tone="dark">
      <PremiumHeading
        align="center"
        tone="dark"
        eyebrow="By The Numbers"
        title="Real People. *Real Outcomes.*"
        description="Every figure below reflects actual learners, placements and programs delivered through SkillBee Solution."
      />
      <FadeIn delay={0.15} className="mt-8">
        <CompanyStats />
      </FadeIn>
    </PremiumSection>
  );
}
