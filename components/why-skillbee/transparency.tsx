import { Reveal } from '@/components/motion/reveal';
import { Container, Section } from '@/components/ui/section';
import { Handshake, MessagesSquare, ShieldCheck } from 'lucide-react';

const PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Transparency',
    text: 'Open communication about what we offer, how we work and what to expect.',
  },
  {
    icon: MessagesSquare,
    title: 'Consistency',
    text: 'Reliable processes and dependable follow-through in every engagement.',
  },
  {
    icon: Handshake,
    title: 'Mutual Respect',
    text: 'Every learner, candidate and organization treated as a valued partner.',
  },
];

export function Transparency() {
  return (
    <Section className="bg-navy text-white">
      <Container className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-pop">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/why-skillbee/transparency-visual.svg"
                alt="Abstract illustration of trust, transparency and collaboration"
                width={1200}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-soft">
              <span className="h-px w-8 bg-brand-soft/70" aria-hidden />
              Our Approach
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              Built on Trust. Strengthened by Collaboration.
            </h2>
            <div className="mt-5 space-y-4 text-base leading-7 text-white/70">
              <p>
                We believe successful professional relationships are built through transparency,
                consistency, mutual respect and integrity.
              </p>
              <p>
                Our specialists work closely with learners and organizations to understand their
                requirements, share relevant expertise and deliver solutions aligned with agreed
                objectives.
              </p>
              <p>
                We focus on meaningful partnerships, responsible communication and long-term
                professional growth.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {PILLARS.map((pillar, i) => (
              <Reveal key={pillar.title} delay={0.08 * (i + 1)}>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <pillar.icon className="size-6 text-brand-soft" aria-hidden />
                  <h3 className="mt-3 text-sm font-semibold text-white">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs leading-5 text-white/60">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
