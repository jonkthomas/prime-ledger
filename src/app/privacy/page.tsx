import { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Prime Ledger Privacy Policy - How we collect, use, and protect your data.",
};

export default function PrivacyPolicy() {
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
                <Shield className="w-8 h-8 text-navy" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-navy mb-4">
                Privacy Policy
              </h1>
              <p className="text-charcoal-light text-lg">
                Last updated: January 2026
              </p>
            </div>

            {/* Policy Content */}
            <div className="prose prose-lg max-w-none">
              <div className="bg-white rounded-3xl shadow-lg shadow-navy/5 border border-navy/5 p-8 sm:p-12 space-y-8">
                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    1. Introduction
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    Prime Ledger (&quot;we,&quot; &quot;our,&quot; or
                    &quot;us&quot;) is committed to protecting your privacy.
                    This Privacy Policy explains how we collect, use, disclose,
                    and safeguard your information when you use our financial
                    intelligence platform and related services.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    2. Information We Collect
                  </h2>
                  <h3 className="text-xl font-semibold text-navy mb-3">
                    Personal Information
                  </h3>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    We may collect personal information that you voluntarily
                    provide, including:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2 mb-4">
                    <li>Name and contact information</li>
                    <li>Email address</li>
                    <li>Company name and job title</li>
                    <li>Account credentials</li>
                    <li>
                      Payment information (processed securely via third parties)
                    </li>
                  </ul>

                  <h3 className="text-xl font-semibold text-navy mb-3">
                    Financial Data
                  </h3>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    As a financial intelligence platform, we may process:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>Financial transaction data</li>
                    <li>Analytics and reporting data</li>
                    <li>Market intelligence data</li>
                    <li>Risk assessment information</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    3. How We Use Your Information
                  </h2>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    We use collected information for:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>
                      Providing and maintaining our financial intelligence
                      services
                    </li>
                    <li>
                      Processing transactions and sending related information
                    </li>
                    <li>Sending administrative information and updates</li>
                    <li>
                      Responding to inquiries and providing customer support
                    </li>
                    <li>Improving our platform and developing new features</li>
                    <li>
                      Complying with legal obligations and regulatory
                      requirements
                    </li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    4. Data Security
                  </h2>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    We implement bank-grade security measures including:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>AES-256 encryption for data at rest and in transit</li>
                    <li>SOC 2 Type II certified infrastructure</li>
                    <li>Regular security audits and penetration testing</li>
                    <li>Role-based access controls</li>
                    <li>Multi-factor authentication</li>
                    <li>Complete audit trails</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    5. Data Retention
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    We retain your personal information only for as long as
                    necessary to fulfill the purposes outlined in this Privacy
                    Policy, unless a longer retention period is required by law
                    or regulatory compliance.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    6. Your Rights
                  </h2>
                  <p className="text-charcoal-light leading-relaxed mb-4">
                    Depending on your location, you may have the right to:
                  </p>
                  <ul className="list-disc list-inside text-charcoal-light space-y-2">
                    <li>Access your personal data</li>
                    <li>Correct inaccurate data</li>
                    <li>Request deletion of your data</li>
                    <li>Object to processing of your data</li>
                    <li>Data portability</li>
                    <li>Withdraw consent</li>
                  </ul>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    7. Compliance
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    Prime Ledger complies with applicable data protection laws
                    including GDPR, CCPA, and financial industry regulations. We
                    are SOC 2 Type II certified and maintain PCI DSS compliance
                    for payment processing.
                  </p>
                </section>

                <section>
                  <h2 className="text-2xl font-bold text-navy mb-4">
                    8. Contact Us
                  </h2>
                  <p className="text-charcoal-light leading-relaxed">
                    If you have questions about this Privacy Policy or our data
                    practices, please contact us at:
                  </p>
                  <div className="mt-4 p-4 bg-cream rounded-xl">
                    <p className="text-navy font-semibold">Prime Ledger</p>
                    <p className="text-charcoal-light">
                      Email: privacy@primeledger.ai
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
                href="/terms"
                className="text-charcoal-light hover:text-navy text-sm transition-colors"
              >
                Terms of Service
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
