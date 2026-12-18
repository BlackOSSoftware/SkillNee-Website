import type { Metadata } from 'next';
import { Building2, Clock, Mail, Phone, Send } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FaLinkedinIn } from 'react-icons/fa';
import { SiFacebook, SiInstagram, SiTelegram, SiWhatsapp, SiX, SiYoutube } from 'react-icons/si';
import type { IconType } from 'react-icons';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Field, Input, Select, Textarea } from '@/components/ui/input';
import { IconTile, type IconTone } from '@/components/ui/icon-tile';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/section';
import { SeoJsonLd } from '@/components/seo/json-ld';
import { resolveSeo, seoToMetadata } from '@/lib/seo';
import { getPublicSiteSettings, type OfficeAddress, type PublicSiteSettings, type SocialLinks } from '@/lib/site-settings';

const FALLBACK_METADATA: Metadata = {
  title: 'Contact Us',
  description: 'Contact the SkillBee team',
};

export async function generateMetadata(): Promise<Metadata> {
  const seo = await resolveSeo('/contact');
  return seoToMetadata(seo, FALLBACK_METADATA);
}

const SOCIAL_ICONS: Record<keyof SocialLinks, IconType> = {
  facebook: SiFacebook,
  instagram: SiInstagram,
  linkedin: FaLinkedinIn,
  youtube: SiYoutube,
  twitter: SiX,
  telegram: SiTelegram,
  whatsapp: SiWhatsapp,
};

const SOCIAL_LABELS: Record<keyof SocialLinks, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  twitter: 'X / Twitter',
  telegram: 'Telegram',
  whatsapp: 'WhatsApp',
};

const SOCIAL_COLORS: Record<keyof SocialLinks, string> = {
  facebook: '#1877F2',
  instagram: '#E4405F',
  linkedin: '#0A66C2',
  youtube: '#FF0000',
  twitter: '#000000',
  telegram: '#229ED9',
  whatsapp: '#25D366',
};

function telHref(phone: string) {
  return `tel:${phone.replace(/[^\d+]/g, '')}`;
}

function waHref(phone: string) {
  return `https://wa.me/${phone.replace(/[^\d]/g, '')}`;
}

function hasOffice(office?: OfficeAddress | null): boolean {
  if (!office) return false;
  return Boolean(office.address || office.city || office.name);
}

function officeLine(office: OfficeAddress): string {
  const line1 = [office.address, office.city].filter(Boolean).join(', ');
  const line2 = [office.state, office.postalCode, office.country].filter(Boolean).join(', ');
  return [line1, line2].filter(Boolean).join(' · ');
}

function headOfficeLine(contact: PublicSiteSettings['contact']): string | null {
  const line1 = [contact.address, contact.city].filter(Boolean).join(', ');
  const line2 = [contact.state, contact.postalCode, contact.country].filter(Boolean).join(', ');
  const full = [line1, line2].filter(Boolean).join(' · ');
  return full || null;
}

function InfoCard({
  icon,
  tone,
  title,
  children,
}: {
  icon: LucideIcon;
  tone: IconTone;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="flex items-start gap-4 p-5">
      <IconTile icon={icon} tone={tone} size="md" />
      <div className="min-w-0">
        <h2 className="text-base font-semibold text-ink">{title}</h2>
        <div className="mt-1 text-sm leading-6 text-ink-muted">{children}</div>
      </div>
    </Card>
  );
}

export default async function ContactPage() {
  const [seo, settings] = await Promise.all([resolveSeo('/contact'), getPublicSiteSettings()]);
  const contact = settings?.contact;
  const social = settings?.socialLinks;

  const headAddress = contact ? headOfficeLine(contact) : null;
  const secondOffice = contact?.secondOffice;
  const showSecondOffice = hasOffice(secondOffice);

  const phones = [contact?.phone, contact?.alternatePhone].filter((p): p is string => Boolean(p));
  const whatsapp = contact?.whatsappNumber || contact?.phone || '';
  const email = contact?.email || '';

  const socialEntries = (Object.keys(SOCIAL_ICONS) as Array<keyof SocialLinks>)
    .map((key) => ({ key, url: social?.[key] ?? '' }))
    .filter((entry) => entry.url.trim().length > 0);

  return (
    <>
      <SeoJsonLd seo={seo} />
      <PageHeader
        title="Contact Us"
        description="Reach out to the SkillBee team — we're happy to help with courses, admissions and support."
      />
      <Section>
        <Container className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-5">
            {headAddress ? (
              <InfoCard icon={Building2} tone="sky" title="Head Office">
                <p>{headAddress}</p>
                {contact?.isoCertification ? <p className="mt-1 text-xs text-ink-subtle">{contact.isoCertification}</p> : null}
              </InfoCard>
            ) : null}

            {showSecondOffice ? (
              <InfoCard icon={Building2} tone="violet" title={secondOffice?.name || 'Second Office'}>
                <p>{officeLine(secondOffice!)}</p>
              </InfoCard>
            ) : null}

            {phones.length > 0 ? (
              <InfoCard icon={Phone} tone="teal" title="Phone">
                <ul className="space-y-1">
                  {phones.map((phone) => (
                    <li key={phone}>
                      <a href={telHref(phone)} className="font-medium text-primary hover:underline">
                        {phone}
                      </a>
                    </li>
                  ))}
                </ul>
                {whatsapp ? (
                  <a
                    href={waHref(whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 hover:underline"
                  >
                    <SiWhatsapp className="size-3.5" aria-hidden />
                    WhatsApp: {whatsapp}
                  </a>
                ) : null}
              </InfoCard>
            ) : null}

            {email ? (
              <InfoCard icon={Mail} tone="amber" title="Email">
                <a href={`mailto:${email}`} className="font-medium text-primary hover:underline">
                  {email}
                </a>
              </InfoCard>
            ) : null}

            {contact?.businessHours ? (
              <InfoCard icon={Clock} tone="indigo" title="Business Hours">
                <p>{contact.businessHours}</p>
              </InfoCard>
            ) : null}

            {socialEntries.length > 0 ? (
              <Card className="p-5">
                <h2 className="flex items-center gap-2 text-base font-semibold text-ink">
                  <SiWhatsapp className="size-4 text-primary" aria-hidden /> Keep in Touch
                </h2>
                <ul className="mt-4 flex flex-wrap items-center gap-2" aria-label="Social media links">
                  {socialEntries.map(({ key, url }) => {
                    const Icon = SOCIAL_ICONS[key];
                    return (
                      <li key={key}>
                        <a
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={SOCIAL_LABELS[key]}
                          className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-surface text-ink-muted transition-all duration-200 hover:border-primary/40 hover:bg-primary/5 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35"
                        >
                          <Icon size={17} color={SOCIAL_COLORS[key]} aria-hidden />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </Card>
            ) : null}
          </div>

          <Card className="h-fit p-6">
            <h2 className="text-lg font-semibold text-ink">Send a message</h2>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              Tell us what you need — our team usually responds within one business day.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field id="contact-name" label="Name" required>
                <Input id="contact-name" name="name" placeholder="Your name" />
              </Field>
              <Field id="contact-email" label="Email" required>
                <Input id="contact-email" name="email" type="email" placeholder="you@example.com" />
              </Field>
              <div className="sm:col-span-2">
                <Field id="contact-subject" label="Subject" required>
                  <Select id="contact-subject" name="subject" defaultValue="general">
                    <option value="general">General inquiry</option>
                    <option value="courses">Courses</option>
                    <option value="admissions">Admissions</option>
                    <option value="support">Support</option>
                  </Select>
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Field id="contact-message" label="Message" required>
                  <Textarea id="contact-message" name="message" placeholder="Write your message" />
                </Field>
              </div>
              <div className="sm:col-span-2">
                <Button type="button" size="md" className="w-full sm:w-auto">
                  <Send className="size-4" aria-hidden />
                  Send message
                </Button>
              </div>
            </div>
          </Card>
        </Container>

        <Container className="mt-8">
          <Card className="overflow-hidden">
            <div className="relative aspect-video w-full bg-surface-2 sm:aspect-[21/9]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7778498.513249073!2d76.1931778!3d17.83418205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3962fdf392a7aaab%3A0xc6a508e76280d96d!2sSkillBee%20Solution%20Indore!5e0!3m2!1sen!2sin!4v1796019431498!5m2!1sen!2sin"
                title="SkillBee Solution — Indore location map"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
