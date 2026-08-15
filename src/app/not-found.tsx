import React from 'react';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <h2 className="text-3xl font-extrabold text-slate-900 mb-2">404 - Page Not Found</h2>
      <p className="text-slate-600 mb-6 font-medium">Could not find the requested page.</p>
      <a
        href="/"
        className="px-6 py-2.5 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-700 transition-colors shadow-md"
      >
        Return Home
      </a>
    </div>
  );
}
