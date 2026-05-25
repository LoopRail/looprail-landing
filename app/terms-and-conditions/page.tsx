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

export default function TermsAndConditionsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 font-fustat">
      <h1 className="text-4xl font-bold font-dm-sans text-gray-900 mb-2">
        LOOPRAIL TERMS &amp; CONDITIONS OF SERVICE
      </h1>
      <p className="text-gray-500 mb-10">
        <strong>Effective Date:</strong> April 27, 2026 &mdash;{" "}
        <strong>Last Updated:</strong> April 27, 2026 (Version 2.0)
      </p>

      <Callout>
        <p className="font-bold mb-1">PLAIN-LANGUAGE SUMMARY &mdash; Please read this before anything else</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>Looprail is a digital wallet and payment platform &mdash; not a bank.</li>
          <li>You must be 18+ and pass identity verification (KYC) to use the full service.</li>
          <li>Transactions may be irreversible. Always double-check recipient details before confirming.</li>
          <li>We do not give investment advice or guarantee any financial outcome.</li>
          <li>We may freeze or report accounts to comply with Nigerian financial regulations.</li>
          <li>If your account is closed, any available balance will be returned to you (see Section 15).</li>
          <li>If something goes wrong, contact us first &mdash; we aim to resolve all issues within 5 business days.</li>
        </ol>
        <p className="italic mt-2 text-gray-500">This summary is for quick reference only. The full terms below are the legally binding agreement.</p>
      </Callout>

      <HR />

      <Section title="1. Introduction">
        <p className="text-gray-700 leading-relaxed">
          These Terms and Conditions (&ldquo;Terms&rdquo;) form a legally binding agreement between you
          (&ldquo;User&rdquo;, &ldquo;you&rdquo;, or &ldquo;your&rdquo;) and Looprail (&ldquo;we&rdquo;,
          &ldquo;our&rdquo;, or &ldquo;us&rdquo;), governing your access to and use of our mobile application,
          digital wallets, and all related products and services (collectively, the &ldquo;Services&rdquo;).
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          By creating an account or using any part of our Services, you confirm that you have read, understood, and
          agreed to these Terms. If you do not agree, you must not use the Services.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          These Terms should be read alongside our{" "}
          <a href="/privacy-policy" className="text-[#5D26FF] hover:underline">Privacy Policy</a>, which is
          incorporated by reference and forms part of this agreement.
        </p>
      </Section>

      <HR />

      <Section title="2. Who We Are">
        <p className="text-gray-700 leading-relaxed">
          Looprail is a financial technology (fintech) company that provides digital wallet infrastructure and payment
          solutions. Our Services enable users to fund wallets, store value, transfer funds, make withdrawals to bank
          accounts, and manage financial transactions through a secure, compliance-driven platform.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Looprail operates in accordance with applicable Nigerian financial regulations and implements Anti-Money
          Laundering (AML) and Combating the Financing of Terrorism (CFT) procedures as required by law.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4 font-semibold">
          Important: Looprail is not a bank or deposit-taking institution. We do not provide savings accounts,
          loans, or investment products. Funds held in your wallet are not covered by the Nigerian Deposit Insurance
          Corporation (NDIC) guarantee scheme.
        </p>
      </Section>

      <HR />

      <Section title="3. Eligibility">
        <p className="text-gray-700 leading-relaxed mb-4">
          To create an account and use our Services, you must meet all of the following criteria:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li><strong>Age:</strong> You must be at least 18 years old.</li>
          <li><strong>Legal capacity:</strong> You must have the legal capacity to enter into a binding contract under applicable law.</li>
          <li><strong>Accurate information:</strong> All information you provide must be accurate, current, and complete.</li>
          <li><strong>KYC compliance:</strong> You must successfully complete identity verification when required.</li>
          <li><strong>Jurisdiction:</strong> You must not be located in, a citizen of, or otherwise associated with a restricted jurisdiction (see Section 5).</li>
          <li><strong>Lawful use:</strong> You must use the Services only for lawful purposes.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          We reserve the right to refuse access to any person who does not meet these criteria, without being required
          to give a reason.
        </p>
      </Section>

      <HR />

      <Section title="4. Account Creation & Security">
        <SubSection title="4.1 Creating Your Account">
          <p className="text-gray-700 leading-relaxed">
            To access the Services, you must register for an account by providing your name, email address, phone
            number, and other information we may reasonably request. You agree that all information you provide is
            truthful and that you will keep it up to date.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4">
            One person may hold only one active account. Creating duplicate or fictitious accounts is prohibited and
            may result in immediate termination of all associated accounts.
          </p>
        </SubSection>
        <SubSection title="4.2 Your Security Responsibilities">
          <p className="text-gray-700 leading-relaxed mb-2">You are solely responsible for:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li><strong>Keeping credentials confidential:</strong> Do not share your password, PIN, or OTP with anyone &mdash; including anyone claiming to be a Looprail employee.</li>
            <li><strong>Securing your device:</strong> Ensure that your phone or device is adequately secured, especially where biometric authentication is enabled.</li>
            <li><strong>Authorising all activity:</strong> All activity carried out under your account credentials is assumed to be authorised by you unless you notify us otherwise.</li>
            <li><strong>Reporting compromise promptly:</strong> If you believe your account has been accessed without your authorisation, contact us immediately at <a href="mailto:security@looprail.xyz" className="text-[#5D26FF] hover:underline">security@looprail.xyz</a>.</li>
          </ul>
        </SubSection>
        <SubSection title="4.3 Our Security Measures">
          <p className="text-gray-700 leading-relaxed">
            We implement industry-standard security including password hashing (Argon2), TLS-encrypted communications,
            session invalidation on logout, account lockout after repeated failed attempts, and device-level biometric
            authentication. Full details are in our Privacy Policy.
          </p>
        </SubSection>
      </Section>

      <HR />

      <Section title="5. Restricted Jurisdictions">
        <p className="text-gray-700 leading-relaxed mb-4">
          The Services are not available to users who are located in, citizens of, or otherwise connected to
          jurisdictions that are subject to international sanctions, export controls, or regulatory restrictions.
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300 text-gray-700 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Category</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Jurisdiction / Entity</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 px-4 py-2">OFAC Sanctioned Countries</td><td className="border border-gray-300 px-4 py-2">Iran, North Korea, Cuba, Syria, Russia, Belarus</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">EU / UN Sanctions List</td><td className="border border-gray-300 px-4 py-2">Any jurisdiction subject to active UN or EU comprehensive sanctions</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Other restrictions</td><td className="border border-gray-300 px-4 py-2">Any country or region where Looprail determines that providing financial services would violate applicable law</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed">
          This list may be updated at any time to reflect changes in applicable sanctions regimes. By using the
          Services, you confirm that you are not subject to any of these restrictions. We reserve the right to block
          access and freeze accounts where we have reason to believe a restriction applies.
        </p>
      </Section>

      <HR />

      <Section title="6. Identity Verification (KYC)">
        <p className="text-gray-700 leading-relaxed mb-4">
          We are required by law to verify the identity of our users. To access the full functionality of the
          Services, you must complete our Know Your Customer (KYC) verification process, which may include providing:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Government-issued photo ID (e.g., NIN, passport, driver&rsquo;s licence)</li>
          <li>Proof of address (e.g., utility bill, bank statement)</li>
          <li>A selfie or liveness check</li>
          <li>Any additional documents we reasonably request</li>
        </ul>
        <div className="bg-yellow-50 border border-yellow-200 p-4 mb-4 text-gray-700 text-sm">
          <p className="font-semibold mb-1">Your KYC obligations</p>
          <ul className="list-disc list-inside space-y-1">
            <li>You must provide accurate, genuine documents. Submitting false or altered documents is a criminal offence.</li>
            <li>Failure to complete or maintain KYC may result in restricted access, account suspension, or termination.</li>
            <li>Where we are required by law to report KYC findings to a regulatory authority, we will do so without notifying you.</li>
          </ul>
        </div>
        <p className="text-gray-700 leading-relaxed">
          We may at any time request additional documentation, update our verification requirements in response to
          regulatory changes, or repeat verification.
        </p>
      </Section>

      <HR />

      <Section title="7. Services Offered">
        <SubSection title="7.1 What We Provide">
          <p className="text-gray-700 leading-relaxed mb-2">Looprail currently offers the following services:</p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li><strong>Wallet funding:</strong> Deposit funds into your Looprail wallet via supported payment methods.</li>
            <li><strong>Value storage:</strong> Hold funds in your wallet for future use.</li>
            <li><strong>Transfers:</strong> Send funds to other Looprail users or to external bank accounts.</li>
            <li><strong>Withdrawals:</strong> Withdraw your wallet balance to a registered Nigerian bank account.</li>
            <li><strong>Transaction history:</strong> View a full record of your wallet activity.</li>
          </ul>
        </SubSection>
        <SubSection title="7.2 What We Do Not Provide">
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Investment advice or portfolio management</li>
            <li>Guaranteed returns or financial outcomes</li>
            <li>Banking, lending, or deposit-taking services (unless separately licensed and stated)</li>
            <li>Insurance on wallet balances</li>
          </ul>
        </SubSection>
        <SubSection title="7.3 Service Changes">
          <p className="text-gray-700 leading-relaxed">
            We may at any time add, modify, suspend, or discontinue any feature or service. Where a change materially
            affects your use of the platform, we will provide at least 14 days&rsquo; notice, except where an
            immediate change is required for legal or security reasons.
          </p>
        </SubSection>
      </Section>

      <HR />

      <Section title="8. Transactions">
        <SubSection title="8.1 Transaction Finality">
          <p className="text-gray-700 leading-relaxed mb-2">
            Once a transaction is confirmed and processed, it may be irreversible. Before authorising any transaction,
            you must carefully verify:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>The recipient&rsquo;s account details (name, account number, or wallet ID)</li>
            <li>The transaction amount and applicable currency</li>
            <li>Any fees that will be charged</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            Looprail is not liable for losses resulting from transactions made with incorrect details. It is your
            responsibility to ensure all inputs are accurate before confirmation.
          </p>
        </SubSection>
        <SubSection title="8.2 Transaction Limits">
          <p className="text-gray-700 leading-relaxed">
            Your account may be subject to transaction limits based on your KYC verification tier, regulatory
            requirements, or risk assessment. Applicable limits will be displayed within the App and may be updated
            from time to time.
          </p>
        </SubSection>
        <SubSection title="8.3 Failed & Delayed Transactions">
          <p className="text-gray-700 leading-relaxed">
            Transactions may fail or be delayed due to system issues, third-party provider failures, network
            congestion, or regulatory holds. Where a transaction fails and funds have been debited from your wallet,
            we will investigate and, where appropriate, reverse the transaction within 5 business days. Contact{" "}
            <a href="mailto:support@looprail.xyz" className="text-[#5D26FF] hover:underline">support@looprail.xyz</a>{" "}
            to report a failed transaction.
          </p>
        </SubSection>
        <SubSection title="8.4 Suspicious or Flagged Transactions">
          <p className="text-gray-700 leading-relaxed mb-2">
            We actively monitor all transactions for fraud, AML/CFT compliance, and sanctions screening. Where a
            transaction is flagged, we may:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li>Place a temporary hold on the transaction or your account</li>
            <li>Request additional information or documentation from you</li>
            <li>Report the transaction to the relevant regulatory authority (e.g., NFIU)</li>
            <li>Cancel or reverse the transaction where required</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mt-4">
            We may not always be able to disclose the reason for a flag or hold due to legal restrictions.
          </p>
        </SubSection>
      </Section>

      <HR />

      <Section title="9. Fees & Charges">
        <p className="text-gray-700 leading-relaxed mb-4">
          By using the Services, you agree to pay all applicable fees. Our current fee schedule is available within
          the App and at https://looprail.xyz/fees. Fees may include:
        </p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300 text-gray-700 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Fee Type</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 px-4 py-2">Processing fee</td><td className="border border-gray-300 px-4 py-2">Charged per transaction for payment processing</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Currency conversion</td><td className="border border-gray-300 px-4 py-2">Applied when funds are exchanged between currencies</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Network/blockchain fee</td><td className="border border-gray-300 px-4 py-2">Third-party fees for on-chain transactions (where applicable)</td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Third-party fees</td><td className="border border-gray-300 px-4 py-2">Fees charged by payment processors or infrastructure providers</td></tr>
            </tbody>
          </table>
        </div>
        <p className="text-gray-700 leading-relaxed">
          All fees will be clearly disclosed to you before you confirm a transaction. We reserve the right to update
          our fee schedule at any time, with 14 days&rsquo; notice for material changes.
        </p>
        <p className="text-gray-700 leading-relaxed mt-4">
          Fees are non-refundable unless a transaction failure was directly caused by Looprail&rsquo;s error.
        </p>
      </Section>

      <HR />

      <Section title="10. Regulatory Compliance — AML & CFT">
        <p className="text-gray-700 leading-relaxed mb-4">
          Looprail is obligated to comply with all applicable Nigerian and international financial regulations,
          including:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>The Money Laundering (Prevention and Prohibition) Act 2022</li>
          <li>The Terrorism (Prevention and Prohibition) Act 2022</li>
          <li>Central Bank of Nigeria (CBN) regulations and circulars</li>
          <li>Financial Intelligence Unit (NFIU) reporting obligations</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-2">
          As a result, we may without prior notice:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li><strong>Monitor transactions:</strong> All transactions are subject to automated and manual monitoring for suspicious activity.</li>
          <li><strong>Freeze or restrict accounts:</strong> Where legally required or where fraud/AML risk is detected.</li>
          <li><strong>File reports:</strong> Submit Suspicious Transaction Reports (STRs) or Currency Transaction Reports (CTRs) to the NFIU or other relevant authorities.</li>
          <li><strong>Withhold funds:</strong> Retain funds where required by a court order, regulatory directive, or law enforcement request.</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Your acceptance of these Terms constitutes your acknowledgement of, and consent to, these compliance
          obligations. We will not be liable for any loss or inconvenience caused by legally required compliance
          actions.
        </p>
      </Section>

      <HR />

      <Section title="11. Prohibited Conduct">
        <p className="text-gray-700 leading-relaxed mb-4">
          You agree that you will not use the Services for any of the following:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Money laundering, terrorism financing, or any financial crime</li>
          <li>Fraud, identity theft, or impersonation</li>
          <li>Engaging in transactions involving the proceeds of crime</li>
          <li>Circumventing or attempting to bypass our security, KYC, or AML/CFT systems</li>
          <li>Creating multiple accounts or fictitious identities</li>
          <li>Providing false, misleading, or incomplete information</li>
          <li>Interfering with or disrupting the App or its infrastructure</li>
          <li>Reverse engineering, decompiling, or modifying any part of the Services</li>
          <li>Using automated tools (bots, scrapers, etc.) to access the Services without authorisation</li>
          <li>Using the Services in any jurisdiction where doing so is prohibited by local law</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          Violation of any of the above may result in immediate account suspension, termination, reporting to law
          enforcement, and/or legal action. We reserve the right to report any suspected illegal activity to
          appropriate authorities.
        </p>
      </Section>

      <HR />

      <Section title="12. Intellectual Property">
        <p className="text-gray-700 leading-relaxed mb-4">
          All intellectual property rights in the Services &mdash; including the app design, code, logos, trademarks,
          written content, and trade secrets &mdash; are owned by or licensed to Looprail. Nothing in these Terms
          grants you any right, title, or interest in our intellectual property.
        </p>
        <p className="text-gray-700 leading-relaxed mb-2">You may not, without our prior written consent:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Copy, reproduce, or duplicate any part of the Services</li>
          <li>Modify, adapt, or create derivative works</li>
          <li>Distribute, resell, or sublicense the Services or any of its components</li>
          <li>Reverse engineer or attempt to extract the source code of the App</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          You retain ownership of any content you upload to the platform (e.g., identification documents). By
          submitting such content, you grant us a limited licence to use it solely for the purposes of providing the
          Services.
        </p>
      </Section>

      <HR />

      <Section title="13. Third-Party Services & Integrations">
        <p className="text-gray-700 leading-relaxed mb-4">
          Looprail integrates with third-party providers to deliver core functionality, including payment processing,
          ledger management, wallet infrastructure, push notifications, and email delivery. A full list of our current
          providers is available in our Privacy Policy.
        </p>
        <p className="text-gray-700 leading-relaxed mb-2">You acknowledge that:</p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Third-party services are governed by their own terms and privacy policies</li>
          <li>We are not responsible for the availability, accuracy, or actions of third-party services</li>
          <li>Outages or failures by third-party providers may affect the availability of our Services</li>
          <li>Your data may be shared with third-party providers as described in our Privacy Policy</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          We exercise reasonable care in selecting and monitoring our third-party providers, and all providers are
          bound by Data Processing Agreements aligned with applicable law.
        </p>
      </Section>

      <HR />

      <Section title="14. Service Availability & Maintenance">
        <p className="text-gray-700 leading-relaxed mb-4">
          We aim to keep the Services available at all times, but we cannot guarantee uninterrupted access. The
          Services may be unavailable or degraded due to:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Scheduled or emergency maintenance</li>
          <li>Third-party infrastructure failures</li>
          <li>Cyberattacks or security incidents</li>
          <li>Force majeure events (see Section 21)</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Where planned maintenance will significantly affect the Services, we will endeavour to provide advance
          notice within the App. We will not be liable for losses arising from service unavailability outside our
          reasonable control.
        </p>
      </Section>

      <HR />

      <Section title="15. Account Suspension, Closure & Return of Funds">
        <SubSection title="15.1 Suspension">
          <p className="text-gray-700 leading-relaxed mb-2">
            We may suspend your account temporarily where we suspect:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>Fraudulent or suspicious activity</li>
            <li>A violation of these Terms</li>
            <li>A legal or regulatory requirement to restrict activity</li>
            <li>Your account may have been compromised</li>
          </ul>
          <p className="text-gray-700 leading-relaxed">
            During suspension, you may not be able to access your funds. We will notify you of a suspension where
            legally permitted to do so and will aim to resolve the matter promptly.
          </p>
        </SubSection>
        <SubSection title="15.2 Termination by Looprail">
          <p className="text-gray-700 leading-relaxed mb-2">
            We may permanently close your account where:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
            <li>You have materially violated these Terms</li>
            <li>We are required to do so by law or a court order</li>
            <li>You fail to complete or maintain required KYC verification</li>
            <li>Continued maintenance of your account would expose Looprail to unacceptable legal, regulatory, or reputational risk</li>
          </ul>
        </SubSection>
        <SubSection title="15.3 Termination by You">
          <p className="text-gray-700 leading-relaxed">
            You may close your account at any time by contacting{" "}
            <a href="mailto:support@looprail.xyz" className="text-[#5D26FF] hover:underline">support@looprail.xyz</a>{" "}
            or using the account deletion feature within the App.
          </p>
        </SubSection>
        <SubSection title="15.4 Return of Funds on Closure">
          <div className="bg-blue-50 border border-blue-200 p-4 text-gray-700 text-sm">
            <p className="font-semibold mb-1">What happens to your balance when your account is closed?</p>
            <ul className="list-disc list-inside space-y-1">
              <li>If your account is closed &mdash; whether by you or by us &mdash; we will return any available balance to your verified bank account within 10 business days, after deducting any outstanding fees.</li>
              <li>If we cannot complete a return (e.g., no verified bank on file), we will attempt to contact you to arrange a suitable method.</li>
              <li>Where a hold applies due to a regulatory order, funds will be returned upon resolution of the relevant matter.</li>
              <li>We will not return funds that are subject to a legal freeze, court order, or AML/CFT investigation.</li>
            </ul>
          </div>
        </SubSection>
      </Section>

      <HR />

      <Section title="16. Disclaimer of Warranties">
        <p className="text-gray-700 leading-relaxed">
          The Services are provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo; without warranties of any
          kind, whether express, implied, or statutory. To the fullest extent permitted by law, Looprail expressly
          disclaims all warranties, including:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mt-4">
          <li>Warranties of merchantability, fitness for a particular purpose, or non-infringement</li>
          <li>Warranties regarding the accuracy, reliability, completeness, or timeliness of any content or data within the Services</li>
          <li>Warranties that the Services will be uninterrupted, secure, or error-free</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          Nothing in this clause limits any statutory rights you may have under applicable Nigerian consumer
          protection law.
        </p>
      </Section>

      <HR />

      <Section title="17. Limitation of Liability">
        <p className="text-gray-700 leading-relaxed mb-4">
          To the fullest extent permitted by applicable law, Looprail, its directors, officers, employees, agents,
          and affiliates shall not be liable for:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Indirect, incidental, special, consequential, or punitive damages</li>
          <li>Loss of profits, revenue, or business opportunity</li>
          <li>Loss of data or goodwill</li>
          <li>Losses arising from your reliance on the Services for any particular purpose</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-2 font-semibold">
          Important exceptions &mdash; we do not limit liability for:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Losses caused directly by our fraud or wilful misconduct</li>
          <li>Death or personal injury caused by our negligence</li>
          <li>Any liability that cannot be excluded or limited under applicable Nigerian law</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mb-4">
          <strong>Specific note on transaction losses:</strong> Looprail will not be liable for transaction losses
          resulting from incorrect recipient details you provided, your failure to secure your account credentials,
          or actions taken in compliance with applicable law (e.g., account freezes required by a regulator).
        </p>
        <p className="text-gray-700 leading-relaxed">
          Where we are found liable despite the above, our total liability to you in respect of any single event or
          series of related events shall not exceed the greater of: (a) the value of the transaction(s) directly
          giving rise to the claim, or (b) &#8358;50,000 (Fifty Thousand Naira).
        </p>
      </Section>

      <HR />

      <Section title="18. Indemnification">
        <p className="text-gray-700 leading-relaxed mb-4">
          You agree to indemnify, defend, and hold harmless Looprail and its affiliates, officers, directors,
          employees, and agents from any claims, liabilities, damages, losses, costs, and expenses (including
          reasonable legal fees) arising from:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Your use of the Services</li>
          <li>Your violation of these Terms</li>
          <li>Your violation of any applicable law or third-party rights</li>
          <li>Any false or misleading information you provided</li>
        </ul>
        <p className="text-gray-700 leading-relaxed mt-4">
          This obligation survives the termination of your account or these Terms.
        </p>
      </Section>

      <HR />

      <Section title="19. Disputes & Complaint Resolution">
        <SubSection title="19.1 Contact Us First">
          <p className="text-gray-700 leading-relaxed mb-2">
            If you have a dispute, complaint, or concern, please contact us first. Most issues can be resolved
            quickly and informally.
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li><strong>Email:</strong> <a href="mailto:support@looprail.xyz" className="text-[#5D26FF] hover:underline">support@looprail.xyz</a></li>
            <li><strong>Response time:</strong> We aim to acknowledge all complaints within 2 business days and resolve them within 5 business days.</li>
          </ul>
        </SubSection>
        <SubSection title="19.2 Formal Dispute Process">
          <p className="text-gray-700 leading-relaxed mb-2">
            If informal resolution is unsuccessful, disputes shall be subject to the following process:
          </p>
          <ul className="list-disc list-inside text-gray-700 space-y-1">
            <li><strong>Step 1 &mdash; Written Notice:</strong> You must send a formal written complaint to <a href="mailto:legal@looprail.xyz" className="text-[#5D26FF] hover:underline">legal@looprail.xyz</a> describing the nature of the dispute, the resolution you seek, and supporting evidence. We will respond within 10 business days.</li>
            <li><strong>Step 2 &mdash; Mediation:</strong> If the matter remains unresolved, either party may refer the dispute to a mutually agreed mediator. Mediation costs shall be shared equally unless the mediator directs otherwise.</li>
            <li><strong>Step 3 &mdash; Litigation:</strong> If mediation fails, either party may pursue resolution through the courts of the Federal Republic of Nigeria, in accordance with Section 20 (Governing Law).</li>
          </ul>
        </SubSection>
        <SubSection title="19.3 Regulatory Complaints">
          <p className="text-gray-700 leading-relaxed">
            If you believe Looprail has violated applicable financial regulations, you may also report the matter to
            the relevant Nigerian regulatory authority, including the CBN Consumer Protection Department or the
            Federal Competition and Consumer Protection Commission (FCCPC).
          </p>
        </SubSection>
      </Section>

      <HR />

      <Section title="20. Governing Law & Jurisdiction">
        <p className="text-gray-700 leading-relaxed mb-4">
          These Terms are governed by and shall be construed in accordance with the laws of the Federal Republic of
          Nigeria, including but not limited to:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>The Nigeria Data Protection Act 2023 (NDPA)</li>
          <li>The Money Laundering (Prevention and Prohibition) Act 2022</li>
          <li>The Federal Competition and Consumer Protection Act 2018</li>
          <li>The CBN Act and all applicable CBN regulations</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          Any legal proceedings arising out of or in connection with these Terms shall be subject to the exclusive
          jurisdiction of the courts of the Federal Republic of Nigeria, unless otherwise required by applicable law.
        </p>
      </Section>

      <HR />

      <Section title="21. Force Majeure">
        <p className="text-gray-700 leading-relaxed mb-4">
          Looprail shall not be held liable for any failure or delay in performing our obligations under these Terms
          where such failure or delay results from circumstances beyond our reasonable control, including but not
          limited to:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>Acts of God, natural disasters, or pandemics</li>
          <li>Government orders, regulatory actions, or changes in law</li>
          <li>Cyberattacks, hacking, or widespread internet outages</li>
          <li>Third-party service or infrastructure failures</li>
          <li>Industrial disputes or strikes</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          In such circumstances, we will notify you as soon as reasonably practicable and will take all reasonable
          steps to resume normal service.
        </p>
      </Section>

      <HR />

      <Section title="22. General Provisions">
        <SubSection title="22.1 Entire Agreement">
          <p className="text-gray-700 leading-relaxed">
            These Terms, together with the Privacy Policy and any other policies or notices published within the App,
            constitute the entire agreement between you and Looprail and supersede all prior agreements or
            understandings relating to the Services.
          </p>
        </SubSection>
        <SubSection title="22.2 Severability">
          <p className="text-gray-700 leading-relaxed">
            If any provision of these Terms is found to be invalid, unlawful, or unenforceable by a court of
            competent jurisdiction, that provision shall be modified to the minimum extent necessary to make it
            enforceable, or severed if modification is not possible. The remaining provisions shall continue in full
            force and effect.
          </p>
        </SubSection>
        <SubSection title="22.3 No Waiver">
          <p className="text-gray-700 leading-relaxed">
            Our failure to enforce any right or provision under these Terms shall not constitute a waiver of that
            right or provision. Any waiver must be made in writing and signed by an authorised representative of
            Looprail to be effective.
          </p>
        </SubSection>
        <SubSection title="22.4 Assignment">
          <p className="text-gray-700 leading-relaxed">
            You may not assign or transfer your rights or obligations under these Terms without our prior written
            consent. We may assign these Terms to a successor entity in the event of a merger, acquisition, or sale
            of substantially all of our assets, with notice to you.
          </p>
        </SubSection>
        <SubSection title="22.5 Notices">
          <p className="text-gray-700 leading-relaxed">
            All formal notices from Looprail to you will be delivered via the email address or in-app notification
            linked to your account. Notices are deemed received: (a) immediately when delivered in-app, or (b) within
            24 hours of being sent to your registered email address. Notices from you to us must be sent to{" "}
            <a href="mailto:legal@looprail.xyz" className="text-[#5D26FF] hover:underline">legal@looprail.xyz</a>.
          </p>
        </SubSection>
      </Section>

      <HR />

      <Section title="23. Changes to These Terms">
        <p className="text-gray-700 leading-relaxed mb-4">
          We may update these Terms from time to time. When we do:
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-1 mb-4">
          <li>We will post the updated Terms on our website and within the App</li>
          <li>For material changes: we will notify you via email and/or in-app notification at least 30 days before the changes take effect</li>
          <li>For minor changes (e.g., corrections, clarifications): we will update the &ldquo;Last Updated&rdquo; date and post the revised Terms</li>
          <li>The updated Terms will carry a new version number and effective date</li>
        </ul>
        <p className="text-gray-700 leading-relaxed">
          If you do not agree to the updated Terms, you must stop using the Services before the effective date and
          may request account closure. Your continued use of the Services after the effective date constitutes your
          acceptance of the updated Terms.
        </p>
      </Section>

      <HR />

      <Section title="24. Contact Us">
        <p className="text-gray-700 leading-relaxed mb-4">For general queries, support, or complaints:</p>
        <div className="overflow-x-auto mb-4">
          <table className="min-w-full border-collapse border border-gray-300 text-gray-700 text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Contact Type</th>
                <th className="border border-gray-300 px-4 py-2 text-left font-semibold">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-300 px-4 py-2">General support</td><td className="border border-gray-300 px-4 py-2"><a href="mailto:support@looprail.xyz" className="text-[#5D26FF] hover:underline">support@looprail.xyz</a></td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Security incidents</td><td className="border border-gray-300 px-4 py-2"><a href="mailto:security@looprail.xyz" className="text-[#5D26FF] hover:underline">security@looprail.xyz</a></td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Legal / disputes</td><td className="border border-gray-300 px-4 py-2"><a href="mailto:legal@looprail.xyz" className="text-[#5D26FF] hover:underline">legal@looprail.xyz</a></td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Data / privacy requests</td><td className="border border-gray-300 px-4 py-2"><a href="mailto:privacy@looprail.xyz" className="text-[#5D26FF] hover:underline">privacy@looprail.xyz</a></td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Website</td><td className="border border-gray-300 px-4 py-2"><a href="https://looprail.xyz" target="_blank" rel="noopener noreferrer" className="text-[#5D26FF] hover:underline">https://looprail.xyz</a></td></tr>
              <tr><td className="border border-gray-300 px-4 py-2">Response time</td><td className="border border-gray-300 px-4 py-2">2 business days (acknowledgement) / 5 business days (resolution)</td></tr>
            </tbody>
          </table>
        </div>
        <div className="text-gray-700">
          <p><strong>Looprail</strong></p>
          <p>Email: <a href="mailto:looprail@looprail.xyz" className="text-[#5D26FF] hover:underline">looprail@looprail.xyz</a></p>
          <p>Website: <a href="https://looprail.xyz" target="_blank" rel="noopener noreferrer" className="text-[#5D26FF] hover:underline">https://looprail.xyz</a></p>
        </div>
        <p className="text-gray-500 text-sm mt-6 italic">
          These Terms &amp; Conditions were last updated on April 27, 2026 (Version 2.0).
        </p>
      </Section>
    </div>
  );
}
