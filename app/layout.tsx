import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import type { ReactNode } from 'react';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteUtilityBar } from '@/components/layout/site-utility-bar';
import { getPublicAnnouncements } from '@/lib/announcements';
import { getPublicCategories } from '@/lib/courses';
import { getNavbarServices } from '@/lib/services';
import { getPublicSiteSettings } from '@/lib/site-settings';
import './globals.css';

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
});

export const metadata: Metadata = {
  title: {
    default: 'SkillBee',
    template: '%s · SkillBee',
  },
  description: 'SkillBee public learning platform',
  icons: {
    icon: { url: '/brand/skillbee-mark.webp', type: 'image/webp' },
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const [siteSettings, categories, announcements, navbarServices] = await Promise.all([
    getPublicSiteSettings(),
    getPublicCategories(),
    getPublicAnnouncements(),
    getNavbarServices(),
  ]);
  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full scroll-smooth antialiased`}>
      <body className="flex min-h-full flex-col bg-canvas font-sans text-ink">
        <SiteUtilityBar key={announcements.map((item) => item.id).join('|')} settings={siteSettings} announcements={announcements} />
        <SiteHeader
          categories={categories}
          services={navbarServices}
          contact={{ phone: siteSettings?.contact?.phone, email: siteSettings?.contact?.email }}
        />
        <main className="flex-1">{children}</main>
        <SiteFooter settings={siteSettings} categories={categories} />
      </body>
    </html>
  );
}
