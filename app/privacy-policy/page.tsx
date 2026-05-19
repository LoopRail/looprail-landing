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

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 font-fustat">
      <h1 className="text-4xl font-bold font-dm-sans text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-gray-500 mb-10">
        <strong>Effective Date:</strong> April 27, 2026 &mdash; <strong>Last Updated:</strong> April 27, 2026
      </p>

      <Section title="1. Introduction">
        <p className="text-gray-700 leading-relaxed">
          Looprail (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) operates a financial services platform that
          enables users to manage wallets, make deposits, and process withdrawals. This Privacy Policy explains how we
          collect, use, store, and protect your personal information when you use our services.
        </p>
      </Section>

      <Section title="2. Information We Collect">
        <SubSection title="2.1 Account & Identity Information">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Full name (first name, last name)</li>
            <li>Email address</li>
            <li>Username</li>
            <li>Gender</li>
            <li>Date of birth</li>
            <li>KYC (Know Your Customer) status</li>
          </ul>
        </SubSection>

        <SubSection title="2.2 Contact & Address Information">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Phone number</li>
            <li>Street address, city, state, postal code, and country</li>
          </ul>
        </SubSection>

        <SubSection title="2.3 Financial Information">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Wallet balances and transaction history (deposits, withdrawals)</li>
            <li>Bank account details used for transfers</li>
            <li>Exchange rates applied to transactions</li>
            <li>Ledger identity and transaction IDs</li>
          </ul>
        </SubSection>

        <SubSection title="2.4 Authentication & Security Data">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Hashed passwords and PINs (never stored in plain text)</li>
            <li>Biometric public keys (for device-based biometric authentication)</li>
            <li>OTP (one-time password) records</li>
            <li>Refresh tokens (stored as hashes)</li>
            <li>Failed login attempt counts and account lock timestamps</li>
          </ul>
        </SubSection>

        <SubSection title="2.5 Device & Session Information">
          <p className="text-gray-700 mb-2">When you log in, we collect:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>IP address</li>
            <li>Device ID, model, brand, manufacturer, name, and product</li>
            <li>Operating system version</li>
            <li>Platform (iOS, Android, etc.)</li>
            <li>User agent string</li>
            <li>FCM (Firebase Cloud Messaging) token for push notifications</li>
          </ul>
        </SubSection>

        <SubSection title="2.6 Geolocation Data">
          <p className="text-gray-700 mb-2">Derived from your IP address at login:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Country and country code</li>
            <li>Region and city</li>
            <li>Approximate latitude and longitude</li>
          </ul>
        </SubSection>

        <SubSection title="2.7 Usage Data">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Session activity and last-seen timestamps</li>
            <li>Onboarding responses</li>
            <li>Email notification preferences</li>
          </ul>
        </SubSection>
      </Section>

      <Section title="3. How We Use Your Information">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border border-gray-300 text-gray-700">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left font-dm-sans font-semibold">Purpose</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-dm-sans font-semibold">Data Used</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 px-4 py-2">Account creation and authentication</td><td className="border border-gray-300 px-4 py-2">Email, password hash, PIN hash, biometrics</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Identity verification (KYC)</td><td className="border border-gray-300 px-4 py-2">Name, date of birth, address, phone number</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Processing transactions</td><td className="border border-gray-300 px-4 py-2">Wallet data, bank details, transaction records</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Security and fraud prevention</td><td className="border border-gray-300 px-4 py-2">IP address, device info, geolocation, failed attempts</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Push and email notifications</td><td className="border border-gray-300 px-4 py-2">FCM token, email address, notification preferences</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Customer support</td><td className="border border-gray-300 px-4 py-2">Account details, session history</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Legal and regulatory compliance</td><td className="border border-gray-300 px-4 py-2">KYC data, transaction records</td></tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section title="4. Third-Party Services">
        <p className="text-gray-700 leading-relaxed mb-4">
          We share data with the following third-party providers to operate our services:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li><strong>Paystack</strong> &mdash; payment processing and bank transfers</li>
          <li><strong>Paycrest</strong> &mdash; additional payment processing</li>
          <li><strong>Blnk (Ledger Service)</strong> &mdash; financial ledger and transaction management</li>
          <li><strong>Blockrader</strong> &mdash; crypto wallet infrastructure</li>
          <li><strong>Firebase (FCM)</strong> &mdash; push notifications</li>
          <li><strong>Resend</strong> &mdash; transactional email delivery</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          Each provider has their own privacy policy and data processing terms. We only share the minimum data necessary
          for each service to function.
        </p>
      </Section>

      <Section title="5. Data Retention">
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Account data is retained for as long as your account is active.</li>
          <li>Session data is retained for security auditing purposes and purged periodically.</li>
          <li>Transaction records are retained as required by applicable financial regulations.</li>
          <li>OTP records are short-lived and expire automatically.</li>
          <li>If you delete your account, your data is deactivated. Some records may be retained to meet legal obligations.</li>
        </ul>
      </Section>

      <Section title="6. Data Security">
        <p className="text-gray-700 leading-relaxed mb-4">We implement the following security measures:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Passwords and PINs are hashed using Argon2 &mdash; they are never stored in plain text.</li>
          <li>Biometric authentication uses public-key cryptography; private keys never leave your device.</li>
          <li>All API communication is encrypted in transit (HTTPS/TLS).</li>
          <li>Sessions are invalidated on logout and can be remotely revoked.</li>
          <li>Account lockout is enforced after repeated failed authentication attempts.</li>
          <li>Disposable email addresses are blocked at registration.</li>
        </ul>
      </Section>

      <Section title="7. Your Rights">
        <p className="text-gray-700 leading-relaxed mb-4">
          Depending on your jurisdiction, you may have the right to:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li><strong>Access</strong> the personal data we hold about you</li>
          <li><strong>Correct</strong> inaccurate or incomplete data</li>
          <li><strong>Delete</strong> your account and associated data</li>
          <li><strong>Restrict</strong> or <strong>object</strong> to certain processing</li>
          <li><strong>Data portability</strong> &mdash; receive your data in a machine-readable format</li>
          <li><strong>Withdraw consent</strong> at any time where processing is based on consent</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          To exercise any of these rights, contact us at the address below.
        </p>
      </Section>

      <Section title="8. Cookies and Tracking">
        <p className="text-gray-700 leading-relaxed">
          Our backend API does not use browser cookies. Session management is handled via JWT access tokens and refresh
          tokens transmitted in request headers.
        </p>
      </Section>

      <Section title="9. Children&rsquo;s Privacy">
        <p className="text-gray-700 leading-relaxed">
          Our services are not directed at individuals under the age of 18. We do not knowingly collect personal data
          from minors. If you believe a minor has provided us with personal data, please contact us immediately.
        </p>
      </Section>

      <Section title="10. Changes to This Policy">
        <p className="text-gray-700 leading-relaxed">
          We may update this Privacy Policy from time to time. We will notify you of material changes via email or an
          in-app notification. Continued use of the service after changes take effect constitutes acceptance of the
          updated policy.
        </p>
      </Section>

      <Section title="11. Contact Us">
        <p className="text-gray-700 leading-relaxed mb-4">
          If you have questions or concerns about this Privacy Policy or how we handle your data, please contact us at:
        </p>
        <div className="text-gray-700">
          <p><strong>Looprail</strong></p>
          <p>Email: <a href="mailto:looprail@looprail.xyz" className="text-[#5D26FF] hover:underline">looprail@looprail.xyz</a></p>
          <p>Website: <a href="https://looprail.xyz" target="_blank" rel="noopener noreferrer" className="text-[#5D26FF] hover:underline">https://looprail.xyz</a></p>
        </div>
      </Section>
    </div>
  );
}
