import { GraduationCap, MapPin } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container } from '@/components/ui/section';

export function TestimonialHero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-brand/20 blur-3xl" aria-hidden />
      <div className="pointer-events-none absolute -bottom-40 -left-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" aria-hidden />

      <Container className="relative py-16 sm:py-20 lg:py-24">
        <Reveal>
          <nav aria-label="Breadcrumb" className="text-xs text-white/50">
            <a href="/" className="transition-colors hover:text-white">Home</a>
            <span className="mx-2" aria-hidden>/</span>
            <span className="text-white/80">Testimonial</span>
          </nav>
          <p className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-brand-soft">
            <span className="h-px w-8 bg-brand-soft/70" aria-hidden />
            Student &amp; Customer Experiences
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl">
            Real Experiences. Genuine Feedback. Meaningful Learning.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-7 text-white/70 sm:text-lg sm:leading-8">
            Discover what students and customers say about their experiences with SkillBee. From
            industry-focused training to professional guidance, their feedback reflects the
            learning experiences and relationships we work hard to build.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/85 backdrop-blur-sm">
              <GraduationCap className="size-4 text-brand-soft" aria-hidden />
              SkillBee Student Reviews
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/85 backdrop-blur-sm">
              <MapPin className="size-4 text-brand-soft" aria-hidden />
              Google Reviews
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
