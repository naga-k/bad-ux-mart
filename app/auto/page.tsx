'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export default function AutoPage() {
  const [isPurchasing, setIsPurchasing] = useState(false);
  const [message, setMessage] = useState('');

  const handlePurchase = () => {
    setIsPurchasing(true);
    setMessage('Initiating flying car transfer sequence...');
    setTimeout(() => {
      setIsPurchasing(false);
      setMessage('Congratulations! Your flying car will arrive in 2050.');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Link href="/" className="text-xl font-bold tracking-tight hover:text-blue-600">BadUX Mart</Link>
            <span className="text-gray-400">/</span>
            <h1 className="text-xl font-bold tracking-tight">Auto</h1>
          </div>
          <div className="text-sm text-gray-500">Future Mobility</div>
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          <div className="bg-blue-900 p-6 text-white">
            <div className="text-blue-200 text-xs uppercase tracking-wider font-semibold mb-1">New Arrival</div>
            <h2 className="text-2xl font-bold">Nimbus 2000 Flying Car</h2>
            <p className="text-blue-200 text-sm">Vertical Take-off & Landing</p>
          </div>

          <div className="p-6 space-y-6">
            <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
              <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">Price</span>
              <span className="text-2xl font-bold text-blue-600">$999,999.99</span>
            </div>

            {message && (
              <div className="p-4 bg-blue-50 text-blue-700 rounded-lg text-sm">
                {message}
              </div>
            )}

            <button
              onClick={handlePurchase}
              disabled={isPurchasing}
              className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transform transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isPurchasing ? 'Processing...' : 'Purchase Flying Car'}
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}