'use client';

import React from 'react';
import { Building2, TrendingUp, ShieldCheck, Wrench, DollarSign, ArrowRight } from 'lucide-react';

interface ForPropertyOwnersProps {
  onOpenPartnerModal: (beds?: string) => void;
}

export const ForPropertyOwners: React.FC<ForPropertyOwnersProps> = ({ onOpenPartnerModal }) => {
  return (
    <section id="property-partners" className="py-20 bg-gradient-to-b from-slate-900 via-indigo-950 to-slate-900 text-white relative overflow-hidden">

      {/* Background Orbs */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-violet-600/20 blur-3xl rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/20 blur-3xl rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-violet-300 bg-violet-900/60 border border-violet-700/50 px-3.5 py-1.5 rounded-full mb-3">
            <Building2 className="w-3.5 h-3.5 text-violet-400" />
            For PG, Co-living & Hostel Owners
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white">
            Turn your laundry room into a <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-purple-300 to-emerald-400">passive revenue center</span>.
          </h2>

          <p className="mt-4 text-base sm:text-lg text-slate-300 font-normal">
            Zero upfront investment. Zero maintenance hassles. We set up IoT washing machines and manage operations while you earn monthly revenue share.
          </p>
        </div>

        {/* 4 Pillars Grid for Property Owners */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">

          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 backdrop-blur-sm hover:border-violet-500/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-violet-600/30 text-violet-400 flex items-center justify-center mb-4 border border-violet-500/30">
              <DollarSign className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">₹0 Upfront CapEx</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              We provide, deliver, and install commercial grade smart washing machines with zero hardware costs for your property.
            </p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 backdrop-blur-sm hover:border-violet-500/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-600/30 text-emerald-400 flex items-center justify-center mb-4 border border-emerald-500/30">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Passive Revenue Share</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Earn attractive monthly payouts from every wash cycle completed by your residents. Transparent dashboard reporting.
            </p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 backdrop-blur-sm hover:border-violet-500/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-600/30 text-purple-400 flex items-center justify-center mb-4 border border-purple-500/30">
              <Wrench className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">100% Maintenance Covered</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our ground technician team handles machine servicing, preventative maintenance, and repairs within 24 hours.
            </p>
          </div>

          <div className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 backdrop-blur-sm hover:border-violet-500/50 transition-all">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/30 text-indigo-400 flex items-center justify-center mb-4 border border-indigo-500/30">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Higher Resident Delight</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Modern digital amenity that attracts premium tenants, eliminates laundry complaints, and boosts PG retention rates.
            </p>
          </div>

        </div>

        {/* Call to Action Bar */}
        <div className="bg-gradient-to-r from-violet-900/60 via-purple-950/80 to-slate-900 border border-violet-500/30 rounded-3xl p-8 text-center max-w-3xl mx-auto shadow-2xl backdrop-blur-md">
          <h3 className="text-2xl sm:text-3xl font-black text-white mb-3">
            Ready to upgrade your property's laundry room?
          </h3>
          <p className="text-sm text-slate-300 mb-6 max-w-xl mx-auto">
            Get in touch with our team today to get a zero-cost machine installation plan tailored for your PG or hostel.
          </p>
          <button
            onClick={() => onOpenPartnerModal()}
            className="inline-flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white font-extrabold text-sm px-8 py-4 rounded-2xl shadow-lg shadow-violet-900/50 transition-all hover:scale-105 cursor-pointer"
          >
            <Building2 className="w-5 h-5" />
            <span>Partner Your Property</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>

      </div>
    </section>
  );
};

