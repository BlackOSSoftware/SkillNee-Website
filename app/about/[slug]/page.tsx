import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/section';
import { Card } from '@/components/ui/card';

const PAGES: Record<string, { title: string; description: string; sections: { heading: string; body: string[] }[] }> = {
  company: {
    title: 'Company',
    description: 'Learn more about the SkillBee company.',
    sections: [
      {
        heading: 'Who we are',
        body: [
          'SkillBee is a learning platform helping students and professionals build practical, in-demand skills.',
          'We believe quality education should be accessible, structured and career-focused.',
        ],
      },
      {
        heading: 'Our mission',
        body: [
          'To make skill-based learning simple, affordable and effective for everyone.',
        ],
      },
    ],
  },
};

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return Object.keys(PAGES).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) return { title: 'About' };
  return { title: page.title, description: page.description };
}

export default async function AboutSubPage({ params }: { params: Params }) {
  const { slug } = await params;
  const page = PAGES[slug];
  if (!page) notFound();

  return (
    <>
      <PageHeader
        title={page.title}
        description={page.description}
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'About Us', href: '/about' },
          { label: page.title },
        ]}
      />
      <Section>
        <Container className="max-w-3xl space-y-6">
          {page.sections.map((section) => (
            <Card key={section.heading} className="p-6">
              <h2 className="text-lg font-semibold text-ink">{section.heading}</h2>
              <div className="mt-3 space-y-3">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-sm leading-7 text-ink-muted">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Card>
          ))}
        </Container>
      </Section>
    </>
  );
}
