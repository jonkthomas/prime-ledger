"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Shield, CheckCircle2, Lock, Server, Globe, Clock } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const securityBadges = [
  {
    icon: Shield,
    title: "SOC 2 Type II",
    description: "Certified",
    color: "emerald",
  },
  {
    icon: Globe,
    title: "GDPR",
    description: "Compliant",
    color: "emerald",
  },
  {
    icon: Lock,
    title: "ISO 27001",
    description: "Certified",
    color: "emerald",
  },
  {
    icon: Server,
    title: "PCI DSS",
    description: "Level 1",
    color: "emerald",
  },
];

const microBadges = [
  { icon: Lock, label: "Bank-level encryption" },
  { icon: Clock, label: "99.97% uptime" },
  { icon: Shield, label: "24/7 monitoring" },
];

export function SecurityBadges() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".security-header", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });

      // Main badges stagger
      gsap.from(".security-badge", {
        scrollTrigger: {
          trigger: ".security-badges-grid",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        scale: 0.95,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.4)",
        immediateRender: false,
      });

      // Micro badges
      gsap.from(".micro-badge", {
        scrollTrigger: {
          trigger: ".micro-badges",
          start: "top 90%",
        },
        opacity: 0,
        x: -20,
        duration: 0.5,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
      });

      // Shield icon pulsing glow
      gsap.to(".shield-glow", {
        boxShadow:
          "0 0 30px rgba(16, 185, 129, 0.5), 0 0 60px rgba(16, 185, 129, 0.3)",
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      id="security"
      className="relative py-20 overflow-hidden bg-gradient-to-b from-cream via-white to-cream"
    >
      {/* Background */}
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="security-header text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 text-emerald-dark text-sm font-semibold mb-4 border border-emerald/20">
            <Shield className="w-4 h-4" />
            Enterprise Security
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
            Bank-Level Security & Compliance
          </h2>
          <p className="text-lg text-charcoal-light max-w-2xl mx-auto">
            Your data is protected by the same security standards trusted by the
            world&apos;s leading financial institutions.
          </p>
        </div>

        {/* Main Security Badges */}
        <div className="security-badges-grid flex flex-wrap items-center justify-center gap-4 mb-10">
          {securityBadges.map((badge, index) => (
            <motion.div
              key={index}
              className="security-badge group relative"
              whileHover={{ scale: 1.05, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              <div className="relative px-6 py-4 rounded-2xl bg-white shadow-lg shadow-navy/5 border border-navy/5 hover:border-gold/30 transition-all duration-300">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="relative flex items-center gap-4">
                  <div
                    className={`shield-glow w-12 h-12 rounded-xl bg-gradient-to-br from-emerald/20 to-emerald/10 flex items-center justify-center`}
                  >
                    <badge.icon className="w-6 h-6 text-emerald" />
                  </div>
                  <div>
                    <p className="font-bold text-navy">{badge.title}</p>
                    <div className="flex items-center gap-1 text-sm text-emerald">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{badge.description}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Micro Badges */}
        <div className="micro-badges flex flex-wrap items-center justify-center gap-3">
          {microBadges.map((badge, index) => (
            <motion.div
              key={index}
              className="micro-badge flex items-center gap-2 px-4 py-2 rounded-full bg-navy/5 border border-navy/10 hover:border-gold/30 transition-colors"
              whileHover={{ scale: 1.02 }}
            >
              <badge.icon className="w-4 h-4 text-gold" />
              <span className="text-sm font-medium text-charcoal">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
