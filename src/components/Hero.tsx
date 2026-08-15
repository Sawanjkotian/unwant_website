'use client';

import React from 'react';
import { Building2, Sparkles, ArrowRight, QrCode } from 'lucide-react';
import { WasherSimulator } from './WasherSimulator';

interface HeroProps {
  onOpenPartnerModal: () => void;
  onOpenDownloadModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenPartnerModal,
  onOpenDownloadModal,
}) => {
  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-gradient-to-b from-violet-50/70 via-white to-white">
      {/* Background Decorative Graphic Orbs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-violet-200/40 blur-3xl rounded-full pointer-events-none -z-10"></div>
      <div className="absolute top-40 right-0 w-96 h-96 bg-purple-300/20 blur-2xl rounded-full pointer-events-none -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Copy */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Category / Launch Badge */}
            <div className="inline-flex items-center gap-2 bg-violet-100/90 border border-violet-200 px-3.5 py-1.5 rounded-full text-xs font-bold text-violet-800 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-violet-600 animate-pulse" />
              <span>Smart Laundry for Co-living, PGs & Hostels</span>
              <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-violet-400"></span>
              <span className="hidden sm:inline-block text-violet-600 font-semibold">Zero CapEx for Property Owners</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Less laundry.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-700 via-purple-600 to-indigo-600 block sm:inline">
                More living.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-600 font-normal max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              UNwant sets up smart IoT pay-and-use washing machines in co-living spaces, PGs, and college hostels. Wash in just a few taps with instant UPI payments and real-time completion alerts.
            </p>

            {/* Printables Value Trio Bar: BOOK | WASH | RELAX */}
            <div className="bg-gradient-to-r from-violet-600 to-purple-600 text-white rounded-2xl p-4 shadow-xl shadow-violet-200 max-w-xl mx-auto lg:mx-0">
              <div className="text-xs uppercase font-extrabold tracking-widest text-violet-200 mb-2 text-center lg:text-left">
                The Unwant 3-Step Promise
              </div>
              <div className="grid grid-cols-3 gap-2 text-center divide-x divide-violet-400/40">
                <button
                  onClick={onOpenDownloadModal}
                  className="px-1 hover:bg-white/10 p-1 rounded-xl transition-colors text-left sm:text-center"
                >
                  <div className="font-extrabold text-base sm:text-lg tracking-tight flex items-center justify-center gap-1">
                    <span>1. BOOK</span>
                  </div>
                  <div className="text-[11px] text-violet-100 font-medium text-center">Via App</div>
                </button>

                <div className="px-1 p-1">
                  <div className="font-extrabold text-base sm:text-lg tracking-tight flex items-center justify-center gap-1">
                    <span>2. WASH</span>
                  </div>
                  <div className="text-[11px] text-violet-100 font-medium text-center">Hassle-Free</div>
                </div>

                <button
                  onClick={onOpenDownloadModal}
                  className="px-1 hover:bg-white/10 p-1 rounded-xl transition-colors text-left sm:text-center"
                >
                  <div className="font-extrabold text-base sm:text-lg tracking-tight flex items-center justify-center gap-1">
                    <span>3. RELAX</span>
                  </div>
                  <div className="text-[11px] text-violet-100 font-medium text-center">Live Alerts</div>
                </button>
              </div>
            </div>

            {/* CTA Buttons Row */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                onClick={onOpenPartnerModal}
                className="w-full sm:w-auto px-7 py-4 bg-violet-600 hover:bg-violet-700 text-white font-bold rounded-2xl shadow-lg shadow-violet-200 hover:shadow-violet-300 transition-all flex items-center justify-center gap-2 group text-base cursor-pointer active:scale-95"
              >
                <Building2 className="w-5 h-5" />
                <span>Partner Your Property</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onOpenDownloadModal}
                className="w-full sm:w-auto px-6 py-4 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 text-base cursor-pointer active:scale-95"
              >
                <QrCode className="w-5 h-5 text-violet-400" />
                <span>Get Resident App</span>
              </button>
            </div>

            {/* Social Proof Stats Bar */}
            <div className="pt-4 border-t border-slate-200/80 grid grid-cols-3 gap-4 text-center lg:text-left max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900">150+</div>
                <div className="text-xs font-semibold text-slate-500">Properties Active</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-violet-600">50K+</div>
                <div className="text-xs font-semibold text-slate-500">Washes Completed</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900">4.9★</div>
                <div className="text-xs font-semibold text-slate-500">Resident Rating</div>
              </div>
            </div>

          </div>

          {/* Right Interactive Mockup / Visual Container */}
          <div className="lg:col-span-5 relative flex justify-center">
            <WasherSimulator onOpenDownloadModal={onOpenDownloadModal} />
          </div>

        </div>
      </div>
    </section>
  );
};
