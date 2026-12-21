import { BookOpenCheck, Lightbulb, TrendingUp } from 'lucide-react';
import { FadeIn, Float, ImageFrame, Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';

const benefits = [
  {
    icon: BookOpenCheck,
    tone: 'brand' as const,
    title: 'Real Industrial Knowledge',
    description: 'Understand professional workflows and practical industry requirements.',
  },
  {
    icon: Lightbulb,
    tone: 'accent' as const,
    title: 'Better Understanding',
    description: 'Live projects help students connect theoretical concepts with practical applications.',
  },
  {
    icon: TrendingUp,
    tone: 'violet' as const,
    title: 'Learn Current Projects',
    description: 'Gain exposure to ongoing project activities and industry practices while learning.',
  },
];

export function LiveProjects() {
  return (
    <PremiumSection tone="surface">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
        <FadeIn x={-30} y={0}>
          <ImageFrame src="/about/live-projects.jpg" alt="Students and professionals working together on live projects">
            <Float className="absolute -bottom-5 right-4 sm:right-8">
              <div className="rounded-2xl bg-linear-to-r from-[#8DB9F0] to-[#F5B69E] px-5 py-3.5 text-[#16233f] shadow-[0_24px_48px_-20px_rgb(15_23_42/0.5)]">
                <p className="text-xl font-extrabold">Live</p>
                <p className="text-xs font-semibold text-[#16233f]/80">Industry projects</p>
              </div>
            </Float>
          </ImageFrame>
        </FadeIn>

        <div>
          <PremiumHeading
            eyebrow="Live Projects"
            title="Learn *Beyond the Classroom.*"
            description="Our courses are designed to connect learning with practical industry experience through live projects and real-world assignments."
          />
          <Stagger className="mt-6 space-y-3">
            {benefits.map((benefit) => (
              <StaggerItem key={benefit.title}>
                <div className="group/spot flex items-start gap-4 rounded-2xl border border-transparent p-3 transition-colors duration-300 hover:border-[#8DB9F0]/40 hover:bg-white">
                  <IconTile tone={benefit.tone}>
                    <benefit.icon className="size-5" aria-hidden />
                  </IconTile>
                  <div>
                    <h3 className="font-bold text-slate-950">{benefit.title}</h3>
                    <p className="mt-1 text-sm leading-6 text-slate-700">{benefit.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </PremiumSection>
  );
}
