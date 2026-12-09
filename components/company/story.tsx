import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';

export function CompanyStory() {
  return (
    <Section>
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <SectionHeading
            eyebrow="Our Story"
            title="Built on Industry Experience, Focused on People."
          />
          <div className="mt-6 space-y-4 text-base leading-7 text-ink-muted">
            <p>
              SkillBee Solution was founded with a simple observation — skilled professionals are
              everywhere, but structured, industry-relevant learning opportunities are not always
              easy to find.
            </p>
            <p>
              Working closely with pharmaceutical, clinical research and medical device
              organizations, we saw how quickly domain knowledge, compliance awareness and practical
              hands-on experience can change a career trajectory.
            </p>
            <p>
              Today, SkillBee Solution operates across three connected areas — professional
              training, industry consultancy and career support — so that learners, candidates and
              businesses all work from the same standard of quality.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl border border-line/70 shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/our-business/intro-visual.svg"
                alt="Abstract illustration of SkillBee's learner-first approach"
                width={800}
                height={600}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
