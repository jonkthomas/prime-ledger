"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.from(".testimonials-header", {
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

      // Whale testimonials
      gsap.from(".whale-testimonial", {
        scrollTrigger: {
          trigger: ".whale-grid",
          start: "top 80%",
        },
        opacity: 0,
        y: 60,
        scale: 0.95,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
        immediateRender: false,
      });

      // Standard testimonials
      gsap.from(".standard-testimonial", {
        scrollTrigger: {
          trigger: ".standard-grid",
          start: "top 85%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: {
          amount: 1,
          grid: [4, 3],
          from: "start",
        },
        ease: "power3.out",
        immediateRender: false,
      });
    }, sectionRef);

    return () => ctx.revert();
  });

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative py-32 overflow-hidden bg-gradient-to-b from-cream via-white to-cream-dark"
    >
      {/* Background */}
      <div className="absolute inset-0 dot-pattern opacity-30" />

      {/* Decorative Elements */}
      <div className="absolute top-40 -left-40 w-[500px] h-[500px] bg-gradient-to-br from-navy/5 via-navy/3 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-40 -right-40 w-[400px] h-[400px] bg-gradient-to-tl from-gold/10 via-gold/5 to-transparent rounded-full blur-3xl" />

      <div className="relative container mx-auto px-4">
        {/* Header */}
        <div className="testimonials-header text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block px-4 py-2 rounded-full bg-navy/5 text-navy text-sm font-semibold mb-6 border border-navy/10">
            Client Success Stories
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy mb-6">
            Trusted by{" "}
            <span className="text-gradient-gold">Financial Leaders</span>
          </h2>
          <p className="text-xl text-charcoal-light leading-relaxed">
            See how leading institutions are transforming their financial
            operations with Prime Ledger.
          </p>
        </div>

        {/* Whale Testimonials */}
        <div className="whale-grid grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.whale.map((testimonial, index) => (
            <motion.div
              key={index}
              className="whale-testimonial card-3d relative p-8 rounded-3xl bg-white shadow-xl shadow-navy/5 border border-navy/5 group hover:shadow-2xl hover:shadow-navy/10 transition-all duration-500"
              whileHover={{ y: -10 }}
            >
              {/* Quote icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-gold to-gold-light flex items-center justify-center shadow-lg shadow-gold/30">
                <Quote className="w-6 h-6 text-navy-dark" />
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold/5 to-transparent rounded-bl-[60px] rounded-tr-3xl" />

              <div className="relative pt-4">
                {/* Quote */}
                <blockquote className="text-lg text-charcoal leading-relaxed mb-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-navy to-navy-light flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.author
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-bold text-navy">{testimonial.author}</p>
                    <p className="text-sm text-charcoal-light">
                      {testimonial.title}
                    </p>
                    <p className="text-sm font-medium text-gold">
                      {testimonial.company}
                    </p>
                  </div>
                </div>
              </div>

              {/* Hover shine */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Standard Testimonials */}
        <div className="standard-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {testimonials.standard.map((testimonial, index) => (
            <motion.div
              key={index}
              className="standard-testimonial p-6 rounded-2xl bg-white/80 backdrop-blur-sm border border-navy/5 hover:shadow-lg hover:shadow-navy/5 transition-all duration-300 group"
              whileHover={{ scale: 1.02 }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-charcoal text-sm leading-relaxed mb-4">
                &ldquo;{testimonial.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy/10 to-navy/5 flex items-center justify-center text-navy font-semibold text-sm">
                  {testimonial.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold text-navy text-sm">
                    {testimonial.author}
                  </p>
                  <p className="text-xs text-charcoal-light">
                    {testimonial.title}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
