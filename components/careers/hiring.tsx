import { ArrowRight, Building2 } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { ButtonLink } from '@/components/ui/button';
import { Container, Eyebrow, Section } from '@/components/ui/section';

export function HiringFromUs() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line/70 bg-gradient-to-br from-surface-2/70 to-surface shadow-card">
            <div className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <Eyebrow>
                  <span className="inline-flex items-center gap-2">
                    <Building2 className="size-4" aria-hidden />
                    For Organizations
                  </span>
                </Eyebrow>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  Looking for Skilled Professionals?
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-ink-muted">
                  SkillBee also works with organizations looking to connect with relevant
                  candidates and professional talent. If your organization has recruitment
                  requirements, share your hiring needs with our team.
                </p>
                <div className="mt-7">
                  <ButtonLink href="/hiring-from-us/" size="lg">
                    Hire From SkillBee
                    <ArrowRight className="size-4" aria-hidden />
                  </ButtonLink>
                </div>
              </div>

              <div className="relative">
                <div className="overflow-hidden rounded-2xl border border-line/70 shadow-card">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/careers/hiring-visual.svg"
                    alt="Abstract illustration of organizations connecting with skilled professionals"
                    width={800}
                    height={500}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
