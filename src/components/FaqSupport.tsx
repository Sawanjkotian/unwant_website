'use client';

import React, { useState } from 'react';
import { ChevronDown, Phone, MessageSquare, Building2, Search, Copy, Check } from 'lucide-react';

export const FaqSupport: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<'residents' | 'partners'>('residents');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const faqs = {
    residents: [
      {
        q: 'How do I pay for my wash using the Unwant App?',
        a: 'You can pay instantly using any UPI app (Google Pay, Paytm, PhonePe, BHIM), Credit/Debit Cards, Netbanking, or your in-app Unwant Resident Wallet balance.',
      },
      {
        q: 'What if a machine stops or there is a power cut mid-wash?',
        a: 'Our smart IoT machines feature auto-resume telemetry. Once power restores, the wash continues from the exact state. If an issue persists, call our resident helpline (+91 84311 62714) for an immediate refund or machine unlock.',
      },
      {
        q: 'Do I need to bring my own detergent?',
        a: 'Yes, residents bring their preferred detergent powder or liquid and pour it into the detergent dispenser tray before tapping "Start Wash".',
      },
      {
        q: 'How will I know when my clothes are ready?',
        a: 'The Unwant App sends a push notification 5 minutes before your wash cycle completes, and a final alert when ready.',
      },
    ],
    partners: [
      {
        q: 'What is the cost for a PG or Hostel owner to install Unwant machines?',
        a: 'We offer a zero upfront CapEx model where Unwant provides, installs, and maintains commercial IoT washing machines at ₹0 cost. Unwant handles all operations while sharing monthly revenue with the property owner.',
      },
      {
        q: 'Who handles machine maintenance, repairs, and detergent area cleanliness?',
        a: 'Unwant provides end-to-end operational management. Our local field engineers perform routine sanitization, preventative maintenance, and 24-hour service response.',
      },
      {
        q: 'How do property owners receive their monthly revenue share payouts?',
        a: 'Property owners receive automated monthly revenue share transfers directly into their bank account on the 5th of every month, complete with a transparent dashboard report.',
      },
      {
        q: 'What plumbing and electrical requirements are needed?',
        a: 'Unwant machines require a standard 15A electrical socket, a 0.5-inch water inlet line, and a standard water drain point. Our installation team conducts a free site survey.',
      },
    ],
  };

  const currentFaqs = faqs[activeCategory].filter(
    (f) =>
      f.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.a.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+918431162714');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="faq" className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-violet-700 bg-violet-100 px-3.5 py-1 rounded-full mb-3">
            Got Questions?
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="text-violet-600">Questions</span>.
          </h2>

          <p className="mt-3 text-base text-slate-600">
            Find quick answers for residents and property partners.
          </p>

          {/* Search Box */}
          <div className="mt-6 max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search questions (e.g. UPI, maintenance, cost)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-violet-500 shadow-sm"
            />
          </div>

          {/* Category Tabs */}
          <div className="mt-6 inline-flex bg-white p-1.5 rounded-2xl border border-slate-200 shadow-sm gap-1">
            <button
              onClick={() => {
                setActiveCategory('residents');
                setOpenIndex(0);
              }}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeCategory === 'residents'
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-200'
                  : 'text-slate-600 hover:text-violet-700'
              }`}
            >
              <span>For Residents</span>
            </button>

            <button
              onClick={() => {
                setActiveCategory('partners');
                setOpenIndex(0);
              }}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                activeCategory === 'partners'
                  ? 'bg-violet-600 text-white shadow-md shadow-violet-200'
                  : 'text-slate-600 hover:text-violet-700'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>For Property Owners</span>
            </button>
          </div>

        </div>

        {/* Accordion List */}
        <div className="max-w-3xl mx-auto space-y-4 mb-16">
          {currentFaqs.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
              No questions found matching "{searchQuery}". Call our support line below for help!
            </div>
          ) : (
            currentFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden transition-all shadow-sm"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                  className="w-full text-left p-5 font-bold text-slate-900 flex items-center justify-between gap-4 hover:text-violet-700 transition-colors text-sm sm:text-base cursor-pointer"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-violet-600 shrink-0 transition-transform duration-200 ${
                      openIndex === idx ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {openIndex === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in duration-200">
                    {faq.a}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Direct Contact Banner */}
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-3xl p-6 sm:p-8 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div>
            <div className="text-xs uppercase font-extrabold text-violet-200 tracking-wider mb-1">
              Direct Support & Helpline
            </div>
            <h3 className="text-xl sm:text-2xl font-black">
              Need immediate help or site inspection?
            </h3>
            <p className="text-xs sm:text-sm text-violet-100 mt-1">
              Our team is available 7 days a week to support residents and property partners.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href="tel:+918431162714"
              className="bg-white text-violet-900 hover:bg-violet-50 font-black text-xs sm:text-sm px-4 py-3 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <Phone className="w-4 h-4 text-violet-600" />
              <span>Call Helpline</span>
            </a>

            <button
              onClick={handleCopyPhone}
              className="bg-violet-900/60 hover:bg-violet-900 border border-violet-400/40 text-white font-bold text-xs px-3.5 py-3 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy No.'}</span>
            </button>

            <a
              href="https://wa.me/918431162714"
              target="_blank"
              rel="noreferrer"
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-xl shadow-md transition-all flex items-center gap-2 cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Chat</span>
            </a>
          </div>

        </div>

      </div>
    </section>
  );
};

