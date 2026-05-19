import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions - Looprail",
  description: "Review the terms and conditions governing the use of Looprail's digital wallet services.",
};

const Section = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="mb-8">
    <h2 className="text-2xl font-bold font-dm-sans text-gray-900 mb-4">{title}</h2>
    {children}
  </section>
);

export default function TermsAndConditionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 font-fustat">
      <h1 className="text-4xl font-bold font-dm-sans text-gray-900 mb-2">Terms and Conditions</h1>
      <p className="text-gray-500 mb-10"><strong>Last updated:</strong> April 27, 2026</p>

      <p className="text-gray-700 leading-relaxed mb-8">
        These Terms and Conditions (&ldquo;Terms&rdquo;) constitute a binding agreement between you
        (&ldquo;User&rdquo;, &ldquo;you&rdquo;, or &ldquo;your&rdquo;) and Looprail (&ldquo;Looprail&rdquo;,
        &ldquo;the Company&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) governing your use of
        our mobile application, digital wallets, and all related products and services (collectively, the
        &ldquo;Services&rdquo;).
      </p>

      <p className="text-gray-700 leading-relaxed mb-10">
        By using any of our Services, you acknowledge that you have read, understood, and accepted the terms,
        conditions, notices, and disclaimers contained in this document and in our Privacy Policy.
      </p>

      <hr className="border-gray-300 mb-8" />

      <Section title="Who We Are">
        <p className="text-gray-700 leading-relaxed">
          Looprail is a financial technology company that provides users with digital wallet infrastructure and
          payment solutions. Our Services allow users to fund wallets with supported assets, withdraw funds to bank
          accounts, and manage their finances through a secure, regulated platform.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Looprail operates in compliance with applicable financial laws and regulations and implements processes to
          conform to Anti-Money Laundering (AML) and Combating the Financing of Terrorism (CFT) requirements of
          financial regulators and law enforcement agencies.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Eligibility">
        <p className="text-gray-700 leading-relaxed mb-4">
          To access and use the Looprail platform, you must acknowledge and agree to the following conditions:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>You must create an account using complete, truthful, and up-to-date personal information.</li>
          <li>You must be 18 years of age or older.</li>
          <li>You must have the legal capacity to enter into a binding contract under the laws of your jurisdiction.</li>
          <li>Access must not be through automated or non-human means (e.g., bots or scripts).</li>
          <li>You agree to undergo identity verification (KYC) and data security checks as required by Looprail.</li>
          <li>You agree to comply with these Terms and all applicable laws and regulations.</li>
          <li>You must not be located in, or a national or resident of, any jurisdiction where use of the Services is prohibited by applicable law.</li>
        </ul>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Restricted Jurisdictions">
        <p className="text-gray-700 leading-relaxed">
          Looprail Services are not available in jurisdictions restricted by our compliance and verification partners.
          These include, but are not limited to: Belarus, Burundi, Central African Republic, Cuba, Iran, Libya,
          Myanmar (Burma), North Korea, Russia, Somalia, South Sudan, Sudan, Syrian Arab Republic, Ukraine,
          Venezuela, Zimbabwe, and any other jurisdictions listed or updated by our third-party verification
          providers in line with international sanctions requirements.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Assumption of Risk">
        <p className="text-gray-700 leading-relaxed">
          Users acknowledge that the use of digital assets and blockchain-based transactions inherently carries
          operational, market, and technological risks, including but not limited to price volatility, liquidity
          fluctuations, and transaction delays. Users also understand and accept the cybersecurity risks associated
          with online financial platforms.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          You are responsible for safeguarding your account credentials, PIN, and device. Looprail will not be liable
          for unauthorised access resulting from your negligence, including the sharing of passwords or PINs.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          By accessing or transacting on the Looprail platform, you expressly agree that you assume full
          responsibility for your financial decisions. Looprail shall not be held liable for any loss, damage, or
          liability arising directly or indirectly from such activities.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Account Creation and Verification (KYC)">
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Account Creation:</strong> To access Looprail Services, you must download the mobile application
          and create an account. Registration requires a valid email address, which will be verified through a
          One-Time Password (OTP). Disposable or temporary email addresses are not permitted.
        </p>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Identity Verification (KYC):</strong> To comply with applicable legal and regulatory requirements,
          all users are required to complete identity verification before their wallet can be fully accessed. This
          process involves the submission of valid identification documents and is essential to ensuring the lawful,
          secure, and responsible use of our Services.
        </p>
        <p className="text-gray-700 leading-relaxed mb-2">
          <strong>Required Information:</strong>
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Full name (first and last name)</li>
          <li>Date of birth</li>
          <li>Phone number</li>
          <li>Email address</li>
          <li>Residential address (street, city, state, postal code, country)</li>
          <li>Gender</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-2">
          <strong>Accepted Identification Documents:</strong>
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Passport</li>
          <li>National Identity document</li>
          <li>Driver&rsquo;s licence</li>
          <li>Residency permit</li>
        </ul>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Use of Services">
        <p className="text-gray-700 leading-relaxed mb-4">
          Looprail operates as a digital payment and wallet service provider. The platform&rsquo;s functions are
          limited to enabling users to store, fund, and withdraw assets through a regulated and compliant payment
          infrastructure.
        </p>
        <p className="text-gray-700 leading-relaxed mb-2">The specific services available to users include:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li><strong>Wallet Funding (Deposits):</strong> Users may fund their Looprail wallets using supported assets or approved payment methods via our integrated payment partners.</li>
          <li><strong>Withdrawals:</strong> Users may withdraw funds from their Looprail wallet to a verified bank account. Completion of KYC verification is required before withdrawals can be processed.</li>
          <li><strong>Transaction History:</strong> Users may view a full history of their deposits, withdrawals, and wallet activity within the application.</li>
          <li><strong>Notifications:</strong> Users may receive push notifications and email notifications for account activity, subject to their notification preferences.</li>
        </ul>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Fees and Charges">
        <p className="text-gray-700 leading-relaxed">
          Looprail is committed to transparency in its fee structure. Certain services may attract fees, including
          but not limited to:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
          <li>Currency conversion fees</li>
          <li>Third-party payment processing fees (e.g., fees charged by Paystack or Paycrest)</li>
          <li>Cross-border transaction fees</li>
          <li>Any other fees disclosed to you at the time of the transaction</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          All applicable fees will be clearly communicated before a transaction is confirmed. Looprail reserves the
          right to update its fee schedule with reasonable notice.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="User Responsibilities and Prohibited Conduct">
        <p className="text-gray-700 leading-relaxed mb-4">
          Users must maintain the confidentiality of their account credentials, PIN, and access devices. The use of
          Looprail for any illegal, fraudulent, or unethical activity is strictly prohibited. This includes, but is
          not limited to:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Money laundering, terrorism financing, or any transaction that violates AML/CFT laws</li>
          <li>Funding or supporting gambling, narcotics, weapons, or human trafficking</li>
          <li>Engaging in fraudulent chargebacks, scams, or impersonation of Looprail or third parties</li>
          <li>Circumventing identity verification or transaction monitoring procedures</li>
          <li>Using the platform in any manner that could damage, disable, or impair the Services</li>
          <li>Providing false, inaccurate, or misleading information during registration or verification</li>
        </ul>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Third-Party Services">
        <p className="text-gray-700 leading-relaxed mb-4">
          Looprail integrates with third-party service providers to deliver its Services. These include:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li><strong>Paystack</strong> &mdash; payment processing and bank transfers</li>
          <li><strong>Paycrest</strong> &mdash; additional payment processing and off-ramp services</li>
          <li><strong>Blnk (Ledger Service)</strong> &mdash; financial ledger and transaction management</li>
          <li><strong>Blockrader</strong> &mdash; crypto wallet infrastructure</li>
          <li><strong>Firebase (FCM)</strong> &mdash; push notifications</li>
          <li><strong>Resend</strong> &mdash; transactional email delivery</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          Your use of these third-party services is subject to their respective terms and privacy policies. Looprail
          is not responsible for the actions, content, or policies of these third parties.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Disclaimer of Warranties">
        <p className="text-gray-700 leading-relaxed">
          The Services offered by Looprail are provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo;
          basis, without any express or implied warranties of any kind. Looprail does not warrant or guarantee that
          the platform or any of its features will be error-free, uninterrupted, or completely secure from
          unauthorised access, hacking, or data breaches.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          By accessing or using Looprail, users expressly acknowledge and agree that they do so at their own risk.
          Looprail, its affiliates, officers, employees, and partners shall not be held liable for any direct,
          indirect, incidental, consequential, or special damages or losses arising from the use, inability to use,
          or reliance upon Looprail&rsquo;s Services.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Limitation of Liability">
        <p className="text-gray-700 leading-relaxed">
          To the fullest extent permitted by applicable law, Looprail, its affiliates, directors, officers,
          employees, and agents shall not be liable for any indirect, incidental, consequential, exemplary, special,
          or punitive damages arising out of or in connection with the use or inability to use the Services, including
          but not limited to loss of funds, loss of data, or loss of business opportunity.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Dispute Resolution">
        <p className="text-gray-700 leading-relaxed">
          Users who experience issues, discrepancies, or dissatisfaction with any Looprail service are encouraged to
          first contact our Customer Support Team through the official in-app support channel or via email at
          <a href="mailto:support@looprail.xyz" className="text-[#5D26FF] hover:underline"> support@looprail.xyz</a>.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          All complaints or dispute notifications must include sufficient details &mdash; such as the transaction
          reference, date, and a clear description of the issue &mdash; to enable effective review and resolution. We
          will endeavour to resolve disputes within a reasonable timeframe.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Intellectual Property">
        <p className="text-gray-700 leading-relaxed">
          All content, features, branding, and functionality of the Looprail platform &mdash; including but not
          limited to the application, design, text, graphics, and software &mdash; are owned by or licensed to
          Looprail and are protected by applicable intellectual property laws. You may not reproduce, distribute, or
          create derivative works without our express written permission.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Privacy">
        <p className="text-gray-700 leading-relaxed">
          Your use of the Services is governed by our{" "}
          <a href="/privacy-policy" className="text-[#5D26FF] hover:underline">Privacy Policy</a>, which is
          incorporated into these Terms by reference. By using the Services, you consent to the collection and use of
          your information as described in the Privacy Policy.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Account Suspension and Termination">
        <p className="text-gray-700 leading-relaxed">
          These Terms shall remain in full force and effect for as long as you access or use the Looprail platform.
          Looprail reserves the right, at its sole discretion and without prior notice, to deny access, restrict,
          suspend, or terminate your account where necessary &mdash; including, but not limited to, instances
          involving:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
          <li>Violations of these Terms</li>
          <li>Suspicious or fraudulent activity</li>
          <li>Failure to complete required identity verification</li>
          <li>Breaches of applicable laws and regulations</li>
          <li>Extended periods of inactivity</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          Upon termination, your right to use the Services ceases immediately. Looprail may retain certain data as
          required by law or for legitimate business purposes.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Changes to These Terms">
        <p className="text-gray-700 leading-relaxed">
          We reserve the right to modify these Terms at any time. We will notify you of material changes via email
          or an in-app notification. Continued use of the Services after changes take effect constitutes your
          acceptance of the updated Terms. It is your responsibility to review these Terms periodically.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Governing Law">
        <p className="text-gray-700 leading-relaxed">
          These Terms and your use of the platform are governed by and construed in accordance with the laws of
          Nigeria, without regard to its conflict of law principles.
        </p>
      </Section>

      <hr className="border-gray-300 mb-8" />

      <Section title="Contact Us">
        <p className="text-gray-700 leading-relaxed mb-4">
          If you have any questions about these Terms and Conditions, please contact us at:
        </p>
        <div className="text-gray-700">
          <p><strong>Looprail</strong></p>
          <p>Email: <a href="mailto:legal@looprail.xyz" className="text-[#5D26FF] hover:underline">legal@looprail.xyz</a></p>
          <p>Website: <a href="https://looprail.xyz" target="_blank" rel="noopener noreferrer" className="text-[#5D26FF] hover:underline">https://looprail.xyz</a></p>
        </div>
      </Section>
    </div>
  );
}
