import type { Metadata } from 'next';
import { CareersHero } from '@/components/careers/hero';
import { WhyWorkWithUs } from '@/components/careers/why-work';
import { OpenPositions } from '@/components/careers/jobs';
import { HiringFromUs } from '@/components/careers/hiring';
import { RecruitmentContact } from '@/components/careers/contact';

export const metadata: Metadata = {
  title: 'Careers at SkillBee Solution | Explore Professional Opportunities',
  description:
    'Explore career opportunities at SkillBee Solution. Discover openings in Clinical Research Training and Human Resources and connect with our recruitment team.',
  alternates: { canonical: '/about/career' },
  openGraph: {
    title: 'Careers at SkillBee Solution | Explore Professional Opportunities',
    description:
      'Explore career opportunities at SkillBee Solution in Clinical Research Training and Human Resources.',
    url: '/about/career',
    type: 'website',
  },
};

export default function CareerPage() {
  return (
    <>
      <CareersHero />
      <WhyWorkWithUs />
      <OpenPositions />
      <HiringFromUs />
      <RecruitmentContact />
    </>
  );
}
