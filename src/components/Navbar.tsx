'use client';

import React, { useState, useEffect } from 'react';
import { UnwantLogo } from './UnwantLogo';
import { Phone, QrCode, Building2, Menu, X, Smartphone, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenPartnerModal: () => void;
  onOpenDownloadModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPartnerModal, onOpenDownloadModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'For Property Partners', href: '#property-partners' },
    { label: 'FAQ & Support', href: '#faq' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-violet-100 py-3'
          : 'bg-white/80 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center group cursor-pointer"
          >
            <UnwantLogo variant="full" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-semibold text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="hover:text-violet-700 transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-violet-600 hover:after:w-full after:transition-all cursor-pointer"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Direct Phone Support button */}
            <a
              href="tel:+918431162714"
              className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-violet-700 bg-slate-100 hover:bg-violet-50 px-3 py-2 rounded-xl transition-colors border border-slate-200 hover:border-violet-200"
              title="Call Unwant Support"
            >
              <Phone className="w-3.5 h-3.5 text-violet-600" />
              <span>+91 84311 62714</span>
            </a>

            {/* Scan QR App Download */}
            <button
              onClick={onOpenDownloadModal}
              className="flex items-center gap-1.5 text-xs font-bold text-violet-700 bg-violet-50 hover:bg-violet-100 border border-violet-200 px-3.5 py-2 rounded-xl transition-all"
            >
              <QrCode className="w-3.5 h-3.5 text-violet-600" />
              <span>Get App</span>
            </button>

            {/* Partner With Us CTA */}
            <button
              onClick={onOpenPartnerModal}
              className="flex items-center gap-2 text-xs font-bold text-white bg-violet-600 hover:bg-violet-700 shadow-md shadow-violet-200 px-4 py-2.5 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Building2 className="w-4 h-4" />
              <span>Partner Your PG</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              onClick={onOpenPartnerModal}
              className="text-xs font-bold text-white bg-violet-600 px-3 py-1.5 rounded-lg md:hidden"
            >
              Partner
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-violet-700 focus:outline-none"
              aria-label="Toggle Navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-violet-100 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col space-y-3 font-semibold text-slate-700 pb-4 border-b border-slate-100">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-violet-600 transition-colors py-1.5 text-base"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-4 flex flex-col gap-3">
            <a
              href="tel:+918431162714"
              className="flex items-center justify-center gap-2 text-sm font-bold text-slate-800 bg-slate-100 py-2.5 rounded-xl border border-slate-200"
            >
              <Phone className="w-4 h-4 text-violet-600" />
              <span>Need Help? +91 84311 62714</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDownloadModal();
                }}
                className="flex items-center justify-center gap-2 text-xs font-bold text-violet-700 bg-violet-50 py-2.5 rounded-xl border border-violet-200"
              >
                <Smartphone className="w-4 h-4 text-violet-600" />
                <span>Scan / App</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenPartnerModal();
                }}
                className="flex items-center justify-center gap-2 text-xs font-bold text-white bg-violet-600 py-2.5 rounded-xl shadow-md shadow-violet-200"
              >
                <Building2 className="w-4 h-4" />
                <span>Partner PG</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
