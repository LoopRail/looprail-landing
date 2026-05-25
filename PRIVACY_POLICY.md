# LOOPRAIL PRIVACY POLICY

**Effective Date:** April 27, 2026
**Last Updated:** April 27, 2026 (Version 2.0)

> **IMPORTANT NOTICE — PROMINENT DISCLOSURE (Required by Google Play)**
> Looprail is a financial services platform. To deliver our services, we collect and process sensitive personal data, including:
> - Financial data: wallet balances, transaction history, and bank account details
> - Biometric authentication data: biometric public keys stored on your device
> - Identity (KYC) data: full name, date of birth, address, and government-issued identification
> - Precise geolocation data (derived from IP address) for fraud prevention
> - Device identifiers: device ID, model, operating system, and IP address
>
> This data is required to authenticate you, process transactions, prevent fraud, and comply with applicable financial regulations.
> We do NOT access your SMS messages, call logs, contacts, camera, photos, or media files.
> You may withdraw your consent or request deletion of your data at any time by contacting privacy@looprail.xyz.

---

## 1. Introduction

Looprail ("we", "our", or "us") operates a financial services platform (the "Service") that enables users to manage digital wallets, make deposits, and process withdrawals. Looprail is committed to protecting your privacy and handling your personal data with transparency, integrity, and in full compliance with applicable data protection laws, including but not limited to the Nigeria Data Protection Act 2023 (NDPA), the General Data Protection Regulation (GDPR) (where applicable), and Google Play's User Data and Financial Services policies.

This Privacy Policy explains what personal data we collect, why we collect it, how we use and share it, how long we retain it, and what rights you have. It applies to all users of our mobile application (the "App") and related services.

By creating an account and using the Looprail App, you confirm that you have read and understood this Privacy Policy and consent to the data practices described herein.

---

## 2. Data Controller & Contact Information

- **Data Controller:** Looprail
- **Email:** privacy@looprail.xyz
- **Website:** https://looprail.xyz
- **Data Protection Contact:** dpo@looprail.xyz

If you have any questions about this Privacy Policy or wish to exercise your rights, please contact our Data Protection team at the address above. We will respond to all legitimate requests within 30 days.

---

## 3. Personal Data We Collect

We collect only the data necessary to provide our financial services. Below is a detailed breakdown of each category.

### 3.1 Account & Identity Information

- Full name (first and last name)
- Email address
- Username
- Gender
- Date of birth
- KYC (Know Your Customer) verification status

### 3.2 Contact & Address Information

- Phone number
- Street address, city, state, postal code, and country

### 3.3 Financial Information

- Wallet balances and transaction history (deposits and withdrawals)
- Bank account details used for transfers
- Exchange rates applied to transactions
- Ledger identity numbers and transaction IDs

### 3.4 Authentication & Security Data

- Hashed passwords and PINs (never stored in plain text; hashed with Argon2)
- Biometric public keys (for device-based authentication — private keys never leave your device)
- One-time password (OTP) records
- Refresh tokens (stored as cryptographic hashes only)
- Failed login attempt counts and account lock timestamps

### 3.5 Device & Session Information

When you log in, we collect the following information from your device:

- IP address
- Device ID, model, brand, manufacturer, name, and product identifier
- Operating system version
- Platform (e.g., iOS, Android)
- User agent string
- Firebase Cloud Messaging (FCM) token for push notifications

### 3.6 Geolocation Data (Derived from IP Address)

We derive approximate location information from your IP address solely for fraud prevention and regulatory compliance purposes. This includes:

- Country and country code
- Region and city
- Approximate latitude and longitude

We do not access your device's GPS or precise device location. We do not collect or store real-time location data beyond what is derived from your IP address.

### 3.7 Usage Data

- Session activity and last-seen timestamps
- Onboarding responses
- Email notification preferences

### 3.8 Data We Do NOT Collect

Looprail does not collect, access, or request the following:

- SMS messages or call logs
- Device contacts or phonebook data
- Photos, camera, or media files
- Microphone or audio recordings
- Installed application lists
- Any data not directly necessary for the financial services we provide

---

## 4. How We Use Your Personal Data

We process your personal data only for the purposes described below, and only where we have a valid legal basis to do so.

| Purpose | Data Used | Legal Basis | Required? |
|---|---|---|---|
| Account creation & authentication | Email, password hash, PIN hash, biometric public key | Contract | Required |
| Identity verification (KYC) | Name, date of birth, address, phone number | Legal obligation | Required |
| Processing transactions | Wallet data, bank details, transaction records | Contract | Required |
| Security & fraud prevention | IP address, device info, geolocation, failed login data | Legitimate interest | Required |
| Push & email notifications | FCM token, email address, notification preferences | Consent | Optional |
| Customer support | Account details, session history | Contract | Required |
| Legal & regulatory compliance | KYC data, transaction records | Legal obligation | Required |
| Service improvement & analytics | Anonymised or aggregated usage data | Legitimate interest | Required |

**Legal Bases Explained:**

- **Contract:** Processing is necessary to perform our contractual obligations to you.
- **Legal obligation:** Processing is required to comply with applicable laws, including anti-money laundering (AML), counter-terrorism financing (CTF), and KYC regulations.
- **Legitimate interest:** Processing is necessary for our legitimate business interests (e.g., fraud prevention, security), provided these interests are not overridden by your fundamental rights.
- **Consent:** You have given us explicit, freely given, informed consent (e.g., for marketing communications). You may withdraw consent at any time.

---

## 5. Third-Party Data Sharing

We share your personal data with trusted third-party service providers solely to operate and improve our services. We do not sell, rent, or trade your personal data to any third party for marketing or advertising purposes.

| Provider | Purpose | Data Shared | Jurisdiction |
|---|---|---|---|
| Paystack | Payment processing & bank transfers | Name, bank account details, transaction data | Nigeria / Ireland |
| Paycrest | Additional payment processing | Transaction identifiers, wallet data | Nigeria |
| Blnk (Ledger) | Financial ledger & transaction management | Ledger identity, transaction records | Nigeria |
| Blockrader | Crypto wallet infrastructure | Wallet identifiers, transaction data | Nigeria |
| Firebase (FCM) | Push notification delivery | FCM device token | United States |
| Resend | Transactional email delivery | Email address, notification content | United States |

Each third-party provider is bound by a Data Processing Agreement (DPA) with Looprail and is required to handle your data in compliance with applicable data protection laws. We share only the minimum data necessary for each provider to perform their function.

**International Transfers:** Some of our service providers (Firebase, Resend) are based in the United States. When we transfer your data outside Nigeria or the European Economic Area (EEA), we ensure appropriate safeguards are in place, including Standard Contractual Clauses (SCCs) and equivalent data protection mechanisms.

**Legal Disclosures:** We may disclose your personal data to law enforcement, regulatory authorities, or courts where required by applicable law or valid legal process, including requests under AML/CFT regulations.

---

## 6. Data Retention

We retain your personal data only for as long as is necessary for the purpose for which it was collected, or as required by law. The table below sets out our retention periods.

| Data Category | Retention Period | Basis for Retention |
|---|---|---|
| Account & identity data | Duration of account + 7 years post-closure | Legal obligation (AML/CFT, FIRS, NDPA compliance) |
| KYC / verification data | 7 years from last transaction | Legal obligation (CBN AML regulations) |
| Transaction records | 7 years from transaction date | Legal obligation (FIRS, CBN regulations) |
| Session & device data | 90 days from session end | Legitimate interest (security auditing) |
| OTP records | 5 minutes (auto-expired) | Technical necessity |
| Refresh tokens | 30 days or until logout | Technical necessity (session management) |
| Push notification tokens | Until account deletion or token refresh | Consent / contract |
| Marketing preferences | Until withdrawal of consent | Consent |
| Anonymised analytics data | Up to 3 years | Legitimate interest |

Upon account deletion, your personal data will be deactivated and restricted from further processing. Certain records will be retained for the periods specified above to comply with our legal obligations. At the end of all applicable retention periods, your data will be securely and permanently deleted or anonymised.

---

## 7. Data Security

We implement industry-standard and legally required security measures to protect your personal data against unauthorised access, disclosure, alteration, and destruction. These include:

- **Password & PIN hashing:** All passwords and PINs are hashed using Argon2 and are never stored or transmitted in plain text.
- **Biometric security:** Biometric authentication uses public-key cryptography. Your biometric private key never leaves your device and is never transmitted to or stored on our servers.
- **Encryption in transit:** All data transmitted between your device and our servers is encrypted using TLS 1.2 or higher (HTTPS).
- **Session security:** Sessions are invalidated immediately upon logout and can be remotely revoked at any time.
- **Account lockout:** Accounts are automatically locked after a defined number of consecutive failed authentication attempts.
- **Email validation:** Disposable email addresses are blocked at registration to prevent fraudulent account creation.
- **Access controls:** Internal access to personal data is restricted on a strict need-to-know basis, with all access logged and audited.

### 7.1 Data Breach Notification

In the event of a personal data breach that is likely to result in a risk to your rights and freedoms, we will:

- Notify the relevant supervisory authority (Nigeria Data Protection Commission or applicable regulator) within 72 hours of becoming aware of the breach, where feasible.
- Notify affected users without undue delay, in clear and plain language, where the breach is likely to result in a high risk to their rights and freedoms.
- Maintain an internal record of all data breaches, including their nature, scope, effects, and remedial actions taken.

---

## 8. Your Rights

Depending on your jurisdiction, you have the following rights regarding your personal data:

- **Right to Access:** You may request a copy of the personal data we hold about you.
- **Right to Rectification:** You may request correction of inaccurate or incomplete data.
- **Right to Erasure ("Right to be Forgotten"):** You may request deletion of your account and associated personal data, subject to our legal retention obligations.
- **Right to Restriction:** You may request that we restrict processing of your data in certain circumstances.
- **Right to Object:** You may object to processing based on legitimate interests or for direct marketing purposes.
- **Right to Data Portability:** You may request your personal data in a structured, commonly used, and machine-readable format.
- **Right to Withdraw Consent:** Where processing is based on consent, you may withdraw it at any time without affecting the lawfulness of processing before withdrawal.
- **Right Not to Be Subject to Automated Decision-Making:** You have the right not to be subject to a decision based solely on automated processing, including profiling, which produces legal or similarly significant effects concerning you.

To exercise any of these rights, please contact us at privacy@looprail.xyz. We will respond within 30 days. We may need to verify your identity before processing your request.

**Right to Lodge a Complaint:** If you are dissatisfied with our handling of your personal data, you have the right to lodge a complaint with your national data protection authority. For users in Nigeria, this is the Nigeria Data Protection Commission (NDPC): www.ndpc.gov.ng.

---

## 9. Automated Processing & Profiling

Our fraud prevention and security systems use automated processing to analyse login behaviour, device identifiers, geolocation signals, and transaction patterns. This processing may result in your account being automatically locked or a transaction being automatically flagged or declined where a high fraud risk is detected.

Where our systems make an automated decision that significantly affects you (e.g., account suspension), you have the right to:

- Request human review of the automated decision;
- Express your point of view and contest the decision;
- Receive an explanation of how the decision was made.

To exercise these rights, contact us at privacy@looprail.xyz.

---

## 10. Cookies & Session Management

Our backend API does not use browser cookies for session management. Sessions are managed exclusively via JSON Web Tokens (JWT) transmitted in secure HTTP request headers. No persistent tracking cookies are placed on your device through our mobile App.

Firebase Cloud Messaging (FCM) uses device-level tokens to deliver push notifications. These tokens are refreshed automatically by the Firebase SDK and are not used for advertising or tracking purposes.

---

## 11. Children's Privacy

Our services are not directed at, and are not intended for use by, individuals under the age of 18. We do not knowingly collect personal data from minors. If you are under 18, you must not use our services or provide us with any personal data.

If we become aware that we have inadvertently collected personal data from a person under 18, we will delete such data as soon as reasonably practicable. If you believe a minor has provided us with personal data, please contact us immediately at privacy@looprail.xyz.

---

## 12. California Residents — CCPA Rights

If you are a California resident, you have specific rights under the California Consumer Privacy Act (CCPA) and the California Privacy Rights Act (CPRA), including:

- The right to know what personal data we collect, use, disclose, and sell.
- The right to request deletion of your personal data.
- The right to opt out of the sale or sharing of personal data.
- The right to non-discrimination for exercising your CCPA rights.

Looprail does not sell or share your personal data with third parties for cross-context behavioural advertising or commercial purposes. To exercise your California rights, contact us at privacy@looprail.xyz.

---

## 13. Changes to This Policy

We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, or other factors. When we make material changes, we will:

- Post the updated Privacy Policy on our website and within the App;
- Update the "Last Updated" date at the top of this document;
- Notify you via in-app notification and/or email at least 30 days before the changes take effect for material changes;
- Where required by law, obtain your renewed consent before the new processing begins.

If you do not agree to the updated Privacy Policy, you must stop using our services and may request deletion of your account. Continued use of the service after the effective date of the new policy constitutes acceptance of the updated terms.

---

## 14. Governing Law & Jurisdiction

This Privacy Policy is governed by and construed in accordance with the laws of the Federal Republic of Nigeria, including the Nigeria Data Protection Act 2023 (NDPA) and any regulations issued thereunder. Any disputes arising from or in connection with this Privacy Policy shall be subject to the exclusive jurisdiction of the courts of the Federal Republic of Nigeria.

For users accessing our services from outside Nigeria, we comply with applicable data protection laws of your jurisdiction to the extent required by law, including the GDPR for European Economic Area residents.

---

## 15. Contact Us

If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:

**Looprail Data Protection Team**
- Email: privacy@looprail.xyz
- DPO Email: dpo@looprail.xyz
- Website: https://looprail.xyz
- Response Time: Within 30 days of receipt of your request

---

*This Privacy Policy was last updated on April 27, 2026 (Version 2.0).*
