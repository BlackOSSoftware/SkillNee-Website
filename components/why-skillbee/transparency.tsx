import { Handshake, MessagesSquare, ShieldCheck } from 'lucide-react';
import { FadeIn, ImageFrame, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { Kicker, PremiumSection } from '@/components/about-kit/primitives';

const PILLARS = [
  { icon: ShieldCheck, title: 'Transparency', text: 'Open communication about what we offer, how we work and what to expect.' },
  { icon: MessagesSquare, title: 'Consistency', text: 'Reliable processes and dependable follow-through in every engagement.' },
  { icon: Handshake, title: 'Mutual Respect', text: 'Every learner, candidate and organization treated as a valued partner.' },
];

export function Transparency() {
  return (
    <PremiumSection tone="dark">
      <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
        <FadeIn x={-30} y={0}>
          <ImageFrame tone="dark" src="/why-skillbee/transparency-visual.jpg" alt="Professionals building trust through transparent collaboration" />
        </FadeIn>

        <div>
          <FadeIn>
            <Kicker tone="dark">Our Approach</Kicker>
          </FadeIn>
          <h2 className="mt-5 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
            Built on Trust. <span className="bg-linear-to-r from-[#8DB9F0] via-[#E9E8F8] to-[#F5B69E] bg-clip-text text-transparent">Strengthened by Collaboration.</span>
          </h2>
          <FadeIn delay={0.1} className="mt-6 space-y-4 text-base leading-7 text-white/70 sm:text-[17px] sm:leading-8">
            <p>
              We believe successful professional relationships are built through transparency, consistency, mutual respect and integrity.
            </p>
            <p>
              Our specialists work closely with learners and organizations to understand their requirements, share relevant expertise and
              deliver solutions aligned with agreed objectives.
            </p>
          </FadeIn>

          <Stagger className="mt-9 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((pillar) => (
              <StaggerItem key={pillar.title}>
                <div className="group h-full rounded-2xl border border-white/10 bg-white/[0.05] p-5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:border-[#8DB9F0]/30 hover:bg-white/[0.09]">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-white/10 text-[#8DB9F0] transition-transform duration-500 group-hover:scale-110">
                    <pillar.icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="mt-4 text-sm font-bold text-white">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-white/60">{pillar.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </PremiumSection>
  );
}
