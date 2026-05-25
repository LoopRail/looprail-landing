import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy - Looprail",
  description: "Learn how Looprail collects, uses, and protects your personal information.",
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-bold font-dm-sans text-gray-900 mb-4">{title}</h2>
    {children}
  </section>
);

const SubSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <div className="mb-4">
    <h3 className="text-xl font-semibold font-dm-sans text-gray-800 mb-2">{title}</h3>
    {children}
  </div>
);

const HR = () => <hr className="border-gray-300 mb-8" />;

const Callout = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-gray-50 border-l-4 border-[#5D26FF] p-4 mb-8 text-gray-700 leading-relaxed text-sm">
    {children}
  </div>
);

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 font-fustat">
      <h1 className="text-4xl font-bold font-dm-sans text-gray-900 mb-2">LOOPRAIL PRIVACY POLICY</h1>
      <p className="text-gray-500 mb-10">
        <strong>Effective Date:</strong> April 27, 2026 &mdash;{" "}
        <strong>Last Updated:</strong> April 27, 2026 (Version 2.0)
      </p>

      <Callout>
        <p className="font-bold mb-1">IMPORTANT NOTICE &mdash; PROMINENT DISCLOSURE (Required by Google Play)</p>
        <p className="mb-2">Looprail is a financial services platform. To deliver our services, we collect and process sensitive personal data, including:</p>
        <ul className="list-disc list-inside space-y-1 mb-2">
          <li>Financial data: wallet balances, transaction history, and bank account details</li>
          <li>Biometric authentication data: biometric public keys stored on your device</li>
          <li>Identity (KYC) data: full name, date of birth, address, and government-issued identification</li>
          <li>Precise geolocation data (derived from IP address) for fraud prevention</li>
          <li>Device identifiers: device ID, model, operating system, and IP address</li>
        </ul>
        <p className="mb-2">
          This data is required to authenticate you, process transactions, prevent fraud, and comply with applicable
          financial regulations.
        </p>
        <p>
          We do NOT access your SMS messages, call logs, contacts, camera, photos, or media files.
          You may withdraw your consent or request deletion of your data at any time by contacting{" "}
          <a href="mailto:privacy@looprail.xyz" className="text-[#5D26FF] hover:underline">privacy@looprail.xyz</a>.
        </p>
      </Callout>

      <HR />

      <Section title="1. Introduction">
        <p className="text-gray-700 leading-relaxed">
          Looprail (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates a financial services platform
          (the &ldquo;Service&rdquo;) that enables users to manage digital wallets, make deposits, and process
          withdrawals. Looprail is committed to protecting your privacy and handling your personal data with
          transparency, integrity, and in full compliance with applicable data protection laws, including but not
          limited to the Nigeria Data Protection Act 2023 (NDPA), the General Data Protection Regulation (GDPR)
          (where applicable), and Google Play&rsquo;s User Data and Financial Services policies.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          This Privacy Policy explains what personal data we collect, why we collect it, how we use and share it, how
          long we retain it, and what rights you have. It applies to all users of our mobile application (the
          &ldquo;App&rdquo;) and related services.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          By creating an account and using the Looprail App, you confirm that you have read and understood this
          Privacy Policy and consent to the data practices described herein.
        </p>
      </Section>

      <HR />

      <Section title="2. Data Controller & Contact Information">
        <div className="text-gray-700 leading-relaxed">
          <p><strong>Data Controller:</strong> Looprail</p>
          <p><strong>Email:</strong> <a href="mailto:privacy@looprail.xyz" className="text-[#5D26FF] hover:underline">privacy@looprail.xyz</a></p>
          <p><strong>Website:</strong> <a href="https://looprail.xyz" target="_blank" rel="noopener noreferrer" className="text-[#5D26FF] hover:underline">https://looprail.xyz</a></p>
          <p><strong>Data Protection Contact:</strong> <a href="mailto:dpo@looprail.xyz" className="text-[#5D26FF] hover:underline">dpo@looprail.xyz</a></p>
        </div>
        <p className="text-gray-700 leading-relaxed mt-4">
          If you have any questions about this Privacy Policy or wish to exercise your rights, please contact our Data
          Protection team at the address above. We will respond to all legitimate requests within 30 days.
        </p>
      </Section>

      <HR />

      <Section title="3. Personal Data We Collect">
        <p className="text-gray-700 leading-relaxed mb-4">
          We collect only the data necessary to provide our financial services. Below is a detailed breakdown of each
          category.
        </p>

        <SubSection title="3.1 Account & Identity Information">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Full name (first and last name)</li>
            <li>Email address</li>
            <li>Username</li>
            <li>Gender</li>
            <li>Date of birth</li>
            <li>KYC (Know Your Customer) verification status</li>
          </ul>
        </SubSection>

        <SubSection title="3.2 Contact & Address Information">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Phone number</li>
            <li>Street address, city, state, postal code, and country</li>
          </ul>
        </SubSection>

        <SubSection title="3.3 Financial Information">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Wallet balances and transaction history (deposits and withdrawals)</li>
            <li>Bank account details used for transfers</li>
            <li>Exchange rates applied to transactions</li>
            <li>Ledger identity numbers and transaction IDs</li>
          </ul>
        </SubSection>

        <SubSection title="3.4 Authentication & Security Data">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Hashed passwords and PINs (never stored in plain text; hashed with Argon2)</li>
            <li>Biometric public keys (for device-based authentication &mdash; private keys never leave your device)</li>
            <li>One-time password (OTP) records</li>
            <li>Refresh tokens (stored as cryptographic hashes only)</li>
            <li>Failed login attempt counts and account lock timestamps</li>
          </ul>
        </SubSection>

        <SubSection title="3.5 Device & Session Information">
          <p className="text-gray-700 mb-2">When you log in, we collect the following information from your device:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>IP address</li>
            <li>Device ID, model, brand, manufacturer, name, and product identifier</li>
            <li>Operating system version</li>
            <li>Platform (e.g., iOS, Android)</li>
            <li>User agent string</li>
            <li>Firebase Cloud Messaging (FCM) token for push notifications</li>
          </ul>
        </SubSection>

        <SubSection title="3.6 Geolocation Data (Derived from IP Address)">
          <p className="text-gray-700 mb-2">
            We derive approximate location information from your IP address solely for fraud prevention and regulatory
            compliance purposes. This includes:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Country and country code</li>
            <li>Region and city</li>
            <li>Approximate latitude and longitude</li>
          </ul>
          <p className="text-gray-700 mt-2">
            We do not access your device&rsquo;s GPS or precise device location. We do not collect or store real-time
            location data beyond what is derived from your IP address.
          </p>
        </SubSection>

        <SubSection title="3.7 Usage Data">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Session activity and last-seen timestamps</li>
            <li>Onboarding responses</li>
            <li>Email notification preferences</li>
          </ul>
        </SubSection>

        <SubSection title="3.8 Data We Do NOT Collect">
          <p className="text-gray-700 mb-2">Looprail does not collect, access, or request the following:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>SMS messages or call logs</li>
            <li>Device contacts or phonebook data</li>
            <li>Photos, camera, or media files</li>
            <li>Microphone or audio recordings</li>
            <li>Installed application lists</li>
            <li>Any data not directly necessary for the financial services we provide</li>
          </ul>
        </SubSection>
      </Section>

      <HR />

      <Section title="4. How We Use Your Personal Data">
        <p className="text-gray-700 leading-relaxed mb-4">
          We process your personal data only for the purposes described below, and only where we have a valid legal
          basis to do so.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300 text-gray-700 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Purpose</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Data Used</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Legal Basis</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Required?</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 px-4 py-2">Account creation & authentication</td><td className="border border-gray-300 px-4 py-2">Email, password hash, PIN hash, biometric public key</td><td className="border border-gray-300 px-4 py-2">Contract</td><td className="border border-gray-300 px-4 py-2">Required</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Identity verification (KYC)</td><td className="border border-gray-300 px-4 py-2">Name, date of birth, address, phone number</td><td className="border border-gray-300 px-4 py-2">Legal obligation</td><td className="border border-gray-300 px-4 py-2">Required</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Processing transactions</td><td className="border border-gray-300 px-4 py-2">Wallet data, bank details, transaction records</td><td className="border border-gray-300 px-4 py-2">Contract</td><td className="border border-gray-300 px-4 py-2">Required</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Security & fraud prevention</td><td className="border border-gray-300 px-4 py-2">IP address, device info, geolocation, failed login data</td><td className="border border-gray-300 px-4 py-2">Legitimate interest</td><td className="border border-gray-300 px-4 py-2">Required</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Push & email notifications</td><td className="border border-gray-300 px-4 py-2">FCM token, email address, notification preferences</td><td className="border border-gray-300 px-4 py-2">Consent</td><td className="border border-gray-300 px-4 py-2">Optional</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Customer support</td><td className="border border-gray-300 px-4 py-2">Account details, session history</td><td className="border border-gray-300 px-4 py-2">Contract</td><td className="border border-gray-300 px-4 py-2">Required</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Legal & regulatory compliance</td><td className="border border-gray-300 px-4 py-2">KYC data, transaction records</td><td className="border border-gray-300 px-4 py-2">Legal obligation</td><td className="border border-gray-300 px-4 py-2">Required</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Service improvement & analytics</td><td className="border border-gray-300 px-4 py-2">Anonymised or aggregated usage data</td><td className="border border-gray-300 px-4 py-2">Legitimate interest</td><td className="border border-gray-300 px-4 py-2">Required</td></tr>
            </tbody>
          </table>
        </div>
        <div className="text-gray-700 text-sm space-y-2">
          <p><strong>Legal Bases Explained:</strong></p>
          <ul className="list-disc list-inside space-y-1">
            <li><strong>Contract:</strong> Processing is necessary to perform our contractual obligations to you.</li>
            <li><strong>Legal obligation:</strong> Processing is required to comply with applicable laws, including anti-money laundering (AML), counter-terrorism financing (CTF), and KYC regulations.</li>
            <li><strong>Legitimate interest:</strong> Processing is necessary for our legitimate business interests (e.g., fraud prevention, security), provided these interests are not overridden by your fundamental rights.</li>
            <li><strong>Consent:</strong> You have given us explicit, freely given, informed consent (e.g., for marketing communications). You may withdraw consent at any time.</li>
          </ul>
        </div>
      </Section>

      <HR />

      <Section title="5. Third-Party Data Sharing">
        <p className="text-gray-700 leading-relaxed mb-4">
          We share your personal data with trusted third-party service providers solely to operate and improve our
          services. We do not sell, rent, or trade your personal data to any third party for marketing or advertising
          purposes.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300 text-gray-700 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Provider</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Purpose</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Data Shared</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Jurisdiction</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 px-4 py-2">Paystack</td><td className="border border-gray-300 px-4 py-2">Payment processing & bank transfers</td><td className="border border-gray-300 px-4 py-2">Name, bank account details, transaction data</td><td className="border border-gray-300 px-4 py-2">Nigeria / Ireland</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Paycrest</td><td className="border border-gray-300 px-4 py-2">Additional payment processing</td><td className="border border-gray-300 px-4 py-2">Transaction identifiers, wallet data</td><td className="border border-gray-300 px-4 py-2">Nigeria</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Blnk (Ledger)</td><td className="border border-gray-300 px-4 py-2">Financial ledger & transaction management</td><td className="border border-gray-300 px-4 py-2">Ledger identity, transaction records</td><td className="border border-gray-300 px-4 py-2">Nigeria</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Blockrader</td><td className="border border-gray-300 px-4 py-2">Crypto wallet infrastructure</td><td className="border border-gray-300 px-4 py-2">Wallet identifiers, transaction data</td><td className="border border-gray-300 px-4 py-2">Nigeria</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Firebase (FCM)</td><td className="border border-gray-300 px-4 py-2">Push notification delivery</td><td className="border border-gray-300 px-4 py-2">FCM device token</td><td className="border border-gray-300 px-4 py-2">United States</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Resend</td><td className="border border-gray-300 px-4 py-2">Transactional email delivery</td><td className="border border-gray-300 px-4 py-2">Email address, notification content</td><td className="border border-gray-300 px-4 py-2">United States</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed mb-4">
          Each third-party provider is bound by a Data Processing Agreement (DPA) with Looprail and is required to
          handle your data in compliance with applicable data protection laws. We share only the minimum data necessary
          for each provider to perform their function.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>International Transfers:</strong> Some of our service providers (Firebase, Resend) are based in the
          United States. When we transfer your data outside Nigeria or the European Economic Area (EEA), we ensure
          appropriate safeguards are in place, including Standard Contractual Clauses (SCCs) and equivalent data
          protection mechanisms.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Legal Disclosures:</strong> We may disclose your personal data to law enforcement, regulatory
          authorities, or courts where required by applicable law or valid legal process, including requests under
          AML/CFT regulations.
        </p>
      </Section>

      <HR />

      <Section title="6. Data Retention">
        <p className="text-gray-700 leading-relaxed mb-4">
          We retain your personal data only for as long as is necessary for the purpose for which it was collected, or
          as required by law. The table below sets out our retention periods.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300 text-gray-700 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Data Category</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Retention Period</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Basis for Retention</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 px-4 py-2">Account & identity data</td><td className="border border-gray-300 px-4 py-2">Duration of account + 7 years post-closure</td><td className="border border-gray-300 px-4 py-2">Legal obligation (AML/CFT, FIRS, NDPA compliance)</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">KYC / verification data</td><td className="border border-gray-300 px-4 py-2">7 years from last transaction</td><td className="border border-gray-300 px-4 py-2">Legal obligation (CBN AML regulations)</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Transaction records</td><td className="border border-gray-300 px-4 py-2">7 years from transaction date</td><td className="border border-gray-300 px-4 py-2">Legal obligation (FIRS, CBN regulations)</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Session & device data</td><td className="border border-gray-300 px-4 py-2">90 days from session end</td><td className="border border-gray-300 px-4 py-2">Legitimate interest (security auditing)</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">OTP records</td><td className="border border-gray-300 px-4 py-2">5 minutes (auto-expired)</td><td className="border border-gray-300 px-4 py-2">Technical necessity</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Refresh tokens</td><td className="border border-gray-300 px-4 py-2">30 days or until logout</td><td className="border border-gray-300 px-4 py-2">Technical necessity (session management)</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Push notification tokens</td><td className="border border-gray-300 px-4 py-2">Until account deletion or token refresh</td><td className="border border-gray-300 px-4 py-2">Consent / contract</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Marketing preferences</td><td className="border border-gray-300 px-4 py-2">Until withdrawal of consent</td><td className="border border-gray-300 px-4 py-2">Consent</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Anonymised analytics data</td><td className="border border-gray-300 px-4 py-2">Up to 3 years</td><td className="border border-gray-300 px-4 py-2">Legitimate interest</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed">
          Upon account deletion, your personal data will be deactivated and restricted from further processing. Certain
          records will be retained for the periods specified above to comply with our legal obligations. At the end of
          all applicable retention periods, your data will be securely and permanently deleted or anonymised.
        </p>
      </Section>

      <HR />

      <Section title="7. Data Security">
        <p className="text-gray-700 leading-relaxed mb-4">
          We implement industry-standard and legally required security measures to protect your personal data against
          unauthorised access, disclosure, alteration, and destruction. These include:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li><strong>Password & PIN hashing:</strong> All passwords and PINs are hashed using Argon2 and are never stored or transmitted in plain text.</li>
          <li><strong>Biometric security:</strong> Biometric authentication uses public-key cryptography. Your biometric private key never leaves your device and is never transmitted to or stored on our servers.</li>
          <li><strong>Encryption in transit:</strong> All data transmitted between your device and our servers is encrypted using TLS 1.2 or higher (HTTPS).</li>
          <li><strong>Session security:</strong> Sessions are invalidated immediately upon logout and can be remotely revoked at any time.</li>
          <li><strong>Account lockout:</strong> Accounts are automatically locked after a defined number of consecutive failed authentication attempts.</li>
          <li><strong>Email validation:</strong> Disposable email addresses are blocked at registration to prevent fraudulent account creation.</li>
          <li><strong>Access controls:</strong> Internal access to personal data is restricted on a strict need-to-know basis, with all access logged and audited.</li>
        </ul>

        <SubSection title="7.1 Data Breach Notification">
          <p className="text-gray-700 leading-relaxed mb-2">
            In the event of a personal data breach that is likely to result in a risk to your rights and freedoms, we
            will:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Notify the relevant supervisory authority (Nigeria Data Protection Commission or applicable regulator) within 72 hours of becoming aware of the breach, where feasible.</li>
            <li>Notify affected users without undue delay, in clear and plain language, where the breach is likely to result in a high risk to their rights and freedoms.</li>
            <li>Maintain an internal record of all data breaches, including their nature, scope, effects, and remedial actions taken.</li>
          </ul>
        </SubSection>
      </Section>

      <HR />

      <Section title="8. Your Rights">
        <p className="text-gray-700 leading-relaxed mb-4">
          Depending on your jurisdiction, you have the following rights regarding your personal data:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li><strong>Right to Access:</strong> You may request a copy of the personal data we hold about you.</li>
          <li><strong>Right to Rectification:</strong> You may request correction of inaccurate or incomplete data.</li>
          <li><strong>Right to Erasure (&ldquo;Right to be Forgotten&rdquo;):</strong> You may request deletion of your account and associated personal data, subject to our legal retention obligations.</li>
          <li><strong>Right to Restriction:</strong> You may request that we restrict processing of your data in certain circumstances.</li>
          <li><strong>Right to Object:</strong> You may object to processing based on legitimate interests or for direct marketing purposes.</li>
          <li><strong>Right to Data Portability:</strong> You may request your personal data in a structured, commonly used, and machine-readable format.</li>
          <li><strong>Right to Withdraw Consent:</strong> Where processing is based on consent, you may withdraw it at any time without affecting the lawfulness of processing before withdrawal.</li>
          <li><strong>Right Not to Be Subject to Automated Decision-Making:</strong> You have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal or similarly significant effects concerning you.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          To exercise any of these rights, please contact us at{" "}
          <a href="mailto:privacy@looprail.xyz" className="text-[#5D26FF] hover:underline">privacy@looprail.xyz</a>.
          We will respond within 30 days. We may need to verify your identity before processing your request.
        </p>
        <p className="text-gray-700 leading-relaxed">
          <strong>Right to Lodge a Complaint:</strong> If you are dissatisfied with our handling of your personal data,
          you have the right to lodge a complaint with your national data protection authority. For users in Nigeria,
          this is the Nigeria Data Protection Commission (NDPC):{" "}
          <a href="https://www.ndpc.gov.ng" target="_blank" rel="noopener noreferrer" className="text-[#5D26FF] hover:underline">www.ndpc.gov.ng</a>.
        </p>
      </Section>

      <HR />

      <Section title="9. Automated Processing & Profiling">
        <p className="text-gray-700 leading-relaxed mb-4">
          Our fraud prevention and security systems use automated processing to analyse login behaviour, device
          identifiers, geolocation signals, and transaction patterns. This processing may result in your account being
          automatically locked or a transaction being automatically flagged or declined where a high fraud risk is
          detected.
        </p>
        <p className="text-gray-700 leading-relaxed mb-2">
          Where our systems make an automated decision that significantly affects you (e.g., account suspension), you
          have the right to:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Request human review of the automated decision;</li>
          <li>Express your point of view and contest the decision;</li>
          <li>Receive an explanation of how the decision was made.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          To exercise these rights, contact us at{" "}
          <a href="mailto:privacy@looprail.xyz" className="text-[#5D26FF] hover:underline">privacy@looprail.xyz</a>.
        </p>
      </Section>

      <HR />

      <Section title="10. Cookies & Session Management">
        <p className="text-gray-700 leading-relaxed">
          Our backend API does not use browser cookies for session management. Sessions are managed exclusively via
          JSON Web Tokens (JWT) transmitted in secure HTTP request headers. No persistent tracking cookies are placed
          on your device through our mobile App.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Firebase Cloud Messaging (FCM) uses device-level tokens to deliver push notifications. These tokens are
          refreshed automatically by the Firebase SDK and are not used for advertising or tracking purposes.
        </p>
      </Section>

      <HR />

      <Section title="11. Children's Privacy">
        <p className="text-gray-700 leading-relaxed">
          Our services are not directed at, and are not intended for use by, individuals under the age of 18. We do
          not knowingly collect personal data from minors. If you are under 18, you must not use our services or
          provide us with any personal data.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          If we become aware that we have inadvertently collected personal data from a person under 18, we will delete
          such data as soon as reasonably practicable. If you believe a minor has provided us with personal data,
          please contact us immediately at{" "}
          <a href="mailto:privacy@looprail.xyz" className="text-[#5D26FF] hover:underline">privacy@looprail.xyz</a>.
        </p>
      </Section>

      <HR />

      <Section title="12. California Residents — CCPA Rights">
        <p className="text-gray-700 leading-relaxed mb-4">
          If you are a California resident, you have specific rights under the California Consumer Privacy Act (CCPA)
          and the California Privacy Rights Act (CPRA), including:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>The right to know what personal data we collect, use, disclose, and sell.</li>
          <li>The right to request deletion of your personal data.</li>
          <li>The right to opt out of the sale or sharing of personal data.</li>
          <li>The right to non-discrimination for exercising your CCPA rights.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Looprail does not sell or share your personal data with third parties for cross-context behavioural
          advertising or commercial purposes. To exercise your California rights, contact us at{" "}
          <a href="mailto:privacy@looprail.xyz" className="text-[#5D26FF] hover:underline">privacy@looprail.xyz</a>.
        </p>
      </Section>

      <HR />

      <Section title="13. Changes to This Policy">
        <p className="text-gray-700 leading-relaxed mb-4">
          We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal
          requirements, or other factors. When we make material changes, we will:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Post the updated Privacy Policy on our website and within the App;</li>
          <li>Update the &ldquo;Last Updated&rdquo; date at the top of this document;</li>
          <li>Notify you via in-app notification and/or email at least 30 days before the changes take effect for material changes;</li>
          <li>Where required by law, obtain your renewed consent before the new processing begins.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          If you do not agree to the updated Privacy Policy, you must stop using our services and may request deletion
          of your account. Continued use of the service after the effective date of the new policy constitutes
          acceptance of the updated terms.
        </p>
      </Section>

      <HR />

      <Section title="14. Governing Law & Jurisdiction">
        <p className="text-gray-700 leading-relaxed">
          This Privacy Policy is governed by and construed in accordance with the laws of the Federal Republic of
          Nigeria, including the Nigeria Data Protection Act 2023 (NDPA) and any regulations issued thereunder. Any
          disputes arising from or in connection with this Privacy Policy shall be subject to the exclusive
          jurisdiction of the courts of the Federal Republic of Nigeria.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          For users accessing our services from outside Nigeria, we comply with applicable data protection laws of
          your jurisdiction to the extent required by law, including the GDPR for European Economic Area residents.
        </p>
      </Section>

      <HR />

      <Section title="15. Contact Us">
        <p className="text-gray-700 leading-relaxed mb-4">
          If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please
          contact us:
        </p>
        <div className="text-gray-700">
          <p><strong>Looprail Data Protection Team</strong></p>
          <p>Email: <a href="mailto:privacy@looprail.xyz" className="text-[#5D26FF] hover:underline">privacy@looprail.xyz</a></p>
          <p>DPO Email: <a href="mailto:dpo@looprail.xyz" className="text-[#5D26FF] hover:underline">dpo@looprail.xyz</a></p>
          <p>Website: <a href="https://looprail.xyz" target="_blank" rel="noopener noreferrer" className="text-[#5D26FF] hover:underline">https://looprail.xyz</a></p>
          <p>Response Time: Within 30 days of receipt of your request</p>
        </div>
        <p className="text-gray-500 text-sm mt-6 italic">
          This Privacy Policy was last updated on April 27, 2026 (Version 2.0).
        </p>
      </Section>
    </div>
  );
}
