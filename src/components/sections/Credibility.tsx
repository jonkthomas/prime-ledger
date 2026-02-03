"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Shield, Award, CheckCircle2 } from "lucide-react";
import { CountUp } from "@/components/ui/CountUp";
import { credibilityContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Credibility() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Section entrance
      gsap.from(".credibility-headline", {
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

      // Stats cards stagger
      gsap.from(".stat-card", {
        scrollTrigger: {
          trigger: ".stats-grid",
          start: "top 80%",
        },
        opacity: 0,
        y: 60,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        immediateRender: false,
      });

      // Guarantee card entrance
      gsap.from(".guarantee-card", {
        scrollTrigger: {
          trigger: ".guarantee-card",
          start: "top 85%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });

      // Decorative elements parallax
      gsap.to(".credibility-orb", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1,
        },
        y: -100,
        rotation: 20,
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      id="credibility"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-cream via-white to-cream"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="credibility-orb absolute -top-40 -right-40 w-[500px] h-[500px] bg-gradient-to-br from-navy/5 via-navy/3 to-transparent rounded-full blur-3xl" />
      <div className="credibility-orb absolute -bottom-40 -left-40 w-[400px] h-[400px] bg-gradient-to-tr from-gold/10 via-gold/5 to-transparent rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="credibility-headline text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy mb-6">
            {credibilityContent.headline}
          </h2>
          <p className="text-xl text-charcoal-light leading-relaxed">
            {credibilityContent.subheadline}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {credibilityContent.stats.map((stat, index) => (
            <motion.div
              key={index}
              className="stat-card card-3d relative p-8 rounded-3xl bg-white shadow-lg shadow-navy/5 border border-navy/5 group hover:shadow-xl hover:shadow-navy/10 transition-all duration-500"
              whileHover={{ y: -8 }}
            >
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-gold/10 to-transparent rounded-bl-3xl rounded-tr-3xl" />

              <div className="relative">
                <div className="text-5xl lg:text-6xl font-bold text-navy mb-2">
                  <CountUp
                    end={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    decimals={stat.value % 1 !== 0 ? 1 : 0}
                    duration={2.5}
                  />
                </div>
                <p className="text-lg font-semibold text-charcoal mb-2">
                  {stat.label}
                </p>
                <p className="text-sm text-charcoal-light leading-relaxed">
                  {stat.description}
                </p>
              </div>

              {/* Hover shine effect */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Guarantee Card */}
        <motion.div
          className="guarantee-card max-w-4xl mx-auto"
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.3 }}
        >
          <div className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-navy via-navy to-navy-dark overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#D4AF37_1px,transparent_1px),linear-gradient(to_bottom,#D4AF37_1px,transparent_1px)] bg-[size:40px_40px]" />
            </div>

            {/* Decorative orbs */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-gold/20 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-emerald/20 rounded-full blur-3xl" />

            <div className="relative flex flex-col md:flex-row items-center gap-8">
              {/* Icon */}
              <div className="flex-shrink-0">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shadow-lg shadow-gold/30 animate-pulse-glow">
                  <Shield className="w-12 h-12 text-navy-dark" />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                  {credibilityContent.guarantee.title}
                </h3>
                <p className="text-lg text-white/80 leading-relaxed mb-6">
                  {credibilityContent.guarantee.description}
                </p>

                {/* Certifications */}
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
                  {["SOC 2 Type II", "GDPR", "ISO 27001", "PCI DSS"].map(
                    (cert, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-light" />
                        <span className="text-sm font-medium text-white">
                          {cert}
                        </span>
                      </div>
                    ),
                  )}
                </div>
              </div>

              {/* Award badge */}
              <div className="hidden lg:flex flex-shrink-0">
                <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                  <Award className="w-10 h-10 text-gold" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
