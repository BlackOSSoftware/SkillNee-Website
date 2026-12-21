import { Award, Briefcase, Compass, Gem, HeartHandshake, MessagesSquare, ShieldCheck, Sparkles, UserCheck, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

interface Item {
  title: string;
  description: string;
  icon: LucideIcon;
}

const DIFFERENCE: Item[] = [
  { title: 'Industry-Focused Learning', description: 'Training designed around relevant professional and industry requirements.', icon: Compass },
  { title: 'Experienced Professionals', description: 'Guidance and knowledge from people with practical industry experience.', icon: UserCheck },
  { title: 'Practical Skill Development', description: 'Learning that helps candidates understand how professional work is performed.', icon: Sparkles },
  { title: 'Career Development Support', description: 'Structured guidance to help candidates prepare for professional opportunities.', icon: Briefcase },
  { title: 'Personalized Approach', description: 'Understanding individual and organizational requirements before recommending solutions.', icon: HeartHandshake },
  { title: 'Quality-Driven Delivery', description: 'A commitment to professional standards, clear communication and continuous improvement.', icon: Award },
];

const VALUES: Item[] = [
  { title: 'Excellence', description: 'We aim to deliver quality work, maintain high standards and remain committed to continuous improvement.', icon: Gem },
  { title: 'Integrity', description: 'We value honesty, transparency and ethical decision-making in every professional relationship.', icon: ShieldCheck },
  { title: 'Passion', description: 'We bring enthusiasm and dedication to helping learners and organizations achieve their objectives.', icon: Sparkles },
  { title: 'Respect', description: 'We respect individual perspectives, diversity and the unique requirements of every client and candidate.', icon: HeartHandshake },
  { title: 'Clarity', description: 'We believe in clear communication, realistic expectations and transparent collaboration.', icon: MessagesSquare },
  { title: 'Accountability', description: 'We take responsibility for our decisions, actions and commitments.', icon: UserCheck },
  { title: 'Community', description: 'We believe in supporting one another, building meaningful professional relationships and contributing positively to the communities around us.', icon: Award },
];

export function Difference() {
  return (
    <PremiumSection tone="surface">
      <PremiumHeading
        align="center"
        eyebrow="The SkillBee Difference"
        title="What Makes *SkillBee Different?*"
        description="Six principles that shape every training program, consultancy engagement and career conversation."
      />
      <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {DIFFERENCE.map((item) => (
          <StaggerItem key={item.title}>
            <SpotlightCard className="p-7">
              <IconTile>
                <item.icon className="size-5" aria-hidden />
              </IconTile>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}

export function CoreValues() {
  return (
    <PremiumSection>
      <PremiumHeading align="center" eyebrow="Our Core Values" title="The Principles Behind *Everything We Do.*" />
      <Stagger className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map((value) => (
          <StaggerItem key={value.title}>
            <SpotlightCard className="p-6" glow="rgb(245 158 11 / 0.18)">
              <IconTile tone="accent" className="size-10 rounded-xl">
                <value.icon className="size-[18px]" aria-hidden />
              </IconTile>
              <h3 className="mt-5 text-base font-bold text-slate-900">{value.title}</h3>
              <p className="mt-2 text-xs leading-5 text-slate-600">{value.description}</p>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
