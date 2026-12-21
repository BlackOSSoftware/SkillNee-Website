import { Award, ClipboardCheck, Flame, HeartHandshake, MessagesSquare, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';
import { ABOUT_VALUES, type AboutValueIconName } from '@/lib/about';

const ICONS: Record<AboutValueIconName, LucideIcon> = {
  award: Award,
  shield: ShieldCheck,
  flame: Flame,
  heart: HeartHandshake,
  messages: MessagesSquare,
  clipboard: ClipboardCheck,
  users: Users,
};

const TONES = ['brand', 'accent', 'violet'] as const;

export function CoreValues() {
  return (
    <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {ABOUT_VALUES.map((value, i) => {
        const Icon = ICONS[value.icon];
        return (
          <StaggerItem key={value.title}>
            <SpotlightCard className="p-6" glow={i % 2 ? 'rgb(245 182 158 / 0.3)' : undefined}>
              <IconTile tone={TONES[i % TONES.length]}>
                <Icon className="size-5" aria-hidden />
              </IconTile>
              <h3 className="mt-4 text-base font-bold text-slate-950">{value.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-700">{value.description}</p>
            </SpotlightCard>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
