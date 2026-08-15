'use client';

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { ForPropertyOwners } from './components/ForPropertyOwners';
import { FaqSupport } from './components/FaqSupport';
import { Footer } from './components/Footer';
import { PartnerFormModal } from './components/PartnerFormModal';
import { AppDownloadModal } from './components/AppDownloadModal';

export default function App() {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const [initialBeds, setInitialBeds] = useState('100');

  const handleOpenPartnerModal = (beds?: string) => {
    if (beds) {
      setInitialBeds(beds);
    }
    setPartnerModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-violet-600 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        onOpenPartnerModal={() => handleOpenPartnerModal()}
        onOpenDownloadModal={() => setDownloadModalOpen(true)}
      />

      {/* Main Content */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <Hero
          onOpenPartnerModal={() => handleOpenPartnerModal()}
          onOpenDownloadModal={() => setDownloadModalOpen(true)}
        />

        {/* How It Works (Resident Guide & Interactive App Visualizer) */}
        <HowItWorks />

        {/* For Property Partners (PG/Hostel Owners + Revenue Calculator) */}
        <ForPropertyOwners
          onOpenPartnerModal={(beds) => handleOpenPartnerModal(beds)}
        />

        {/* FAQ & Support Section */}
        <FaqSupport />

      </main>

      {/* Footer */}
      <Footer
        onOpenPartnerModal={() => handleOpenPartnerModal()}
        onOpenDownloadModal={() => setDownloadModalOpen(true)}
      />

      {/* Modals */}
      <PartnerFormModal
        isOpen={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
        initialBeds={initialBeds}
      />

      <AppDownloadModal
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />

    </div>
  );
}


