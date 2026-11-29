import type { Metadata } from 'next';
import { TestimonialHero } from '@/components/testimonial-page/hero';
import { FeedBrowser } from '@/components/testimonial-page/feed-browser';
import { getTestimonialsFeed } from '@/lib/testimonial-feed';

export const metadata: Metadata = {
  title: 'Student Reviews & Google Reviews | SkillBee Solution',
  description:
    "Read genuine student feedback and Google reviews about SkillBee Solution's professional training, learning experience and industry-focused programs.",
  alternates: { canonical: '/about/testimonial' },
  openGraph: {
    title: 'Student Reviews & Google Reviews | SkillBee Solution',
    description:
      "Genuine student feedback and Google reviews about SkillBee Solution's professional training programs.",
    url: '/about/testimonial',
    type: 'website',
  },
};

export const revalidate = 300;

export default async function TestimonialPage() {
  const initial = await getTestimonialsFeed({ source: 'all', page: 1, limit: 12 });

  return (
    <>
      <TestimonialHero />
      <FeedBrowser initial={initial} />
    </>
  );
}
