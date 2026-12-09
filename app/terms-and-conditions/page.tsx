import type { Metadata } from 'next';
import { LegalSection } from '@/components/pages/legal-section';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    "Read SkillBee Solution's terms and conditions covering website usage, training admissions, fee payments, payment methods and general terms.",
  alternates: { canonical: '/terms-and-conditions' },
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <PageHeader
        title="Terms & Conditions"
        description="Last updated on Nov 28th 2023"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Terms & Conditions' }]}
      />
      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-12">
            <LegalSection heading="Introduction">
              <p>
                The Website Owner, including subsidiaries and affiliates (&ldquo;Website&rdquo; or &ldquo;Website
                Owner&rdquo; or &ldquo;we&rdquo; or &ldquo;us&rdquo; or &ldquo;our&rdquo;) provides the information
                contained on the website or any of the pages comprising the website (&ldquo;website&rdquo;) to visitors
                (&ldquo;visitors&rdquo;) (cumulatively referred to as &ldquo;you&rdquo; or &ldquo;your&rdquo;
                hereinafter) subject to the terms and conditions set out in these website terms and conditions, the
                privacy policy and any other relevant terms and conditions, policies and notices which may be applicable
                to a specific section or module of the website.
              </p>
              <p>
                Welcome to our website. If you continue to browse and use this website you are agreeing to comply with
                and be bound by the following terms and conditions of use, which together with our privacy policy govern
                SkillBee Solution&rsquo;s relationship with you in relation to this website.
              </p>
              <p>
                The term &lsquo;SkillBee Solution&rsquo; or &lsquo;us&rsquo; or &lsquo;we&rsquo; refers to the owner of
                the website whose registered/operational office is 17 A Suryadev Nagar Indore Indore MADHYA PRADESH
                452009. The term &lsquo;you&rsquo; refers to the user or viewer of our website.
              </p>
            </LegalSection>

            <LegalSection heading="Terms of Use">
              <p>The use of this website is subject to the following terms of use:</p>
              <ul>
                <li>
                  The content of the pages of this website is for your general information and use only. It is subject
                  to change without notice.
                </li>
                <li>
                  Neither we nor any third parties provide any warranty or guarantee as to the accuracy, timeliness,
                  performance, completeness or suitability of the information and materials found or offered on this
                  website for any particular purpose. You acknowledge that such information and materials may contain
                  inaccuracies or errors and we expressly exclude liability for any such inaccuracies or errors to the
                  fullest extent permitted by law.
                </li>
                <li>
                  Your use of any information or materials on this website is entirely at your own risk, for which we
                  shall not be liable. It shall be your own responsibility to ensure that any products, services or
                  information available through this website meet your specific requirements.
                </li>
                <li>
                  This website contains material which is owned by or licensed to us. This material includes, but is not
                  limited to, the design, layout, look, appearance and graphics. Reproduction is prohibited other than in
                  accordance with the copyright notice, which forms part of these terms and conditions.
                </li>
                <li>
                  All trademarks reproduced in this website which are not the property of, or licensed to, the operator
                  are acknowledged on the website.
                </li>
                <li>
                  Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offense.
                </li>
                <li>
                  From time to time this website may also include links to other websites. These links are provided for
                  your convenience to provide further information.
                </li>
                <li>
                  You may not create a link to this website from another website or document without SkillBee
                  Solution&rsquo;s prior written consent.
                </li>
                <li>
                  Your use of this website and any dispute arising out of such use of the website is subject to the laws
                  of India or other regulatory authority.
                </li>
              </ul>
              <p>
                We as a merchant shall be under no liability whatsoever in respect of any loss or damage arising
                directly or indirectly out of the decline of authorization for any Transaction, on Account of the
                Cardholder having exceeded the preset limit mutually agreed by us with our acquiring bank from time to
                time.
              </p>
            </LegalSection>

            <LegalSection heading="Payment Options for Admission Fees">
              <p>
                SkillBee Solution have made the following options available to help you enroll with our training
                programs quickly and efficiently. You should already have been advised by the appropriate registration
                amounts payable for your enrollment and/or tuition fees.
              </p>

              <h3>Secure Payment</h3>
              <p>
                If you would like to pay for your fees with this facility, but you are concerned about the security and
                reliability of the service, please be assured that. Your payment details are automatically encrypted
                when you enter them.
              </p>
              <p>
                You can pay large fee amounts safely using QR Code Paytm BHIM UPI (UPI), Google pay (GPay), PhonePe,
                Paytm, PayU money, NetBanking (NB), Debit Card (DC), Credit Card (CC) or Paytm Wallet.
              </p>
              <p>
                You can pay the course fee to the below Account and send us the screenshot for confirmation, once
                received we will send the receipt.
              </p>
              <div className="rounded-xl border border-line/70 bg-surface-2/50 p-6">
                <p className="font-semibold text-ink">HDFC Saving Account</p>
                <dl className="mt-3 space-y-1.5 text-base">
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-ink">Account Name:</dt>
                    <dd>Shilpa Parmar</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-ink">Account No.:</dt>
                    <dd>50100270128673</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-ink">IFSC Code:</dt>
                    <dd>HDFC0000045</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-ink">Account Type:</dt>
                    <dd>Saving</dd>
                  </div>
                </dl>
              </div>
              <div className="rounded-xl border border-line/70 bg-surface-2/50 p-6">
                <p className="font-semibold text-ink">HDFC Current Bank Account</p>
                <dl className="mt-3 space-y-1.5 text-base">
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-ink">HDFC CURRENT A/C Name:</dt>
                    <dd>SkillBee Solution</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-ink">HDFC CURRENT A/C Number:</dt>
                    <dd>50200086516487</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-ink">IFSC CODE:</dt>
                    <dd>HDFC0001771</dd>
                  </div>
                  <div className="flex flex-wrap gap-x-2">
                    <dt className="font-medium text-ink">Account Type:</dt>
                    <dd>Current</dd>
                  </div>
                </dl>
              </div>
              <p>
                To pay the fees via PhonePe, GPay &amp; Paytm you can use the QR code or UPI.
              </p>
              <p>
                Once fee paid, send me the screenshot in WhatsApp to{' '}
                <a href="tel:+918103635949">+91-8103635949</a>. We will send you the fee receipt.
              </p>

              <h3>General Instructions &amp; FAQs</h3>
              <p>
                In this option you can view your fee dues. To pay your fees you will be forwarded to the banker&rsquo;s
                website, where you can pay using your online bank account, debit card etc.
              </p>
              <p>
                In online payment mode, don&rsquo;t make multiple attempts without checking your bank account/card
                statement in case of any failed transaction.
              </p>

              <h3>Online Fee Payment</h3>
              <p>
                To pay the fees online via PhonePe, GPay &amp; Paytm you can use the QR code or UPI.
              </p>
              <p>
                Once fee paid, send me the screenshot in WhatsApp to{' '}
                <a href="tel:+918103635949">+91 8103635949</a>. We will send you the fee receipt.
              </p>
            </LegalSection>

            <LegalSection heading="Contact Info">
              <p>For any further assistance please contact us at the below address:</p>
              <address className="not-italic">
                <p className="font-semibold text-ink">SkillBee Solution</p>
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
