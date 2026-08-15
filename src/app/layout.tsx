import React from 'react';
import type { Metadata } from 'next';
import '../index.css';

export const metadata: Metadata = {
  title: 'UNwant - Smart Laundry. Simplified.',
  description: 'IoT Pay-and-Use Washing Machines for PGs, Hostels & Co-living Spaces',
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className="bg-slate-50 text-slate-900 antialiased selection:bg-violet-600 selection:text-white" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
