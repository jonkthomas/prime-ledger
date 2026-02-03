"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { CheckCircle2, Lightbulb, ArrowRight } from "lucide-react";
import { fascinations } from "@/lib/content";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function Fascinations() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".fascinations-header", {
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

      // Fascination items stagger
      gsap.from(".fascination-item", {
        scrollTrigger: {
          trigger: ".fascinations-grid",
          start: "top 80%",
        },
        opacity: 0,
        x: -30,
        duration: 0.6,
        stagger: 0.08,
        ease: "power3.out",
        immediateRender: false,
      });

      // CTA animation
      gsap.from(".fascinations-cta", {
        scrollTrigger: {
          trigger: ".fascinations-cta",
          start: "top 90%",
        },
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power3.out",
        immediateRender: false,
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      id="insights"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-navy-dark via-navy to-navy-dark"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(212,175,55,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(212,175,55,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Gradient Orbs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-gradient-to-br from-gold/10 via-gold/5 to-transparent rounded-full blur-3xl animate-morph" />
      <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-gradient-to-tl from-emerald/10 via-emerald/5 to-transparent rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="fascinations-header max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gold/10 text-gold text-sm font-semibold mb-6 border border-gold/20">
            <Lightbulb className="w-4 h-4" />
            Intelligence Insights
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            What You&apos;ll{" "}
            <span className="text-gradient-gold">Discover</span>
          </h2>
          <p className="text-xl text-white/70 leading-relaxed">
            Strategic insights that transform how financial leaders think about
            data, risk, and opportunity.
          </p>
        </div>

        {/* Fascinations Grid */}
        <div className="fascinations-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mb-16">
          {fascinations.map((fascination, index) => (
            <motion.div
              key={index}
              className="fascination-item group relative p-5 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-gold/30 hover:bg-white/10 transition-all duration-300"
              whileHover={{ x: 10 }}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <CheckCircle2 className="w-4 h-4 text-gold" />
                </div>
                <p className="text-white/80 leading-relaxed group-hover:text-white transition-colors duration-300">
                  {fascination}
                </p>
              </div>

              {/* Hover indicator */}
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                <ArrowRight className="w-5 h-5 text-gold" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="fascinations-cta text-center">
          <p className="text-white/60 mb-6 text-lg">
            Ready to unlock these insights for your organization?
          </p>
          <MagneticButton strength={0.4}>
            <Button size="lg" variant="secondary" className="group">
              <span className="flex items-center gap-2">
                Get Early Access
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </Button>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
