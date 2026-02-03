"use client";

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-cream via-cream-dark to-cream flex items-center justify-center px-4">
      {/* Background Elements */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-20 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-navy/10 via-navy/5 to-transparent rounded-full blur-3xl" />
      <div className="absolute -bottom-40 -right-40 w-[400px] h-[400px] bg-gradient-to-tl from-gold/15 via-gold/5 to-transparent rounded-full blur-3xl" />

      <div className="relative text-center max-w-2xl mx-auto">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-navy to-navy-dark flex items-center justify-center">
            <span className="text-gold font-bold text-2xl">P</span>
          </div>
          <span className="text-2xl font-bold text-navy">Prime Ledger</span>
        </div>

        {/* 404 Display */}
        <div className="mb-8">
          <h1 className="text-8xl sm:text-9xl font-bold text-navy/10 mb-4">
            404
          </h1>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-charcoal-light max-w-md mx-auto">
            The page you&apos;re looking for doesn&apos;t exist or has been
            moved. Let&apos;s get you back on track.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-navy to-navy-dark text-white font-semibold rounded-xl hover:from-navy-dark hover:to-navy transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-navy text-navy font-semibold rounded-xl hover:bg-navy hover:text-white transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>

        {/* Help Link */}
        <p className="mt-12 text-charcoal-light">
          Need help?{" "}
          <a
            href="mailto:contact@primeledger.ai"
            className="text-navy hover:text-gold font-medium transition-colors"
          >
            Contact Support
          </a>
        </p>
      </div>
    </div>
  );
}
