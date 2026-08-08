import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - MedAdvocate',
  description: 'MedAdvocate Privacy Policy - How we collect, use, and protect your personal and health information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-navy-900 mb-8">MedAdvocate Privacy Policy</h1>

      <div className="prose prose-navy max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">1. Information We Collect</h2>
          <p className="text-navy-700 leading-relaxed mb-4">
            When you use MedAdvocate, we collect:
          </p>
          <ul className="list-disc pl-6 text-navy-700 space-y-4">
            <li>
              <strong>Contact Data:</strong> Names, email addresses, and phone numbers for account creation
              and payment processing via our payment gateway.
            </li>
            <li>
              <strong>Protected Health Information (PHI):</strong> Medical bills, Explanation of Benefits (EOB)
              forms, denial codes, and corresponding health data necessary to generate your appeal.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">2. How We Use and Protect Your Data (AI Vendor Clause)</h2>
          <p className="text-navy-700 leading-relaxed mb-4">
            Your data is used strictly to fulfill the service you requested.
          </p>
          <ul className="list-disc pl-6 text-navy-700 space-y-4">
            <li>
              <strong>No AI Training:</strong> We strictly prohibit the use of your PHI to train, fine-tune,
              or improve public or proprietary foundational AI models. Our third-party AI processors are bound
              by Business Associate Agreements (BAAs) preventing the retention or secondary use of your data.
            </li>
            <li>
              <strong>Minimum Necessary Access:</strong> The AI only accesses the precise data points required
              to formulate your appeal letter.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">3. Data Sharing and Third-Party Vendors</h2>
          <p className="text-navy-700 leading-relaxed mb-4">
            We employ specialized third-party APIs (such as Optical Character Recognition tools and physical
            mailing APIs) to execute the Service.
          </p>
          <ul className="list-disc pl-6 text-navy-700 space-y-4">
            <li>
              These vendors are contractually prohibited from using your data for any purpose other than
              executing the specific API call.
            </li>
            <li>
              Payment processing is handled via secure, PCI-compliant third-party gateways. We do not store
              your raw credit card information.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">4. Retention and Deletion</h2>
          <p className="text-navy-700 leading-relaxed">
            You have the right to request the immediate deletion of your account and all associated PHI at
            any time via your user dashboard. Unless mandated by a specific legal requirement, we do not
            indefinitely retain your medical documents once an appeal is completed and delivered.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">5. Confidentiality Warning</h2>
          <p className="text-navy-700 leading-relaxed bg-red-50 border border-red-200 p-4 rounded-lg">
            While we implement bank-grade encryption, no internet transmission is 100% secure. Any
            communication, including email, may contain PHI; if you receive communication from us in error,
            you must notify us immediately, permanently delete all copies, and do not use, disclose, or
            distribute the information.
          </p>
        </section>
      </div>
    </div>
  );
}
