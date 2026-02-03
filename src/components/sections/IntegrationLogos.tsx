"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

// Placeholder logos represented as styled text/icons
// In production, these would be actual SVG logos
const integrations = [
  { name: "Plaid", category: "Banking" },
  { name: "Stripe", category: "Payments" },
  { name: "AWS", category: "Cloud" },
  { name: "Salesforce", category: "CRM" },
  { name: "Bloomberg", category: "Data" },
  { name: "Reuters", category: "News" },
  { name: "Quickbooks", category: "Accounting" },
  { name: "Slack", category: "Communication" },
];

export function IntegrationLogos() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".integrations-header", {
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

      // Logos stagger on desktop
      gsap.from(".integration-logo", {
        scrollTrigger: {
          trigger: ".integrations-grid",
          start: "top 85%",
        },
        opacity: 0,
        y: 30,
        duration: 0.6,
        stagger: 0.1,
        ease: "power3.out",
        immediateRender: false,
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      className="relative py-16 overflow-hidden bg-cream"
    >
      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="integrations-header text-center mb-12">
          <p className="text-charcoal-light text-sm font-medium uppercase tracking-wider mb-3">
            Seamlessly integrates with your existing infrastructure
          </p>
          <h3 className="text-2xl font-bold text-navy">
            Trusted Integration Partners
          </h3>
        </div>

        {/* Desktop Grid */}
        <div className="integrations-grid hidden md:flex flex-wrap items-center justify-center gap-8 lg:gap-12">
          {integrations.map((integration, index) => (
            <motion.div
              key={index}
              className="integration-logo group relative"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.2 }}
            >
              <div className="relative px-6 py-4 rounded-xl bg-white/50 backdrop-blur-sm border border-transparent hover:border-gold/20 hover:bg-white transition-all duration-300">
                {/* Logo placeholder - grayscale by default, color on hover */}
                <div className="flex flex-col items-center gap-1">
                  <span className="text-xl font-bold text-charcoal-light group-hover:text-navy transition-colors duration-300 grayscale group-hover:grayscale-0">
                    {integration.name}
                  </span>
                  <span className="text-xs text-charcoal-light/60 group-hover:text-gold transition-colors duration-300">
                    {integration.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Marquee */}
        <div className="md:hidden relative overflow-hidden">
          <motion.div
            className="flex gap-8"
            animate={{
              x: [0, "-50%"],
            }}
            transition={{
              x: {
                duration: 20,
                repeat: Infinity,
                ease: "linear",
                repeatType: "loop",
              },
            }}
            style={{ width: "fit-content" }}
          >
            {/* Render twice for seamless loop */}
            {[...integrations, ...integrations].map((integration, index) => (
              <div
                key={index}
                className="flex-shrink-0 px-6 py-3 rounded-xl bg-white/50 backdrop-blur-sm"
              >
                <span className="text-lg font-bold text-charcoal-light whitespace-nowrap">
                  {integration.name}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Gradient fade edges */}
          <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-cream to-transparent pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-cream to-transparent pointer-events-none" />
        </div>

        {/* Bottom note */}
        <p className="text-center text-sm text-charcoal-light mt-8">
          And 50+ more integrations available through our open API
        </p>
      </div>
    </section>
  );
}
