'use client';

import React, { useState } from 'react';
import { X, QrCode, Smartphone, Send, CheckCircle2 } from 'lucide-react';
import { UnwantLogo } from './UnwantLogo';

interface AppDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AppDownloadModal: React.FC<AppDownloadModalProps> = ({ isOpen, onClose }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [smsSent, setSmsSent] = useState(false);

  if (!isOpen) return null;

  const handleSendSms = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length >= 10) {
      setSmsSent(true);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-in fade-in duration-200"
    >
      
      <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-violet-100 relative text-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 p-2 rounded-full transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <UnwantLogo variant="full" className="justify-center mb-3" />

        <h3 className="text-xl font-black text-slate-900 tracking-tight">
          Scan to Download Unwant App
        </h3>
        <p className="text-xs text-slate-500 mt-1 mb-6">
          Scan the QR code with your phone camera or enter your phone number to receive the app link.
        </p>

        {/* QR Code Container */}
        <div className="bg-gradient-to-b from-violet-50 to-purple-50/50 p-6 rounded-3xl border-2 border-violet-200 inline-block shadow-inner mb-6 relative group">
          
          <div className="w-52 h-52 bg-white rounded-2xl p-2 border border-violet-100 shadow-md flex items-center justify-center relative overflow-hidden">
            <img 
              src="/unwant-qr.svg" 
              alt="Scan UNwant App QR Code" 
              className="w-full h-full object-contain rounded-xl"
              referrerPolicy="no-referrer"
            />
          </div>

          <div className="text-[11px] font-extrabold text-violet-800 mt-3 uppercase tracking-wider flex items-center justify-center gap-1">
            <QrCode className="w-3.5 h-3.5" /> Scan With Camera
          </div>
        </div>

        {/* SMS Link Sender */}
        {!smsSent ? (
          <form onSubmit={handleSendSms} className="space-y-2">
            <div className="flex gap-2">
              <input
                type="tel"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="Enter 10-digit mobile number"
                className="flex-1 px-3 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-violet-500"
              />
              <button
                type="submit"
                className="bg-violet-600 hover:bg-violet-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <span>Send Link</span>
                <Send className="w-3 h-3" />
              </button>
            </div>
            <p className="text-[10px] text-slate-400">Free SMS link to download on Android & iOS</p>
          </form>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-3 rounded-2xl text-xs font-bold flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>App download SMS link sent to {phoneNumber}!</span>
          </div>
        )}

      </div>
    </div>
  );
};

