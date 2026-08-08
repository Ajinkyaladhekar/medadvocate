import { Metadata } from 'next';
import { Shield, Lock, Server, Eye, FileCheck, Users } from 'lucide-react';

export const metadata: Metadata = {
  title: 'HIPAA Compliance - MedAdvocate',
  description: 'MedAdvocate HIPAA Compliance - How we protect your Protected Health Information (PHI).',
};

export default function HipaaPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-3xl font-bold text-navy-900 mb-2">HIPAA Compliance</h1>
      <p className="text-navy-500 mb-8">Our commitment to protecting your health information</p>

      {/* Overview */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-10">
        <div className="flex items-start space-x-3">
          <Shield className="h-6 w-6 text-emerald-600 flex-shrink-0 mt-0.5" />
          <div>
            <h2 className="font-bold text-emerald-800">Our HIPAA Commitment</h2>
            <p className="text-emerald-700 mt-1">
              MedAdvocate is designed with HIPAA compliance as a foundational principle. We implement 
              administrative, physical, and technical safeguards to protect your Protected Health 
              Information (PHI) in accordance with the Health Insurance Portability and Accountability 
              Act of 1996.
            </p>
          </div>
        </div>
      </div>

      {/* Safeguards Grid */}
      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {[
          {
            icon: <Lock className="h-6 w-6 text-navy-700" />,
            title: 'Encryption at Rest & Transit',
            description: 'All PHI is encrypted using AES-256 encryption at rest and TLS 1.3 in transit. Your medical documents are never stored in plaintext.',
          },
          {
            icon: <Server className="h-6 w-6 text-navy-700" />,
            title: 'Secure Infrastructure',
            description: 'Our infrastructure is hosted on SOC 2 Type II certified cloud providers with HIPAA Business Associate Agreements (BAAs) in place.',
          },
          {
            icon: <Eye className="h-6 w-6 text-navy-700" />,
            title: 'Access Controls',
            description: 'Strict role-based access controls ensure that only authorized personnel can access PHI. All access is logged and audited.',
          },
          {
            icon: <FileCheck className="h-6 w-6 text-navy-700" />,
            title: 'Audit Trails',
            description: 'Comprehensive audit logs track all access to and modifications of PHI, maintained for a minimum of 6 years as required.',
          },
          {
            icon: <Users className="h-6 w-6 text-navy-700" />,
            title: 'Employee Training',
            description: 'All team members undergo annual HIPAA training and sign confidentiality agreements before accessing any systems containing PHI.',
          },
          {
            icon: <Shield className="h-6 w-6 text-navy-700" />,
            title: 'Incident Response',
            description: 'We maintain a documented breach notification procedure and will notify affected individuals within 60 days of discovering a breach.',
          },
        ].map((item, i) => (
          <div key={i} className="card">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-navy-100 rounded-lg flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-navy-900">{item.title}</h3>
                <p className="text-sm text-navy-600 mt-1">{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Sections */}
      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">Technical Safeguards</h2>
          <ul className="list-disc pl-6 text-navy-700 space-y-2">
            <li>256-bit AES encryption for all stored PHI</li>
            <li>TLS 1.3 for all data in transit</li>
            <li>Multi-factor authentication for administrative access</li>
            <li>Automatic session timeout after 15 minutes of inactivity</li>
            <li>Regular penetration testing and vulnerability assessments</li>
            <li>Intrusion detection and prevention systems</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">Administrative Safeguards</h2>
          <ul className="list-disc pl-6 text-navy-700 space-y-2">
            <li>Designated HIPAA Privacy and Security Officers</li>
            <li>Documented policies and procedures for PHI handling</li>
            <li>Regular risk assessments and mitigation strategies</li>
            <li>Business Associate Agreements with all third-party vendors</li>
            <li>Workforce sanctions for policy violations</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">Physical Safeguards</h2>
          <ul className="list-disc pl-6 text-navy-700 space-y-2">
            <li>Data centers with 24/7 physical security and biometric access</li>
            <li>Redundant power and cooling systems</li>
            <li>Secure media disposal procedures</li>
            <li>Visitor access controls and logs</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">Your Rights Under HIPAA</h2>
          <p className="text-navy-700 leading-relaxed mb-3">
            As a user of MedAdvocate, you have the following rights regarding your PHI:
          </p>
          <ul className="list-disc pl-6 text-navy-700 space-y-2">
            <li><strong>Right to Access:</strong> You may request copies of your PHI at any time.</li>
            <li><strong>Right to Amendment:</strong> You may request corrections to inaccurate PHI.</li>
            <li><strong>Right to Accounting:</strong> You may request a log of disclosures of your PHI.</li>
            <li><strong>Right to Restrict:</strong> You may request restrictions on certain uses of your PHI.</li>
            <li><strong>Right to Confidential Communications:</strong> You may request alternative communication methods.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-navy-800 mb-3">Contact Our Privacy Officer</h2>
          <p className="text-navy-700 leading-relaxed">
            For HIPAA-related inquiries or to exercise your rights, contact our Privacy Officer:
            <br /><br />
            <strong>Email:</strong> hipaa@medadvocate.com
            <br />
            <strong>Phone:</strong> 1-800-MED-ADVOCATE
            <br />
            <strong>Mail:</strong> HIPAA Privacy Officer, MedAdvocate Inc., 123 Healthcare Ave, Suite 100, San Francisco, CA 94102
          </p>
        </section>
      </div>
    </div>
  );
}
