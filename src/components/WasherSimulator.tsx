'use client';

import React, { useState, useEffect } from 'react';
import {
  Zap,
  Play,
  CheckCircle2,
  Bell,
  Sparkles,
  QrCode,
  RotateCcw,
  Smartphone,
  ShieldCheck,
  CreditCard,
  Check,
} from 'lucide-react';
import { UnwantLogo } from './UnwantLogo';

interface WasherSimulatorProps {
  onOpenDownloadModal: () => void;
}

export const WasherSimulator: React.FC<WasherSimulatorProps> = ({ onOpenDownloadModal }) => {
  const [selectedMachine, setSelectedMachine] = useState<'#01' | '#02' | '#03'>('#03');
  const [selectedCycle, setSelectedCycle] = useState<'quick' | 'normal' | 'heavy'>('normal');
  const [washState, setWashState] = useState<'idle' | 'paying' | 'washing' | 'completed'>('idle');
  const [progress, setProgress] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(15);
  const [showAlert, setShowAlert] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const cycles = {
    quick: { name: 'Quick Wash', price: '₹30', timeMin: 20, desc: 'Light clothes & gym wear' },
    normal: { name: 'Normal Wash', price: '₹40', timeMin: 35, desc: 'Regular cottons & everyday wear' },
    heavy: { name: 'Heavy Wash', price: '₹50', timeMin: 45, desc: 'Bedsheets, jeans & towels' },
  };

  // Wash timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (washState === 'washing') {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setWashState('completed');
            setShowAlert(true);
            return 100;
          }
          return prev + 6.66; // Complete in ~15 seconds for simulation
        });
        setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 0));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [washState]);

  const handleStartPay = () => {
    setWashState('paying');
    setTimeout(() => {
      setWashState('washing');
      setProgress(0);
      setSecondsLeft(15);
      setShowAlert(false);
    }, 1200);
  };

  const handleReset = () => {
    setWashState('idle');
    setProgress(0);
    setSecondsLeft(15);
    setShowAlert(false);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-3xl p-5 sm:p-6 shadow-2xl border border-violet-100 relative overflow-hidden">
      
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <UnwantLogo variant="full" />
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
          Live IoT Interactive Demo
        </span>
      </div>

      {/* Interactive Machine Box */}
      <div className="my-4 bg-gradient-to-b from-violet-50/80 via-purple-50/40 to-slate-50 rounded-2xl p-4 sm:p-5 border border-violet-100 relative">
        
        {/* Floating Completion Alert */}
        {showAlert && (
          <div className="absolute -top-3 right-2 left-2 bg-slate-900 text-white rounded-2xl p-3 shadow-2xl border border-slate-700 text-xs flex items-center justify-between animate-in slide-in-from-top-3 z-20">
            <div className="flex items-center gap-2">
              <div className="bg-emerald-500 rounded-xl p-1.5 text-white">
                <Bell className="w-4 h-4 animate-bounce" />
              </div>
              <div>
                <div className="font-extrabold text-emerald-400">UNWANT RESIDENT ALERT</div>
                <div className="text-[11px] text-slate-200">✨ Wash cycle finished! Collect clothes.</div>
              </div>
            </div>
            <button
              onClick={() => setShowAlert(false)}
              className="text-slate-400 hover:text-white text-xs bg-slate-800 px-2 py-1 rounded-lg"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Machine Selector Tabs */}
        <div className="flex items-center justify-between bg-white p-1 rounded-xl border border-violet-100 shadow-sm mb-4">
          <span className="text-[11px] font-bold text-slate-500 pl-2">Select Unit:</span>
          <div className="flex gap-1">
            {(['#01', '#02', '#03'] as const).map((m) => (
              <button
                key={m}
                onClick={() => {
                  setSelectedMachine(m);
                  if (washState !== 'idle') handleReset();
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-black transition-all ${
                  selectedMachine === m
                    ? 'bg-violet-600 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        {/* Machine Graphics Container */}
        <div className="flex flex-col items-center justify-center my-2">
          
          {/* Machine Unit Frame */}
          <div className="w-40 h-48 bg-white rounded-2xl border-4 border-slate-800 shadow-xl relative flex flex-col items-center justify-between p-3">
            
            {/* Control Panel */}
            <div className="w-full bg-slate-900 rounded-lg p-1.5 text-center flex items-center justify-between">
              <div className="flex gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${washState === 'washing' ? 'bg-emerald-400 animate-ping' : 'bg-slate-500'}`}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400"></span>
              </div>
              
              <span className="font-mono text-[10px] text-emerald-400 font-extrabold">
                {washState === 'washing'
                  ? `${secondsLeft} MIN LEFT`
                  : washState === 'completed'
                  ? 'DONE!'
                  : 'READY'}
              </span>

              <Zap className={`w-3 h-3 ${washState === 'washing' ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
            </div>

            {/* Circular Drum Window */}
            <div className="w-28 h-28 rounded-full border-4 border-slate-800 bg-violet-100 relative flex items-center justify-center overflow-hidden shadow-inner">
              
              {/* Spinning Water & Bubbles animation during wash */}
              {washState === 'washing' && (
                <div className="absolute inset-0 bg-gradient-to-tr from-violet-600/40 via-indigo-500/30 to-purple-600/40 animate-spin duration-1000">
                  <div className="absolute top-2 left-3 w-3 h-3 bg-white/70 rounded-full animate-ping"></div>
                  <div className="absolute bottom-3 right-4 w-2 h-2 bg-white/80 rounded-full"></div>
                </div>
              )}

              {washState === 'completed' && (
                <div className="absolute inset-0 bg-emerald-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 animate-bounce" />
                </div>
              )}

              <div className="w-14 h-14 rounded-full border-2 border-violet-300 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center text-center p-1">
                {washState === 'washing' ? (
                  <>
                    <span className="text-[10px] font-black text-violet-700 animate-pulse">WASHING</span>
                    <span className="text-[9px] font-bold text-slate-600">{Math.round(progress)}%</span>
                  </>
                ) : washState === 'completed' ? (
                  <span className="text-[10px] font-black text-emerald-700">CLEAN!</span>
                ) : (
                  <>
                    <span className="text-[10px] font-black text-slate-800">40°C</span>
                    <span className="text-[8px] font-semibold text-slate-500">READY</span>
                  </>
                )}
              </div>
            </div>

            {/* Machine Serial */}
            <div className="w-full text-center">
              <span className="text-[9px] font-black tracking-widest text-slate-400 uppercase">
                UNWANT IOT {selectedMachine}
              </span>
            </div>
          </div>

          {/* Progress Bar during wash */}
          {washState === 'washing' && (
            <div className="w-full mt-3 bg-slate-200 rounded-full h-2 overflow-hidden shadow-inner">
              <div
                className="bg-gradient-to-r from-violet-600 to-emerald-500 h-full transition-all duration-1000"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          )}

        </div>

        {/* Cycle Selection Controls */}
        {washState === 'idle' && (
          <div className="mt-3 space-y-2">
            <label className="text-[11px] font-black text-slate-700 uppercase tracking-wider block">
              1. Choose Wash Cycle:
            </label>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(cycles) as Array<keyof typeof cycles>).map((key) => {
                const c = cycles[key];
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedCycle(key)}
                    className={`p-2 rounded-xl text-left border transition-all ${
                      selectedCycle === key
                        ? 'bg-violet-600 text-white border-violet-700 shadow-md scale-[1.02]'
                        : 'bg-white text-slate-800 border-slate-200 hover:border-violet-300'
                    }`}
                  >
                    <div className="text-[11px] font-black leading-tight">{c.name}</div>
                    <div className={`text-[10px] font-bold ${selectedCycle === key ? 'text-violet-200' : 'text-violet-700'}`}>
                      {c.price} • {c.timeMin}m
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Start Payment Button */}
            <button
              onClick={handleStartPay}
              className="w-full mt-3 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-700 hover:to-indigo-700 text-white font-black rounded-xl shadow-lg shadow-violet-200 transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-wider active:scale-[0.98]"
            >
              <CreditCard className="w-4 h-4" />
              <span>Simulate UPI Payment ({cycles[selectedCycle].price}) & Start</span>
            </button>
          </div>
        )}

        {/* Processing State */}
        {washState === 'paying' && (
          <div className="py-6 text-center space-y-2">
            <div className="w-8 h-8 border-4 border-violet-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-xs font-bold text-violet-900">Verifying UPI Payment...</p>
            <p className="text-[10px] text-slate-500">Unwant IoT relay connecting to machine {selectedMachine}</p>
          </div>
        )}

        {/* Washing / Active State Info */}
        {washState === 'washing' && (
          <div className="mt-3 bg-white p-3 rounded-xl border border-violet-100 flex items-center justify-between text-xs">
            <div>
              <div className="font-extrabold text-slate-900">{cycles[selectedCycle].name} Active</div>
              <div className="text-[10px] text-slate-500">Machine {selectedMachine} • Automatic Lock Engaged</div>
            </div>
            <button
              onClick={handleReset}
              className="text-[10px] font-bold text-slate-500 hover:text-rose-600 underline flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" /> Stop Test
            </button>
          </div>
        )}

        {/* Completed State Controls */}
        {washState === 'completed' && (
          <div className="mt-3 bg-emerald-50 border border-emerald-200 p-3 rounded-xl text-center space-y-2">
            <div className="text-xs font-extrabold text-emerald-900">Wash Complete! Clothes Sanitized & Ready</div>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-md transition-all flex items-center justify-center gap-1.5 mx-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Test Another Wash Cycle</span>
            </button>
          </div>
        )}

      </div>

      {/* App Quick Link Button */}
      <div className="pt-2 flex items-center justify-between text-xs font-semibold text-slate-600 border-t border-slate-100">
        <span className="text-[11px] text-slate-500">Want live access at your PG?</span>
        <button
          onClick={onOpenDownloadModal}
          className="text-xs font-extrabold text-violet-700 hover:text-violet-900 flex items-center gap-1 bg-violet-50 px-2.5 py-1 rounded-lg border border-violet-200 transition-colors"
        >
          <QrCode className="w-3.5 h-3.5 text-violet-600" />
          <span>Get Resident App</span>
        </button>
      </div>

    </div>
  );
};
