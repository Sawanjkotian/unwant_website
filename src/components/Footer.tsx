'use client';

import React from 'react';
import { UnwantLogo } from './UnwantLogo';
import { Phone, Mail, MapPin, QrCode, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenPartnerModal: () => void;
  onOpenDownloadModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPartnerModal, onOpenDownloadModal }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 border-t border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Col */}
          <div className="lg:col-span-5 space-y-4">
            <UnwantLogo variant="white" />
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              UNwant sets up smart IoT pay-and-use washing machines in co-living spaces, PGs, and college hostels. Wash in just a few taps with instant UPI payments and real-time completion alerts.
            </p>

            <div className="text-xs font-bold text-violet-300 bg-violet-950/80 p-3 rounded-xl border border-violet-800/80 inline-block">
              "Less laundry. <span className="text-white">More living.</span>"
            </div>

            <div className="flex items-center gap-4 text-xs font-bold pt-2">
              <span className="text-slate-500">Active Cities:</span>
              <span className="text-slate-300">Bengaluru • Hyderabad • Pune • NCR • Mumbai</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-black text-white uppercase tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <a
                  href="#how-it-works"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#how-it-works')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-violet-400 transition-colors cursor-pointer"
                >
                  How It Works (4 Steps)
                </a>
              </li>
              <li>
                <a
                  href="#property-partners"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#property-partners')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-violet-400 transition-colors cursor-pointer"
                >
                  For PG & Hostel Owners
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#faq')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hover:text-violet-400 transition-colors cursor-pointer"
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-sm font-black text-white uppercase tracking-wider">Contact & Support</h4>
            
            <div className="space-y-2 text-xs">
              <a
                href="tel:+918431162714"
                className="flex items-center gap-2 text-violet-300 hover:text-white font-bold bg-slate-900 p-2.5 rounded-xl border border-slate-800 transition-colors"
              >
                <Phone className="w-4 h-4 text-violet-400" />
                <span>Helpline: +91 84311 62714</span>
              </a>

              <a
                href="mailto:support@unwant.in"
                className="flex items-center gap-2 text-slate-300 hover:text-white p-2.5 rounded-xl bg-slate-900 border border-slate-800 transition-colors"
              >
                <Mail className="w-4 h-4 text-violet-400" />
                <span>support@unwant.in</span>
              </a>
            </div>

            <div className="pt-2 flex gap-2">
              <button
                onClick={onOpenPartnerModal}
                className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-500 text-white font-bold rounded-xl text-xs shadow-md"
              >
                Partner Your PG
              </button>

              <button
                onClick={onOpenDownloadModal}
                className="px-3 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold rounded-xl text-xs flex items-center gap-1"
              >
                <QrCode className="w-3.5 h-3.5 text-violet-400" />
                <span>App QR</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} UNwant Smart Laundry Solutions. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-slate-600">Privacy Policy • Terms of Service</span>
            <button
              onClick={scrollToTop}
              className="p-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-lg transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
