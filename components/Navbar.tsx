"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Product", href: "#features" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-bg-base/90 backdrop-blur-md border-b border-bg-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-container section-padding">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-teal flex items-center justify-center shadow-glow-blue">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="1" y="1" width="6" height="6" rx="1.5" fill="white" opacity="0.9" />
                <rect x="9" y="1" width="6" height="6" rx="1.5" fill="white" opacity="0.6" />
                <rect x="1" y="9" width="6" height="6" rx="1.5" fill="white" opacity="0.6" />
                <rect x="9" y="9" width="6" height="6" rx="1.5" fill="white" opacity="0.9" />
              </svg>
            </div>
            <span className="text-text-primary font-semibold text-[15px] tracking-tight">
              OperatorOS
            </span>
          </a>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="px-3.5 py-2 text-sm text-text-secondary hover:text-text-primary transition-colors rounded-md hover:bg-white/5"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="#early-access"
              className="text-sm text-text-secondary hover:text-text-primary transition-colors px-3 py-1.5"
            >
              Get Early Access
            </a>
            <a
              href="#demo"
              className="text-sm font-medium bg-accent-blue hover:bg-accent-blue/90 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-glow-blue hover:shadow-glow-blue hover:-translate-y-px"
            >
              Book a Demo
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 text-text-secondary hover:text-text-primary"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-bg-border mt-1 pt-4">
            <ul className="flex flex-col gap-1 mb-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="block px-3 py-2.5 text-sm text-text-secondary hover:text-text-primary transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2">
              <a
                href="#early-access"
                className="text-center text-sm text-text-secondary border border-bg-border hover:border-white/20 px-4 py-2.5 rounded-lg transition-colors"
              >
                Get Early Access
              </a>
              <a
                href="#demo"
                className="text-center text-sm font-medium bg-accent-blue text-white px-4 py-2.5 rounded-lg"
              >
                Book a Demo
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
