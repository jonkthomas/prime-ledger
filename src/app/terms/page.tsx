import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Prime Ledger Terms of Service - Terms and conditions for using our financial intelligence platform.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 py-4 bg-white/90 backdrop-blur-lg shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="flex items-center gap-2 text-navy hover:text-gold transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Back to Home</span>
            </Link>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy to-navy-dark flex items-center justify-center">
                <span className="text-gold font-bold text-xl">P</span>
              </div>
              <span className="text-xl font-bold text-navy">Prime Ledger</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Hero */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-navy/10 mb-6">
                <FileText className="w-8 h-8 text-navy" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-navy mb-4">
                Terms of Service
              </h1>
              <p className="text-charcoal-light text-lg">
                Last updated: January 2026
              </p>
            </div>

            {/* Terms Content */}
            <div className="prose prose-lg max-w-none">
              <div className="bg-white rounded-3xl shadow-lg shadow-navy/5 border border-navy/5 p-8 sm:p-12 space-y-8">
                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    1. Acceptance of Terms
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    By accessing or using Prime Ledger&apos;s financial
                    intelligence platform (&quot;Service&quot;), you agree to be
                    bound by these Terms of Service (&quot;Terms&quot;). If you
                    disagree with any part of these terms, you may not access
                    the Service.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    2. Description of Service
                  </h2>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    Prime Ledger provides a financial intelligence platform that
                    includes:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>Predictive analytics and forecasting</li>
                    <li>Real-time risk intelligence and monitoring</li>
                    <li>Financial data processing and analysis</li>
                    <li>Business intelligence dashboards and reporting</li>
                    <li>Compliance and regulatory tools</li>
                    <li>API integrations with financial systems</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    3. User Accounts
                  </h2>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    When you create an account with us, you must:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>Provide accurate and complete information</li>
                    <li>Maintain the security of your account credentials</li>
                    <li>Promptly notify us of any security breaches</li>
                    <li>
                      Accept responsibility for all activities under your
                      account
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    4. Acceptable Use
                  </h2>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    You agree not to use the Service to:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>Violate any applicable laws or regulations</li>
                    <li>Infringe on intellectual property rights</li>
                    <li>Transmit malware or harmful code</li>
                    <li>Attempt unauthorized access to our systems</li>
                    <li>Interfere with or disrupt the Service</li>
                    <li>Engage in fraudulent activities</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    5. Financial Data and Compliance
                  </h2>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    As a financial services platform, you acknowledge that:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>
                      The Service is not a substitute for professional financial
                      advice
                    </li>
                    <li>
                      You are responsible for your own financial decisions
                    </li>
                    <li>
                      Data provided is for informational purposes and may not be
                      fully accurate
                    </li>
                    <li>
                      You must comply with all applicable financial regulations
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    6. Intellectual Property
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    The Service and its original content, features, and
                    functionality are owned by Prime Ledger and are protected by
                    international copyright, trademark, patent, trade secret,
                    and other intellectual property laws.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    7. Service Level Agreement
                  </h2>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    Prime Ledger commits to:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>99.97% uptime availability</li>
                    <li>150ms average response time</li>
                    <li>24/7 customer support for enterprise clients</li>
                    <li>Regular security updates and maintenance</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    8. Limitation of Liability
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    In no event shall Prime Ledger, its directors, employees,
                    partners, agents, suppliers, or affiliates be liable for any
                    indirect, incidental, special, consequential, or punitive
                    damages, including loss of profits, data, or other
                    intangible losses, resulting from your access to or use of
                    the Service.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    9. Termination
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    We may terminate or suspend your account immediately,
                    without prior notice, for any breach of these Terms. Upon
                    termination, your right to use the Service will cease
                    immediately.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    10. Governing Law
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    These Terms shall be governed by and construed in accordance
                    with the laws of the United States, without regard to its
                    conflict of law provisions.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    11. Changes to Terms
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    We reserve the right to modify or replace these Terms at any
                    time. We will provide notice of any material changes by
                    posting the new Terms on this page with an updated revision
                    date.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    12. Contact Information
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    If you have any questions about these Terms, please contact
                    us at:
                  </p>
                  <div className="mt-4 p-4 bg-cream rounded-xl">
                    <p className="text-navy font-semibold">Prime Ledger</p>
                    <p className="text-charcoal-light">
                      Email: legal@primeledger.ai
                    </p>
                  </div>
                </section>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-navy/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-charcoal-light text-sm">
              &copy; {new Date().getFullYear()} Prime Ledger. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-charcoal-light hover:text-navy text-sm transition-colors"
              >
                Privacy Policy
              </Link>
              <Link
                href="/"
                className="text-charcoal-light hover:text-navy text-sm transition-colors"
              >
                Home
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
