import type { Metadata } from 'next';
import { CompanyHero } from '@/components/company/hero';
import { CompanyStory } from '@/components/company/story';
import { CompanyNumbers } from '@/components/company/numbers';
import { CompanyPillars } from '@/components/company/pillars';
import { CompanyPrinciples } from '@/components/company/principles';
import { CompanyCta } from '@/components/company/cta';

export const metadata: Metadata = {
  title: 'Company | SkillBee Solution – Training, Consultancy & Career Support',
  description:
    'Learn about SkillBee Solution — a professional training, industry consultancy and career support organization serving pharmaceutical, clinical research and medical device industries.',
  alternates: { canonical: '/about/company' },
  openGraph: {
    title: 'Company | SkillBee Solution',
    description:
      'Professional training, industry consultancy and career support — SkillBee Solution.',
    url: '/about/company',
    type: 'website',
  },
};

export default function CompanyPage() {
  return (
    <>
      <CompanyHero />
      <CompanyStory />
      <CompanyNumbers />
      <CompanyPillars />
      <CompanyPrinciples />
      <CompanyCta />
    </>
  );
}
