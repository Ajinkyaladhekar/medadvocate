import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Service - MedAdvocate',
  description: 'MedAdvocate Terms of Service - Rules and conditions for using our AI-powered medical billing advocacy platform.',
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-navy-900 mb-8">MedAdvocate Terms of Service</h1>

      <div className="prose prose-navy max-w-none space-y-8">
        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">1. Acceptance of Terms and Jurisdiction</h2>
          <p className="text-navy-700 leading-relaxed">
            By accessing or using MedAdvocate (&quot;the Service&quot;), you agree to be bound by these Terms of
            Service. The Service is operated from Karnataka, India. These terms are governed by the laws
            of India, and any disputes shall be subject to the exclusive jurisdiction of the courts in
            Karnataka, India.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">2. No Legal or Medical Advice (UPL Disclaimer)</h2>
          <p className="text-navy-700 leading-relaxed font-semibold bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
            MedAdvocate is a software platform, not a law firm, healthcare provider, or medical billing service.
          </p>
          <ul className="list-disc pl-6 text-navy-700 space-y-4 mt-4">
            <li>
              <strong>Not Legal Counsel:</strong> The unauthorized practice of law occurs when an unlicensed
              individual or entity gives legal advice or prepares legal documents. MedAdvocate does not provide
              legal representation. The AI-generated appeal letters are provided as informational drafts for you
              to review and submit on your own behalf.
            </li>
            <li>
              <strong>Not Medical Advice:</strong> The information provided on this site is for educational
              purposes only and does not substitute for professional medical advice. Reliance on the information
              provided by the Service is solely at your own risk.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">3. AI Hallucination and Warranty Waiver</h2>
          <p className="text-navy-700 leading-relaxed mb-4">
            The Service utilizes artificial intelligence (AI) to interpret medical documents and draft appeals.
          </p>
          <ul className="list-disc pl-6 text-navy-700 space-y-4">
            <li>
              <strong>Accuracy Disclaimer:</strong> AI-generated content can occasionally produce
              &quot;hallucinations,&quot; which are outputs that appear plausible but are factually incorrect or fabricated.
            </li>
            <li>
              <strong>User Responsibility:</strong> You acknowledge that AI outputs may be inaccurate, incomplete,
              or biased, and you agree not to rely solely on the AI outputs for important financial or legal
              decisions. You are strictly responsible for verifying all facts, citations, and claims within an
              AI-generated appeal before utilizing it.
            </li>
          </ul>
          <p className="text-navy-700 leading-relaxed mt-4 font-semibold">
            We do not warrant that the AI outputs are accurate, current, reliable, or fit for any particular purpose.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">4. HIPAA and Protected Health Information (PHI)</h2>
          <p className="text-navy-700 leading-relaxed">
            This Service processes Protected Health Information (PHI). We adhere to the administrative, physical,
            and technical safeguards required by the Health Insurance Portability and Accountability Act (HIPAA)
            to ensure the confidentiality and integrity of your data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">5. Refunds and Bailout Protocols</h2>
          <p className="text-navy-700 leading-relaxed">
            If our document processing systems determine with low confidence that a document is illegible, the
            Service will automatically abort the generation process and issue a refund. Refunds are otherwise
            provided strictly at our discretion.
          </p>
        </section>
      </div>
    </div>
  );
}
