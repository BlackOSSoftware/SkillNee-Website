import type { Metadata } from 'next';
import { LegalSection } from '@/components/pages/legal-section';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Delete Account',
  description:
    'How to request deletion of your SkillBee account and associated personal data, what data is deleted, and what is retained.',
  alternates: { canonical: '/delete-account' },
};

export default function DeleteAccountPage() {
  return (
    <>
      <PageHeader
        title="Delete Your SkillBee Account"
        description="How to request account and data deletion for the SkillBee app"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Delete Account' }]}
      />
      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-8">
            <LegalSection heading="How to Request Account Deletion">
              <p>
                SkillBee Solution (&ldquo;SkillBee&rdquo;) lets you delete your account and associated personal data.
                To request deletion, send an email to{' '}
                <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a> from the email address
                registered on your SkillBee account.
              </p>
              <p>Follow these steps to request deletion of your SkillBee account:</p>
              <ol>
                <li>
                  Open your email app and compose a new email to{' '}
                  <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a>
                </li>
                <li>
                  Send the email <strong className="font-semibold text-ink">from the email address registered
                  on your SkillBee account</strong>
                </li>
                <li>Use the subject line: &ldquo;Account Deletion Request&rdquo;</li>
                <li>
                  In the body, mention your registered email address and full name so we can locate your account
                </li>
                <li>Send the email — no login or app access is needed</li>
              </ol>
              <p>
                For security, we may ask you to verify ownership of the account before processing the request.
                Once verified, your account and associated personal data will be permanently deleted
                <strong className="font-semibold text-ink"> within 90 days</strong> of your request.
                We will confirm by email once the deletion has been completed.
              </p>
            </LegalSection>

            <LegalSection heading="What Data Is Deleted">
              <p>When your account is deleted, we remove or anonymize:</p>
              <ul>
                <li>Your name, email address, phone number and profile photo</li>
                <li>Your login credentials and session tokens</li>
                <li>Your learning progress, course enrollments and watch history</li>
                <li>Your chat messages and notifications</li>
                <li>Your saved preferences and profile details</li>
              </ul>
            </LegalSection>

            <LegalSection heading="What Data Is Retained">
              <p>
                Some data may be retained where required by law or for legitimate business purposes, including:
              </p>
              <ul>
                <li>
                  <strong className="font-semibold text-ink">Transaction and invoice records</strong> — retained for
                  tax, accounting and legal compliance (typically up to 8 years)
                </li>
                <li>
                  <strong className="font-semibold text-ink">Anonymized analytics</strong> — data that can no longer
                  identify you may be retained for service improvement
                </li>
                <li>
                  <strong className="font-semibold text-ink">Legal or dispute records</strong> — retained only as long
                  as required to resolve disputes or meet legal obligations
                </li>
              </ul>
            </LegalSection>

            <LegalSection heading="Delete Specific Data Without Deleting Your Account">
              <p>
                You can also request deletion of specific data — such as your profile photo or chat history —
                without deleting your account by emailing{' '}
                <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a> with the subject
                &ldquo;Data Deletion Request&rdquo; and the details of what you would like removed.
                Requested data is deleted within 90 days.
              </p>
            </LegalSection>

            <LegalSection heading="Contact Us">
              <p>
                Questions about this process? Contact us at{' '}
                <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a>.
              </p>
            </LegalSection>
          </div>
        </Container>
      </Section>
    </>
  );
}
