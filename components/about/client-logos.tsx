import Image from 'next/image';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { ABOUT_CLIENTS } from '@/lib/about';

export function ClientLogos() {
  return (
    <PremiumSection>
      <PremiumHeading
        align="center"
        eyebrow="Our Network"
        title="Trusted by *Industry Leaders.*"
        description="Building professional connections across the pharmaceutical, life sciences and healthcare industries."
      />

      <Stagger as="ul" className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        {ABOUT_CLIENTS.map((client) => (
          <StaggerItem as="li" key={client.name}>
            <div className="flex h-16 w-36 items-center justify-center rounded-2xl border border-[#d8d5ee] bg-white px-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#8DB9F0] hover:shadow-[0_20px_40px_-24px_rgb(47_90_148/0.6)] sm:h-[72px] sm:w-44">
              <Image src={client.logo} alt={client.alt} width={700} height={300} className="h-8 w-auto max-w-full object-contain sm:h-9" />
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
