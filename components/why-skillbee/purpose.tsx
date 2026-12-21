import { Compass, Handshake, LineChart } from 'lucide-react';
import { FadeIn, ImageFrame, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

const PILLARS = [
  { icon: Compass, title: 'Understand first', text: 'We start by understanding the needs of learners and organizations before recommending any solution.' },
  { icon: Handshake, title: 'Connect with relevance', text: 'We connect people with relevant training, industry guidance and professional support.' },
  { icon: LineChart, title: 'Grow together', text: 'We focus on meaningful learning experiences and long-term relationships built on trust.' },
];

export function OurPurpose() {
  return (
    <PremiumSection tone="surface">
      <div className="grid items-center gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
        <FadeIn x={-30} y={0} className="order-2 lg:order-1">
          <ImageFrame src="/why-skillbee/purpose-visual.jpg" alt="A professional planning meaningful career impact and direction" />
        </FadeIn>

        <div className="order-1 lg:order-2">
          <PremiumHeading eyebrow="Our Purpose" title="Knowledge That Moves *Careers Forward.*" />
          <FadeIn delay={0.1} className="mt-6 space-y-4 text-base leading-7 text-slate-600 sm:text-[17px] sm:leading-8">
            <p>Our purpose is to help individuals build the knowledge, confidence and practical expertise required to grow professionally.</p>
            <p>
              We work to understand the needs of learners and organizations, then connect them with relevant training, industry
              guidance and professional support.
            </p>
            <p>Our focus is on creating meaningful learning experiences and long-term relationships built on trust, quality and mutual growth.</p>
          </FadeIn>
        </div>
      </div>

      <Stagger className="mt-8 grid gap-5 md:grid-cols-3">
        {PILLARS.map((pillar, i) => (
          <StaggerItem key={pillar.title}>
            <SpotlightCard className="p-6">
              <div className="flex items-center justify-between">
                <IconTile>
                  <pillar.icon className="size-5" aria-hidden />
                </IconTile>
                <span className="bg-linear-to-b from-slate-200 to-transparent bg-clip-text text-5xl font-black text-transparent">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{pillar.text}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
