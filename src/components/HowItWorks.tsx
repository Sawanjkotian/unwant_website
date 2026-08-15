'use client';

import React, { useState } from 'react';
import { Smartphone, CreditCard, Play, Bell, Shield, Wallet, Tag, Shirt, Radio, CheckCircle2 } from 'lucide-react';

export const HowItWorks: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const steps = [
    {
      num: 1,
      title: 'CHECK MACHINE AVAILABILITY',
      desc: 'Open the Unwant App to view live machine status and availability at your property in real time.',
      icon: Smartphone,
      mockupTitle: 'Unwant App • Live Floor Status',
      mockupContent: (
        <div className="space-y-2 text-xs">
          <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center justify-between">
            <div>
              <span className="font-extrabold text-emerald-900 block">Machine #01 • Available</span>
              <span className="text-[10px] text-emerald-700">7kg Drum • Clean & Disinfected</span>
            </div>
            <span className="bg-emerald-600 text-white font-black px-2 py-1 rounded text-[10px]">READY</span>
          </div>
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between">
            <div>
              <span className="font-extrabold text-amber-900 block">Machine #02 • In Use</span>
              <span className="text-[10px] text-amber-700">12 min remaining for Resident #204</span>
            </div>
            <span className="bg-amber-500 text-white font-black px-2 py-1 rounded text-[10px]">BUSY</span>
          </div>
        </div>
      ),
    },
    {
      num: 2,
      title: 'LOAD CLOTHES & DETERGENT',
      desc: 'Put your clothes and detergent into the available machine, then close the lid securely.',
      icon: Shirt,
      mockupTitle: 'Step 2 • Machine Ready',
      mockupContent: (
        <div className="p-4 bg-violet-50 border border-violet-200 rounded-2xl text-center space-y-2 text-xs">
          <div className="w-10 h-10 bg-violet-600 text-white rounded-full flex items-center justify-center mx-auto font-black">
            7kg
          </div>
          <div className="font-bold text-slate-800">Lid Closed & Sensor Engaged</div>
          <p className="text-[11px] text-slate-500">Pour liquid/powder detergent in compartment A and close door.</p>
        </div>
      ),
    },
    {
      num: 3,
      title: 'SELECT & TAP "START WASH"',
      desc: 'Select your machine number in the app, pay via UPI or card, and tap to start instantly.',
      icon: CreditCard,
      mockupTitle: 'Step 3 • Instant UPI Checkout',
      mockupContent: (
        <div className="p-3 bg-white border border-slate-200 rounded-2xl space-y-2 text-xs">
          <div className="flex justify-between items-center font-bold text-slate-800 pb-2 border-b border-slate-100">
            <span>Normal Wash Cycle</span>
            <span className="text-violet-700 font-extrabold">₹40.00</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px]">
            <div className="p-2 bg-slate-50 rounded-lg border border-slate-200 font-extrabold text-center text-slate-700">
              Google Pay UPI
            </div>
            <div className="p-2 bg-violet-50 rounded-lg border border-violet-200 font-extrabold text-center text-violet-700">
              Paytm / PhonePe
            </div>
          </div>
        </div>
      ),
    },
    {
      num: 4,
      title: 'GET NOTIFIED & COLLECT',
      desc: "Relax! Receive a push alert when your wash cycle completes so you can grab your clothes.",
      icon: Bell,
      mockupTitle: 'Step 4 • Push Notification',
      mockupContent: (
        <div className="p-3.5 bg-slate-900 text-white rounded-2xl space-y-1 text-xs shadow-lg">
          <div className="flex items-center gap-1.5 text-violet-400 font-extrabold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>WASH CYCLE COMPLETED</span>
          </div>
          <p className="text-[11px] text-slate-300">Your clothes are ready! Collect from Machine #01 within 10 mins.</p>
        </div>
      ),
    },
  ];

  const currentStepData = steps.find((s) => s.num === activeStep) || steps[0];

  return (
    <section id="how-it-works" className="py-20 bg-slate-50 relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="inline-block text-xs font-black uppercase tracking-widest text-violet-700 bg-violet-100 px-3 py-1 rounded-full mb-3">
            Resident Guide
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Wash in just <span className="text-violet-600 underline decoration-violet-300 decoration-wavy">4 simple steps</span>.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            No coin slots, no cash hassles, no long queues. Check live machine availability and launch washes directly from your phone. Click a step below to view the app guide!
          </p>
        </div>

        {/* Interactive Step Selector Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {steps.map((step) => {
            const IconComponent = step.icon;
            const isActive = activeStep === step.num;
            return (
              <button
                key={step.num}
                onClick={() => setActiveStep(step.num)}
                className={`text-left rounded-2xl p-6 border transition-all relative group cursor-pointer ${
                  isActive
                    ? 'bg-white border-2 border-violet-600 shadow-xl scale-[1.02]'
                    : 'bg-white/80 border-slate-200 hover:border-violet-300 hover:bg-white shadow-sm'
                }`}
              >
                {/* Step Number Badge */}
                <div
                  className={`w-9 h-9 rounded-xl font-extrabold flex items-center justify-center text-sm mb-4 transition-all ${
                    isActive
                      ? 'bg-violet-600 text-white shadow-md shadow-violet-300 scale-110'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {step.num}
                </div>

                <div
                  className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
                    isActive ? 'bg-violet-600 text-white' : 'bg-violet-50 text-violet-700'
                  }`}
                >
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="text-base font-extrabold text-slate-900 tracking-tight mb-1.5 uppercase">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {step.desc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Step App Visualizer Card */}
        <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 border-2 border-violet-200 shadow-xl mb-16">
          <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
            <span className="text-xs font-black text-violet-800 uppercase tracking-wider flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-violet-600" />
              {currentStepData.mockupTitle}
            </span>
            <span className="text-[10px] font-extrabold bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full">
              STEP {currentStepData.num} OF 4
            </span>
          </div>
          {currentStepData.mockupContent}
        </div>

        {/* Key Resident Features */}
        <div className="pt-10 border-t border-slate-200">
          <div className="text-center mb-8">
            <h3 className="text-xl font-extrabold text-slate-900">Why Residents Love Unwant</h3>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            
            <div className="bg-white rounded-3xl p-6 border border-violet-100 shadow-sm hover:shadow-md transition-all text-center">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center mx-auto mb-4">
                <Radio className="w-6 h-6 animate-pulse" />
              </div>
              <h4 className="text-base font-black text-slate-900 mb-2">LIVE AVAILABILITY</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Check machine availability live from your room before walking down. Zero empty trips and zero waiting lines.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-violet-100 shadow-sm hover:shadow-md transition-all text-center">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="text-base font-black text-slate-900 mb-2">SAFE & HYGIENIC</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Commercial grade, well-maintained machines with drum sanitization for a spotless, germ-free wash every time.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-violet-100 shadow-sm hover:shadow-md transition-all text-center">
              <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center mx-auto mb-4">
                <Wallet className="w-6 h-6" />
              </div>
              <h4 className="text-base font-black text-slate-900 mb-2">CASHLESS PAYMENTS</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Pay seamlessly using your favorite apps: UPI (GPay, Paytm, PhonePe), Cards, Netbanking, or Wallet.
              </p>
            </div>

            <div className="bg-white rounded-3xl p-6 border border-violet-100 shadow-sm hover:shadow-md transition-all text-center">
              <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mx-auto mb-4">
                <Tag className="w-6 h-6" />
              </div>
              <h4 className="text-base font-black text-slate-900 mb-2">AFFORDABLE PRICING</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Transparent pocket-friendly rates starting from ₹20. No monthly commitments, pay only when you wash.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};


