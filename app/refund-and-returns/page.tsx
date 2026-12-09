import type { Metadata } from 'next';
import { LegalSection } from '@/components/pages/legal-section';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Refund and Returns Policy',
  description:
    "Read SkillBee Solution's refund, cancellation and returns policy, including eligibility, duplicate payment refunds and refund processing timelines.",
  alternates: { canonical: '/refund-and-returns' },
};

export default function RefundAndReturnsPage() {
  return (
    <>
      <PageHeader
        title="Refund and Returns Policy"
        description="Last updated on Nov 28th 2023"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Refund and Returns Policy' }]}
      />
      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-12">
            <LegalSection heading="Return and Refund Policy Overview">
              <h3 className="text-xl font-semibold tracking-tight text-ink">Overview</h3>
              <p>Last updated on Nov 28th 2023</p>
              <p>
                SkillBee Solution believes in helping its customers as far as possible, and has therefore a liberal
                cancellation policy. Under this policy:
              </p>
              <ul>
                <li>Cancellations will be considered only if the request is within 7 days after placing the order.</li>
                <li>
                  Full amount of Refund will be provided in case person or companies does not have take our services in
                  any form, once services has been taken no refund will be provided.
                </li>
                <li>
                  If there is any duplicate payment/transaction occurred, the amount will be credited to the account
                  within five working days. If not, end user can approach the SkillBee Solution office for refund with
                  proof of the duplicate transaction reference/bank statement.
                </li>
                <li>
                  Our refund and returns policy lasts 7 days. If 7 days have passed since your purchase, we can&rsquo;t
                  offer you a full refund or exchange.
                </li>
                <li>
                  In case of complaints regarding our services reach-out to us on{' '}
                  <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a>
                </li>
                <li>
                  In case of any Refunds approved by the SkillBee Solution, it&rsquo;ll take 9-15 days for the refund to
                  be processed to the end customer.
                </li>
              </ul>
            </LegalSection>

            <LegalSection heading="Refunds">
              <p>
                Once your return order (cancellation of services) is received and investigated, we will send you an
                email to notify you that we have received your request for cancellation of services. We will also notify
                you of the approval or rejection of your refund.
              </p>
              <p>
                If refund is approved, then your refund will be processed, and a credit will automatically be applied to
                your credit card or original method of payment, within a certain amount of days (9-15 days probably).
              </p>
            </LegalSection>

            <LegalSection heading="Late or Missing Refunds">
              <p>If you haven&rsquo;t received a refund yet, first check your bank account again.</p>
              <p>
                Then contact your credit card company, it may take some time before your refund is officially posted.
              </p>
              <p>Next contact your bank. There is often some processing time before a refund is posted.</p>
              <p>
                If you&rsquo;ve done all of this and you still have not received your refund yet, please contact us at{' '}
                <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a>.
              </p>
            </LegalSection>

            <LegalSection heading="Discounted Price">
              <p>Only regular priced courses may be refunded. Discounted course price cannot be refunded.</p>
            </LegalSection>

            <LegalSection heading="Need Help?">
              <p>For any further assistance please contact us at below address:</p>
              <address className="not-italic">
                <p className="font-semibold text-ink">SkillBee Solution</p>
                <p>17 A Suryadev Nagar, Gopur Square, Indore</p>
                <p>Consultant – Pharma, IT, Healthcare &amp; Life-sciences</p>
                <p>
                  Phone NO: <a href="tel:+918103635949">+91 8103635949</a>,{' '}
                  <a href="tel:+917313520480">+0731-3520480</a>
                </p>
                <p>
                  Email: <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a>
                </p>
                <p>
                  Website:{' '}
                  <a href="https://skillbee.co.in/" target="_blank" rel="noopener noreferrer">
                    https://skillbee.co.in/
                  </a>
                </p>
              </address>
            </LegalSection>
          </div>
        </Container>
      </Section>
    </>
  );
}
