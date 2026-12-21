import { Mail, Phone } from 'lucide-react';
import { Stagger, StaggerItem } from '@/components/about-kit/motion';
import { IconTile, PremiumHeading, PremiumSection } from '@/components/about-kit/primitives';
import { SpotlightCard } from '@/components/about-kit/spotlight-card';

const CONTACTS = [
  { role: 'Assistant Lecturer (Clinical Research)', name: 'HR Department', email: 'info@skillbee.co.in', phone: '+91 8103635949' },
  { role: 'Junior HR', name: 'HR Department', email: 'shilpa.goyal@companysconnects.com', phone: '+91 9691633901' },
];

export function RecruitmentContact() {
  return (
    <PremiumSection tone="dark">
      <PremiumHeading
        align="center"
        tone="dark"
        eyebrow="Contact"
        title="Have Questions About *an Opportunity?*"
        description="For further information about current openings or the recruitment process, connect with the respective HR contact mentioned in the job listing."
      />
      <Stagger className="mx-auto mt-8 grid max-w-4xl gap-5 sm:grid-cols-2">
        {CONTACTS.map((contact) => (
          <StaggerItem key={contact.email}>
            <SpotlightCard tone="dark" className="h-full p-7">
              <div className="flex items-center gap-3">
                <IconTile tone="glass" className="size-10 rounded-xl">
                  <Mail className="size-[18px]" aria-hidden />
                </IconTile>
                <div>
                  <p className="text-sm font-semibold text-white">{contact.role}</p>
                  <p className="text-xs text-white/55">{contact.name}</p>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                <a href={`mailto:${contact.email}`} className="flex items-center gap-2.5 break-all text-sm font-medium text-[#8DB9F0] transition-colors hover:text-white">
                  <Mail className="size-4 shrink-0" aria-hidden />
                  {contact.email}
                </a>
                <a
                  href={`tel:${contact.phone.replace(/\s/g, '')}`}
                  className="flex items-center gap-2.5 text-sm font-medium text-[#8DB9F0] transition-colors hover:text-white"
                >
                  <Phone className="size-4 shrink-0" aria-hidden />
                  {contact.phone}
                </a>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </Stagger>
    </PremiumSection>
  );
}
