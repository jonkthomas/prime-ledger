"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import {
  BarChart3,
  Shield,
  Zap,
  Lock,
  Globe,
  Users,
  ArrowRight,
} from "lucide-react";
import { features } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  BarChart3,
  Shield,
  Zap,
  Lock,
  Globe,
  Users,
};

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".features-header", {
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

      // Feature cards stagger with grid pattern
      gsap.from(".feature-card", {
        scrollTrigger: {
          trigger: ".features-grid",
          start: "top 80%",
        },
        opacity: 0,
        y: 80,
        scale: 0.95,
        duration: 0.8,
        stagger: {
          amount: 0.8,
          grid: [2, 3],
          from: "start",
        },
        ease: "power3.out",
        immediateRender: false,
      });

      // Decorative orb parallax
      gsap.to(".features-orb", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
        y: -150,
        rotation: -20,
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      id="features"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-navy via-navy-dark to-navy"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Gradient Orbs */}
      <div className="features-orb absolute top-20 -right-40 w-[600px] h-[600px] bg-gradient-to-br from-gold/10 via-gold/5 to-transparent rounded-full blur-3xl" />
      <div className="features-orb absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gradient-to-tr from-emerald/10 via-emerald/5 to-transparent rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="features-header text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-semibold mb-6 border border-gold/20">
            Platform Capabilities
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Intelligence That{" "}
            <span className="text-gradient-gold">Drives Results</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed">
            Every feature engineered for precision, speed, and security. Built
            by financial experts for financial leaders.
          </p>
        </div>

        {/* Features Grid */}
        <div className="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div
                key={index}
                className="feature-card group relative p-8 rounded-3xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-gold/30 transition-all duration-500"
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                {/* Hover glow effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    {Icon && <Icon className="w-8 h-8 text-gold" />}
                  </div>
                  {/* Decorative ring */}
                  <div className="absolute -inset-2 rounded-2xl border border-gold/10 opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500" />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gold transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-white/60 leading-relaxed mb-4">
                    {feature.description}
                  </p>

                  {/* Learn more link */}
                  <div className="flex items-center gap-2 text-gold/70 text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Corner decoration */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-gold/20 rounded-tr-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-gold/20 rounded-bl-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p className="text-white/60 mb-4">
            Ready to see these features in action?
          </p>
          <a
            href="#consultation"
            className="inline-flex items-center gap-2 text-gold font-semibold hover:gap-3 transition-all duration-300"
          >
            Schedule a Demo
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
