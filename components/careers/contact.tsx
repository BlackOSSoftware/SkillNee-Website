import { Mail, Phone } from 'lucide-react';
import { Reveal } from '@/components/motion/reveal';
import { Container, Section, SectionHeading } from '@/components/ui/section';
import { Card } from '@/components/ui/card';

const CONTACTS = [
  {
    role: 'Assistant Lecturer (Clinical Research)',
    name: 'HR Department',
    email: 'info@skillbee.co.in',
    phone: '+91 8103635949',
  },
  {
    role: 'Junior HR',
    name: 'HR Department',
    email: 'shilpa.goyal@companysconnects.com',
    phone: '+91 9691633901',
  },
];

export function RecruitmentContact() {
  return (
    <Section className="bg-surface">
      <Container>
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Contact"
            title="Have Questions About an Opportunity?"
            description="For further information about current openings or the recruitment process, connect with the respective HR contact mentioned in the job listing."
          />
        </Reveal>

        <div className="mx-auto mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
          {CONTACTS.map((contact, i) => (
            <Reveal key={contact.email} delay={0.07 * i}>
              <Card className="h-full p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  {contact.role}
                </p>
                <p className="mt-2 text-sm font-medium text-ink">{contact.name}</p>
                <div className="mt-4 space-y-2.5">
                  <a
                    href={`mailto:${contact.email}`}
                    className="flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 rounded-sm"
                  >
                    <Mail className="size-4 shrink-0" aria-hidden />
                    <span className="break-all">{contact.email}</span>
                  </a>
                  <a
                    href={`tel:${contact.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 text-sm font-medium text-primary transition-colors hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 rounded-sm"
                  >
                    <Phone className="size-4 shrink-0" aria-hidden />
                    {contact.phone}
                  </a>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
