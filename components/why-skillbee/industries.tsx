import { Cpu, FlaskConical, HeartPulse, Stethoscope, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

interface Industry {
  name: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  glow: string;
}

const INDUSTRIES: Industry[] = [
  {
    name: 'Pharmaceuticals',
    description: 'Training and consultancy across drug development, manufacturing, quality assurance and regulatory functions.',
    icon: FlaskConical,
    gradient: 'from-[#8DB9F0] to-[#b3cdf4]',
    glow: 'rgb(14 165 233 / 0.18)',
  },
  {
    name: 'Clinical Research & Clinical Trials',
    description: 'Practical learning for clinical research associates, data managers and trial operations professionals.',
    icon: Stethoscope,
    gradient: 'from-[#F5B69E] to-[#f9d3c3]',
    glow: 'rgb(245 158 11 / 0.18)',
  },
  {
    name: 'Medical Device Industry',
    description: 'Industry-focused programs covering device regulations, quality systems and professional practices.',
    icon: HeartPulse,
    gradient: 'from-[#E9E8F8] to-[#F5B69E]',
    glow: 'rgb(16 185 129 / 0.18)',
  },
  {
    name: 'Information Technology',
    description: 'Technology training aligned with modern workplace requirements and professional growth.',
    icon: Cpu,
    gradient: 'from-[#E9E8F8] to-[#8DB9F0]',
    glow: 'rgb(139 92 246 / 0.18)',
  },
];

export function Industries() {
  return (
    <PremiumSection>
      <PremiumHeading
        align="center"
        eyebrow="Industry Expertise"
        title="Supporting *Multiple Professional Domains.*"
        description="Focused learning and consultancy across the industries that power modern healthcare and technology."
      />
      <Stagger className="mt-8 grid gap-6 sm:grid-cols-2">
        {INDUSTRIES.map((industry) => (
          <StaggerItem key={industry.name}>
            <SpotlightCard className="p-7 sm:p-8" glow={industry.glow}>
              <span className={`inline-flex size-14 items-center justify-center rounded-2xl bg-linear-to-br ${industry.gradient} text-[#16233f] shadow-[0_16px_30px_-12px_rgb(15_23_42/0.45)] transition-transform duration-500 group-hover/spot:-rotate-6 group-hover/spot:scale-110`}>
                <industry.icon className="size-7" aria-hidden />
              </span>
              <h3 className="mt-6 text-xl font-extrabold tracking-tight text-slate-950">{industry.name}</h3>
              <p className="mt-2.5 max-w-md text-sm leading-7 text-slate-600">{industry.description}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
