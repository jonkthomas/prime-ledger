"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Shield,
  ArrowRight,
  Sparkles,
  Mail,
  User,
  Building2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ctaContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function FinalCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
  });

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Section entrance
      gsap.from(".cta-content", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });

      // Form entrance
      gsap.from(".cta-form", {
        scrollTrigger: {
          trigger: ".cta-form",
          start: "top 85%",
        },
        opacity: 0,
        x: 60,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });

      // Benefits stagger
      gsap.from(".cta-benefit", {
        scrollTrigger: {
          trigger: ".cta-benefits",
          start: "top 85%",
        },
        opacity: 0,
        x: -20,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
      });

      // Floating animation for decorative elements
      gsap.to(".cta-float-1", {
        y: -20,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.to(".cta-float-2", {
        y: -15,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.5,
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Mock API call
    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setIsSubmitted(true);
      }
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="consultation"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-cream-dark via-cream to-cream"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Gradient Orbs */}
      <div className="cta-float-1 absolute top-20 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-navy/10 via-navy/5 to-transparent rounded-full blur-3xl" />
      <div className="cta-float-2 absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-gradient-to-tl from-gold/15 via-gold/5 to-transparent rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left Content */}
            <div className="cta-content">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 text-gold-dark text-sm font-semibold mb-6 border border-gold/30">
                <Sparkles className="w-4 h-4" />
                Limited Early Access
              </div>

              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy mb-6 leading-tight">
                {ctaContent.headline}
              </h2>

              <p className="text-xl text-charcoal-light leading-relaxed mb-8">
                {ctaContent.subheadline}
              </p>

              {/* Benefits */}
              <div className="cta-benefits space-y-4 mb-8">
                {ctaContent.benefits.map((benefit, index) => (
                  <motion.div
                    key={index}
                    className="cta-benefit flex items-center gap-3"
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-6 h-6 rounded-full bg-emerald/10 flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-emerald" />
                    </div>
                    <span className="text-charcoal">{benefit}</span>
                  </motion.div>
                ))}
              </div>

              {/* Guarantee */}
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-navy/5 border border-navy/10">
                <Shield className="w-6 h-6 text-navy" />
                <span className="text-sm text-charcoal-light">
                  {ctaContent.guarantee}
                </span>
              </div>
            </div>

            {/* Right Form */}
            <div className="cta-form relative">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative p-8 sm:p-10 rounded-3xl bg-white shadow-2xl shadow-navy/10 border border-navy/5"
                  >
                    {/* Decorative corner */}
                    <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-gold/20 to-transparent rounded-full blur-2xl" />

                    <div className="relative">
                      <h3 className="text-2xl font-bold text-navy mb-2">
                        Request Early Access
                      </h3>
                      <p className="text-charcoal-light mb-8">
                        Join the waitlist and be first to experience Prime
                        Ledger.
                      </p>

                      <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Name Input */}
                        <div className="relative">
                          <label
                            htmlFor="name"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Full Name
                          </label>
                          <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-light" />
                            <input
                              type="text"
                              id="name"
                              name="name"
                              required
                              value={formData.name}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  name: e.target.value,
                                })
                              }
                              className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy/10 bg-cream/50 text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300"
                              placeholder="John Smith"
                            />
                          </div>
                        </div>

                        {/* Email Input */}
                        <div className="relative">
                          <label
                            htmlFor="email"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Work Email
                          </label>
                          <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-light" />
                            <input
                              type="email"
                              id="email"
                              name="email"
                              required
                              value={formData.email}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  email: e.target.value,
                                })
                              }
                              className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy/10 bg-cream/50 text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300"
                              placeholder="john@company.com"
                            />
                          </div>
                        </div>

                        {/* Company Input */}
                        <div className="relative">
                          <label
                            htmlFor="company"
                            className="block text-sm font-medium text-charcoal mb-2"
                          >
                            Company
                          </label>
                          <div className="relative">
                            <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-charcoal-light" />
                            <input
                              type="text"
                              id="company"
                              name="company"
                              required
                              value={formData.company}
                              onChange={(e) =>
                                setFormData({
                                  ...formData,
                                  company: e.target.value,
                                })
                              }
                              className="w-full pl-12 pr-4 py-3 rounded-xl border border-navy/10 bg-cream/50 text-charcoal placeholder:text-charcoal-light/50 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all duration-300"
                              placeholder="Your Company"
                            />
                          </div>
                        </div>

                        {/* Submit Button */}
                        <MagneticButton strength={0.3} className="w-full">
                          <Button
                            type="submit"
                            size="lg"
                            variant="secondary"
                            className="w-full group"
                            isLoading={isSubmitting}
                          >
                            <span className="flex items-center justify-center gap-2">
                              {ctaContent.buttonText}
                              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                          </Button>
                        </MagneticButton>

                        <p className="text-center text-xs text-charcoal-light">
                          By signing up, you agree to our{" "}
                          <a
                            href="/privacy"
                            className="text-navy hover:text-gold transition-colors"
                          >
                            Privacy Policy
                          </a>{" "}
                          and{" "}
                          <a
                            href="/terms"
                            className="text-navy hover:text-gold transition-colors"
                          >
                            Terms of Service
                          </a>
                          .
                        </p>
                      </form>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative p-8 sm:p-10 rounded-3xl bg-white shadow-2xl shadow-navy/10 border border-navy/5 text-center"
                  >
                    <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-emerald to-emerald-light flex items-center justify-center mb-6 animate-pulse-glow">
                      <CheckCircle2 className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-navy mb-4">
                      You&apos;re on the List!
                    </h3>
                    <p className="text-charcoal-light mb-6">
                      Thank you for joining the Prime Ledger waitlist.
                      We&apos;ll be in touch soon with exclusive early access.
                    </p>
                    <div className="p-4 rounded-xl bg-cream border border-navy/5">
                      <p className="text-sm text-charcoal">
                        Check your inbox for a confirmation email at{" "}
                        <span className="font-semibold text-navy">
                          {formData.email}
                        </span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
