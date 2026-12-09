import type { Metadata } from 'next';
import { LegalSection } from '@/components/pages/legal-section';
import { PageHeader } from '@/components/ui/page-header';
import { Container, Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy for SkillBee Solution — how we collect, use, retain and protect your personal information, including your data rights under CCPA and GDPR.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHeader
        title="Privacy Policy"
        description="Last updated on Nov 28th 2023"
        breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]}
      />
      <Section>
        <Container className="max-w-3xl">
          <div className="space-y-12">
            <LegalSection heading="Introduction">
              <p>
                This privacy policy sets out how SkillBee Solution uses and protects any information that you give
                SkillBee Solution when you use this website.
              </p>
              <p>
                SkillBee Solution is committed to ensuring that your privacy is protected. Should we ask you to provide
                certain information by which you can be identified when using this website, and then you can be assured
                that it will only be used in accordance with this privacy statement.
              </p>
              <p>
                SkillBee Solution may change this policy from time to time by updating this page. You should check this
                page from time to time to ensure that you are happy with any changes.
              </p>
            </LegalSection>

            <LegalSection heading="Information We Collect">
              <p>We may collect the following information:</p>
              <ul>
                <li>Name and job title</li>
                <li>Contact information including email address</li>
                <li>Demographic information such as postcode, preferences and interests</li>
                <li>Other information relevant to customer surveys and/or offers</li>
              </ul>
            </LegalSection>

            <LegalSection heading="How We Use Your Information">
              <p>
                We require this information to understand your needs and provide you with a better service, and in
                particular for the following reasons:
              </p>
              <ul>
                <li>Internal record keeping.</li>
                <li>We may use the information to improve our products and services.</li>
                <li>
                  We may periodically send promotional emails about new products, special offers or other information
                  which we think you may find interesting using the email address which you have provided.
                </li>
                <li>
                  From time to time, we may also use your information to contact you for market research purposes. We
                  may contact you by email, phone, fax or mail. We may use the information to customise the website
                  according to your interests.
                </li>
              </ul>
              <p>
                We are committed to ensuring that your information is secure. In order to prevent unauthorised access or
                disclosure we have put in suitable measures.
              </p>
            </LegalSection>

            <LegalSection heading="How We Use Cookies">
              <p>
                A cookie is a small file which asks permission to be placed on your computer&rsquo;s hard drive. Once you
                agree, the file is added and the cookie helps analyses web traffic or lets you know when you visit a
                particular site. Cookies allow web applications to respond to you as an individual. The web application
                can tailor its operations to your needs, likes and dislikes by gathering and remembering information
                about your preferences.
              </p>
              <p>
                We use traffic log cookies to identify which pages are being used. This helps us analyses data about
                webpage traffic and improve our website in order to tailor it to customer needs. We only use this
                information for statistical analysis purposes and then the data is removed from the system.
              </p>
              <p>
                Overall, cookies help us provide you with a better website, by enabling us to monitor which pages you
                find useful and which you do not. A cookie in no way gives us access to your computer or any information
                about you, other than the data you choose to share with us.
              </p>
              <p>
                You can choose to accept or decline cookies. Most web browsers automatically accept cookies, but you can
                usually modify your browser setting to decline cookies if you prefer. This may prevent you from taking
                full advantage of the website.
              </p>
            </LegalSection>

            <LegalSection heading="Controlling Your Personal Information">
              <p>You may choose to restrict the collection or use of your personal information in the following ways:</p>
              <ul>
                <li>
                  whenever you are asked to fill in a form on the website, look for the box that you can click to
                  indicate that you do not want the information to be used by anybody for direct marketing purposes
                </li>
                <li>
                  if you have previously agreed to us using your personal information for direct marketing purposes, you
                  may change your mind at any time by writing to or emailing us at{' '}
                  <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a>
                </li>
              </ul>
              <p>
                We will not sell, distribute or lease your personal information to third parties unless we have your
                permission or are required by law to do so. We may use your personal information to send you promotional
                information about third parties which we think you may find interesting if you tell us that you wish
                this to happen.
              </p>
              <p>
                If you believe that any information we are holding on you is incorrect or incomplete, please write to or
                email us as soon as possible, at the above address. We will promptly correct any information found to be
                incorrect.
              </p>
            </LegalSection>

            <LegalSection heading="How Long We Retain Your Data">
              <p>
                If you leave a comment, the comment and its metadata are retained indefinitely. This is so we can
                recognize and approve any follow-up comments automatically instead of holding them in a moderation
                queue.
              </p>
              <p>
                For users that register on our website (if any), we also store the personal information they provide in
                their user profile. All users can see, edit, or delete their personal information at any time (except
                they cannot change their username). Website administrators can also see and edit that information.
              </p>
            </LegalSection>

            <LegalSection heading="What Rights You Have Over Your Data">
              <p>
                If you have an account on this site, or have left comments, you can request to receive an exported file
                of the personal data we hold about you, including any data you have provided to us. You can also request
                that we erase any personal data we hold about you. This does not include any data we are obliged to keep
                for administrative, legal, or security purposes.
              </p>
            </LegalSection>

            <LegalSection heading="Where Your Data Is Sent">
              <p>Visitor comments may be checked through an automated spam detection service.</p>
            </LegalSection>

            <LegalSection heading="Third-Party Privacy Policies">
              <p>
                SkillBee Solution&rsquo;s Privacy Policy does not apply to other advertisers or websites. Thus, we are
                advising you to consult the respective Privacy Policies of these third-party ad servers for more detailed
                information. It may include their practices and instructions about how to opt-out of certain options.
              </p>
              <p>
                You can choose to disable cookies through your individual browser options. To know more detailed
                information about cookie management with specific web browsers, it can be found at the browsers&rsquo;
                respective websites.
              </p>
            </LegalSection>

            <LegalSection heading="CCPA Privacy Rights (Do Not Sell My Personal Information)">
              <p>Under the CCPA, among other rights, California consumers have the right to:</p>
              <ul>
                <li>
                  Request that a business that collects a consumer&rsquo;s personal data disclose the categories and
                  specific pieces of personal data that a business has collected about consumers.
                </li>
                <li>
                  Request that a business delete any personal data about the consumer that a business has collected.
                </li>
                <li>
                  Request that a business that sells a consumer&rsquo;s personal data, not sell the consumer&rsquo;s
                  personal data.
                </li>
              </ul>
              <p>
                If you make a request, we have one month to respond to you. If you would like to exercise any of these
                rights, please contact us.
              </p>
            </LegalSection>

            <LegalSection heading="GDPR Data Protection Rights">
              <p>
                We would like to make sure you are fully aware of all of your data protection rights. Every user is
                entitled to the following:
              </p>
              <ul>
                <li>
                  <strong className="font-semibold text-ink">The right to access</strong> – You have the right to request
                  copies of your personal data. We may charge you a small fee for this service.
                </li>
                <li>
                  <strong className="font-semibold text-ink">The right to rectification</strong> – You have the right to
                  request that we correct any information you believe is inaccurate. You also have the right to request
                  that we complete the information you believe is incomplete.
                </li>
                <li>
                  <strong className="font-semibold text-ink">The right to erasure</strong> – You have the right to
                  request that we erase your personal data, under certain conditions.
                </li>
                <li>
                  <strong className="font-semibold text-ink">The right to restrict processing</strong> – You have the
                  right to request that we restrict the processing of your personal data, under certain conditions.
                </li>
                <li>
                  <strong className="font-semibold text-ink">The right to object to processing</strong> – You have the
                  right to object to our processing of your personal data, under certain conditions.
                </li>
                <li>
                  <strong className="font-semibold text-ink">The right to data portability</strong> – You have the right
                  to request that we transfer the data that we have collected to another organization, or directly to
                  you, under certain conditions.
                </li>
              </ul>
              <p>
                If you make a request, we have one month to respond to you. If you would like to exercise any of these
                rights, please contact us.
              </p>
            </LegalSection>

            <LegalSection heading="Children&rsquo;s Information">
              <p>
                Another part of our priority is adding protection for children while using the internet. We encourage
                parents and guardians to observe, participate in, and/or monitor and guide their online activity.
              </p>
              <p>
                SkillBee Solution does not knowingly collect any Personal Identifiable Information from children under
                the age of 13. If you think that your child provided this kind of information on our website, we strongly
                encourage you to contact us immediately and we will do our best efforts to promptly remove such
                information from our records.
              </p>
            </LegalSection>

            <LegalSection heading="Contact Us">
              <p>
                If you have any questions or suggestions about our Privacy Policy, do not hesitate to contact us on{' '}
                <a href="mailto:info@skillbee.co.in">info@skillbee.co.in</a>
              </p>
            </LegalSection>
          </div>
        </Container>
      </Section>
    </>
  );
}
