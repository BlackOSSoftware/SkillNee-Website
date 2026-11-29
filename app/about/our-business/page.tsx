import type { Metadata } from 'next';
import { OurBusinessHero } from '@/components/our-business/hero';
import { WhatWeDo } from '@/components/our-business/what-we-do';
import { Services } from '@/components/our-business/services';
import { WhyChoose } from '@/components/our-business/why-choose';
import { Approach } from '@/components/our-business/approach';
import { OurBusinessCta } from '@/components/our-business/cta';

export const metadata: Metadata = {
  title: 'Our Business | SkillBee Solution – Training, Consultancy & Career Support',
  description:
    "Explore SkillBee Solution's professional online training, Computer System Validation certification, industry consultancy and career support services.",
  alternates: { canonical: '/about/our-business' },
  openGraph: {
    title: 'Our Business | SkillBee Solution – Training, Consultancy & Career Support',
    description:
      "SkillBee Solution's professional online training, CSV certification, industry consultancy and career support services.",
    url: '/about/our-business',
    type: 'website',
  },
};

export default function OurBusinessPage() {
  return (
    <>
      <OurBusinessHero />
      <WhatWeDo />
      <Services />
      <WhyChoose />
      <Approach />
      <OurBusinessCta />
    </>
  );
}
