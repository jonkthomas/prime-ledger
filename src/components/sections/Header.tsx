"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { siteConfig, navigation } from "@/lib/content";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "py-3 bg-white/90 backdrop-blur-lg shadow-lg shadow-navy/5"
            : "py-5 bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-navy to-navy-dark flex items-center justify-center">
                  <span className="text-gold font-bold text-xl">P</span>
                </div>
                <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm" />
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-bold text-navy">
                  {siteConfig.name}
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-charcoal hover:text-navy font-medium transition-colors duration-300 relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href="#consultation"
                className="text-charcoal hover:text-navy font-medium transition-colors"
              >
                Sign In
              </a>
              <MagneticButton strength={0.3}>
                <Button size="sm" variant="primary">
                  Get Started
                </Button>
              </MagneticButton>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-navy/5 text-navy hover:bg-navy/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-x-0 top-[72px] z-40 lg:hidden"
          >
            <div className="bg-white/95 backdrop-blur-lg shadow-xl shadow-navy/10 border-t border-navy/5">
              <div className="container mx-auto px-4 py-6">
                <nav className="space-y-1">
                  {navigation.map((item, index) => (
                    <motion.a
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center justify-between px-4 py-3 rounded-xl text-charcoal hover:bg-navy/5 hover:text-navy font-medium transition-all duration-300"
                    >
                      {item.name}
                      <ChevronRight className="w-4 h-4" />
                    </motion.a>
                  ))}
                </nav>

                <div className="mt-6 pt-6 border-t border-navy/10 space-y-3">
                  <a
                    href="#consultation"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block w-full text-center py-3 rounded-xl text-navy font-medium hover:bg-navy/5 transition-colors"
                  >
                    Sign In
                  </a>
                  <a
                    href="#consultation"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button className="w-full" variant="primary">
                      Get Started
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
