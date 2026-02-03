"use client";

import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowRight, Play, TrendingUp, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Badge } from "@/components/ui/Badge";
import { heroContent } from "@/lib/content";

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!floatingRef.current) return;
      const xPos = (e.clientX / window.innerWidth - 0.5) * 30;
      const yPos = (e.clientY / window.innerHeight - 0.5) * 30;

      gsap.to(".parallax-slow", {
        x: xPos * 0.5,
        y: yPos * 0.5,
        duration: 1.5,
        ease: "power2.out",
      });
      gsap.to(".parallax-mid", {
        x: xPos * 0.8,
        y: yPos * 0.8,
        duration: 1.2,
        ease: "power2.out",
      });
      gsap.to(".parallax-fast", {
        x: xPos * 1.2,
        y: yPos * 1.2,
        duration: 1,
        ease: "power2.out",
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // GSAP animations
  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Entrance animations
    tl.from(".hero-badge", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "back.out(1.7)",
    })
      .from(
        ".hero-headline-word",
        {
          opacity: 0,
          y: 40,
          duration: 0.8,
          stagger: 0.08,
          ease: "back.out(1.4)",
        },
        "-=0.5",
      )
      .from(
        ".hero-subhead",
        {
          opacity: 0,
          y: 30,
          duration: 0.8,
        },
        "-=0.4",
      )
      .from(
        ".hero-cta",
        {
          opacity: 0,
          y: 20,
          duration: 0.6,
          stagger: 0.1,
        },
        "-=0.3",
      )
      .from(
        ".hero-stat",
        {
          opacity: 0,
          y: 30,
          duration: 0.6,
          stagger: 0.1,
        },
        "-=0.3",
      )
      .from(
        ".floating-card",
        {
          opacity: 0,
          scale: 0.8,
          y: 50,
          duration: 1,
          stagger: 0.2,
          ease: "elastic.out(1, 0.5)",
        },
        "-=0.8",
      );

    // Floating animations for cards
    gsap.to(".floating-card-1", {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(".floating-card-2", {
      y: -20,
      duration: 3.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 0.5,
    });

    gsap.to(".floating-card-3", {
      y: -12,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 1,
    });

    // Scroll-linked gradient orbs
    gsap.to(".hero-orb-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
      x: 150,
      y: -80,
      scale: 1.2,
    });

    gsap.to(".hero-orb-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1.2,
      },
      x: -100,
      y: 60,
      scale: 0.8,
    });

    gsap.to(".hero-orb-3", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 2,
      },
      y: -120,
      scale: 1.4,
    });
  });

  const headlineWords = heroContent.headline.split(" ");
  const highlightWords = heroContent.headlineHighlight.split(" ");

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-cream pt-20"
    >
      {/* Background Layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-cream via-cream-dark to-cream" />

      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-50" />

      {/* Animated Geometric Lines */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="absolute w-full h-full opacity-[0.03]"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="lineGradient"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop offset="0%" stopColor="#1E3A5F" />
              <stop offset="50%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#1E3A5F" />
            </linearGradient>
          </defs>
          <path
            d="M0,50 Q25,30 50,50 T100,50"
            fill="none"
            stroke="url(#lineGradient)"
            strokeWidth="0.15"
            className="animate-pulse"
          />
          <path
            d="M0,30 Q35,10 70,30 T100,30"
            fill="none"
            stroke="#1E3A5F"
            strokeWidth="0.1"
            opacity="0.5"
          />
          <path
            d="M0,70 Q35,90 70,70 T100,70"
            fill="none"
            stroke="#D4AF37"
            strokeWidth="0.1"
            opacity="0.3"
          />
        </svg>
      </div>

      {/* Gradient Orbs - Parallax Layers */}
      <div className="parallax-slow absolute inset-0 pointer-events-none">
        <div className="hero-orb-1 absolute top-20 left-[10%] w-[500px] h-[500px] bg-gradient-to-br from-navy/10 via-navy/5 to-transparent rounded-full blur-3xl" />
        <div className="hero-orb-2 absolute bottom-20 right-[5%] w-[600px] h-[600px] bg-gradient-to-tl from-gold/15 via-gold/5 to-transparent rounded-full blur-3xl" />
      </div>

      <div className="parallax-mid absolute inset-0 pointer-events-none">
        <div className="hero-orb-3 absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-gradient-to-br from-emerald/10 via-emerald/5 to-transparent rounded-full blur-3xl" />
      </div>

      {/* Decorative Elements */}
      <div className="parallax-fast absolute inset-0 pointer-events-none hidden lg:block">
        <div className="absolute top-32 left-20 w-2 h-2 bg-gold rounded-full animate-pulse-glow" />
        <div className="absolute top-48 right-32 w-3 h-3 bg-navy rounded-full opacity-30" />
        <div className="absolute bottom-40 left-1/4 w-2 h-2 bg-emerald rounded-full" />
      </div>

      {/* Floating Glassmorphism Cards */}
      <div
        ref={floatingRef}
        className="absolute inset-0 pointer-events-none hidden lg:block"
      >
        <motion.div
          className="floating-card floating-card-1 parallax-fast absolute top-32 right-24 w-64 p-5 rounded-2xl glass-navy shadow-2xl"
          whileHover={{ scale: 1.05 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-gold" />
            </div>
            <div>
              <p className="text-white/60 text-xs">Real-Time Analytics</p>
              <p className="text-white font-semibold">+24.8% ROI</p>
            </div>
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-gradient-to-r from-gold to-gold-light rounded-full" />
          </div>
        </motion.div>

        <motion.div
          className="floating-card floating-card-2 parallax-mid absolute top-1/2 right-12 w-56 p-4 rounded-2xl glass-navy shadow-2xl"
          whileHover={{ scale: 1.05 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-emerald" />
            </div>
            <div>
              <p className="text-white/60 text-xs">Risk Score</p>
              <p className="text-emerald font-bold text-lg">Low</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="floating-card floating-card-3 parallax-slow absolute bottom-40 left-16 w-60 p-4 rounded-2xl glass-navy shadow-2xl"
          whileHover={{ scale: 1.05 }}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-gold" />
            </div>
            <div>
              <p className="text-white/60 text-xs">Processing</p>
              <p className="text-white font-semibold">150ms avg</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="hero-badge mb-8">
            <Badge variant="gold" className="px-4 py-2">
              <span className="w-2 h-2 bg-emerald rounded-full animate-pulse" />
              {heroContent.badge}
            </Badge>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8">
            {headlineWords.map((word, i) => (
              <span
                key={i}
                className="hero-headline-word inline-block mr-4 text-navy"
              >
                {word}
              </span>
            ))}
            <br className="hidden sm:block" />
            {highlightWords.map((word, i) => (
              <span
                key={i}
                className="hero-headline-word inline-block mr-4 text-gradient-gold"
              >
                {word}
              </span>
            ))}
          </h1>

          {/* Subheadline */}
          <p className="hero-subhead text-lg sm:text-xl lg:text-2xl text-charcoal-light max-w-3xl mx-auto mb-12 leading-relaxed">
            {heroContent.subheadline}
          </p>

          {/* CTAs */}
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <MagneticButton strength={0.4}>
              <Button size="lg" variant="secondary" className="group">
                <span className="flex items-center gap-2">
                  {heroContent.primaryCta}
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </MagneticButton>
            <MagneticButton strength={0.3}>
              <Button size="lg" variant="outline" className="group">
                <span className="flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  {heroContent.secondaryCta}
                </span>
              </Button>
            </MagneticButton>
          </div>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
            {heroContent.stats.map((stat, index) => (
              <div
                key={index}
                className="hero-stat text-center px-6 py-4 rounded-2xl bg-white/50 backdrop-blur-sm border border-navy/5"
              >
                <p className="text-3xl sm:text-4xl font-bold text-navy mb-1">
                  {stat.value}
                </p>
                <p className="text-sm text-charcoal-light">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-navy/30 flex items-start justify-center p-2">
          <motion.div
            className="w-1.5 h-1.5 bg-navy rounded-full"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
