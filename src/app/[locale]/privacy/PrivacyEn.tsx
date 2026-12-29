/** English translation of the French text in page.tsx: keep the two in step. */
export default function PrivacyEn() {
  return (
    <article className="pt-32 md:pt-40 pb-24 md:pb-36">
      <div className="mx-auto max-w-[800px] px-6 md:px-20">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight">
          Privacy Policy
        </h1>
        <p className="mt-4 text-muted">
          Last updated: 16 September 2026
        </p>

        <div className="mt-12 prose prose-neutral dark:prose-invert max-w-none">

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">1. Identity of the data controller</h2>
            <p className="text-muted leading-relaxed">
              The controller of the personal data collected through the Quorexis services is:
            </p>
            <ul className="mt-4 space-y-2 text-muted">
              <li><strong>Company name:</strong> Quorexis</li>
              <li><strong>Website:</strong> https://quorexis.fr</li>
              <li><strong>CRM application:</strong> https://crm.quorexis.fr</li>
              <li><strong>Contact:</strong> contact@quorexis.fr</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">2. Data collected</h2>

            <h3 className="text-lg font-medium mt-6 mb-3">2.1 When you create an account</h3>
            <p className="text-muted leading-relaxed">
              When you create an account on Quorexis CRM, we collect:
            </p>
            <ul className="mt-3 space-y-1 text-muted list-disc list-inside">
              <li>First name</li>
              <li>Last name</li>
              <li>Email address</li>
              <li>Password (stored in encrypted form)</li>
            </ul>

            <h3 className="text-lg font-medium mt-6 mb-3">2.2 Authentication through Google</h3>
            <p className="text-muted leading-relaxed">
              If you choose to sign in with Google (&ldquo;Continue with Google&rdquo;), we only access the following information provided by Google:
            </p>
            <ul className="mt-3 space-y-1 text-muted list-disc list-inside">
              <li>Unique Google identifier (to identify your account)</li>
              <li>Email address</li>
              <li>First and last name (from your Google profile)</li>
              <li>Email verification status</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              <strong>Important:</strong> We do not access and never store:
            </p>
            <ul className="mt-3 space-y-1 text-muted list-disc list-inside">
              <li>Your Google password</li>
              <li>Your Gmail emails</li>
              <li>Your Google Drive files</li>
              <li>Your Google contacts</li>
              <li>Your Google calendar</li>
              <li>Any other data from your Google services</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              We only use the following OAuth scopes: <code className="bg-foreground/5 px-1.5 py-0.5 rounded text-sm">openid</code>, <code className="bg-foreground/5 px-1.5 py-0.5 rounded text-sm">email</code>, <code className="bg-foreground/5 px-1.5 py-0.5 rounded text-sm">profile</code>. These scopes only allow us to verify your identity and retrieve your basic profile information.
            </p>

            <h3 className="text-lg font-medium mt-6 mb-3">2.3 Technical data</h3>
            <p className="text-muted leading-relaxed">
              When you use our services, we may automatically collect:
            </p>
            <ul className="mt-3 space-y-1 text-muted list-disc list-inside">
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Operating system</li>
              <li>Pages viewed and timestamps</li>
              <li>Technical error logs</li>
            </ul>

            <h3 className="text-lg font-medium mt-6 mb-3">2.4 Cookies and sessions</h3>
            <p className="text-muted leading-relaxed">
              We use cookies and session mechanisms to:
            </p>
            <ul className="mt-3 space-y-1 text-muted list-disc list-inside">
              <li>Keep your session authenticated</li>
              <li>Remember your preferences</li>
              <li>Keep your account secure</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              These cookies are essential to the operation of the service and are not used for advertising purposes.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">3. Purposes of the processing</h2>
            <p className="text-muted leading-relaxed">
              Your personal data is processed for the following purposes:
            </p>
            <ul className="mt-3 space-y-1 text-muted list-disc list-inside">
              <li>Creation and management of your user account</li>
              <li>Authentication and securing of access to your account</li>
              <li>Provision of the features of the Quorexis CRM</li>
              <li>Communication about your account and our services</li>
              <li>Technical support and assistance</li>
              <li>Improvement of our services</li>
              <li>Compliance with our legal obligations</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">4. Legal basis for the processing</h2>
            <p className="text-muted leading-relaxed">
              The processing of your data relies on the following legal bases:
            </p>
            <ul className="mt-3 space-y-2 text-muted list-disc list-inside">
              <li><strong>Performance of the contract:</strong> Account data is necessary to give you access to Quorexis CRM.</li>
              <li><strong>Legitimate interest:</strong> The improvement of our services and the security of the platform.</li>
              <li><strong>Legal obligation:</strong> The retention of certain data may be required by law.</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">5. Retention period</h2>
            <p className="text-muted leading-relaxed">
              Your personal data is kept as follows:
            </p>
            <ul className="mt-3 space-y-2 text-muted list-disc list-inside">
              <li><strong>Account data:</strong> For as long as you are registered, then deleted within 30 days of the deletion of your account.</li>
              <li><strong>Technical logs:</strong> 12 months maximum.</li>
              <li><strong>Billing data:</strong> 10 years, in accordance with accounting obligations.</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">6. Processors and hosting</h2>
            <p className="text-muted leading-relaxed">
              To provide our services, we use the following technical processors:
            </p>
            <ul className="mt-3 space-y-2 text-muted list-disc list-inside">
              <li><strong>Infrastructure hosting:</strong> Servers located in the European Union</li>
              <li><strong>Marketing website:</strong> Vercel (United States, standard contractual clauses)</li>
              <li><strong>Google authentication:</strong> Google LLC (United States, standard contractual clauses)</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              All our processors are bound by contractual obligations guaranteeing the protection of your data in accordance with the GDPR.
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">7. Transfers outside the European Union</h2>
            <p className="text-muted leading-relaxed">
              Some of our processors are located in the United States. These transfers are governed by:
            </p>
            <ul className="mt-3 space-y-1 text-muted list-disc list-inside">
              <li>The standard contractual clauses adopted by the European Commission</li>
              <li>The EU-US Data Privacy Framework for certified companies</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">8. Data security</h2>
            <p className="text-muted leading-relaxed">
              We implement appropriate technical and organizational measures to protect your data:
            </p>
            <ul className="mt-3 space-y-1 text-muted list-disc list-inside">
              <li>Encryption of communications (HTTPS/TLS)</li>
              <li>Passwords stored with secure hashing (bcrypt)</li>
              <li>Time-limited authentication tokens</li>
              <li>Restricted access to data under the principle of least privilege</li>
              <li>Logging of sensitive access and actions</li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">9. Your rights</h2>
            <p className="text-muted leading-relaxed">
              In accordance with the General Data Protection Regulation (GDPR), you have the following rights:
            </p>
            <ul className="mt-3 space-y-2 text-muted list-disc list-inside">
              <li><strong>Right of access:</strong> Obtain a copy of the personal data we hold about you.</li>
              <li><strong>Right to rectification:</strong> Correct inaccurate or incomplete data.</li>
              <li><strong>Right to erasure:</strong> Request the deletion of your personal data.</li>
              <li><strong>Right to data portability:</strong> Receive your data in a structured, machine-readable format.</li>
              <li><strong>Right to object:</strong> Object to the processing of your data in certain circumstances.</li>
              <li><strong>Right to restriction:</strong> Request the restriction of the processing of your data.</li>
            </ul>
            <p className="mt-4 text-muted leading-relaxed">
              To exercise these rights, contact us at: <a href="mailto:privacy@quorexis.fr" className="text-accent hover:underline">privacy@quorexis.fr</a>
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              You also have the right to lodge a complaint with the CNIL (Commission Nationale de l&apos;Informatique et des Libertés, the French data protection authority): <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">www.cnil.fr</a>
            </p>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">10. Contact</h2>
            <p className="text-muted leading-relaxed">
              For any question about this privacy policy or the processing of your personal data:
            </p>
            <ul className="mt-4 space-y-2 text-muted">
              <li><strong>Email:</strong> <a href="mailto:privacy@quorexis.fr" className="text-accent hover:underline">privacy@quorexis.fr</a></li>
              <li><strong>Website:</strong> <a href="https://quorexis.fr" className="text-accent hover:underline">https://quorexis.fr</a></li>
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold mt-8 mb-4">11. Changes to this policy</h2>
            <p className="text-muted leading-relaxed">
              We may update this privacy policy. In the event of a substantial change, we will inform you by email or through a notification on our platform. The date of the last update is shown at the top of this document.
            </p>
          </section>

        </div>
      </div>
    </article>
  );
}
