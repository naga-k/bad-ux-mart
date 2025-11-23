'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function BadUXMart() {
  const [email, setEmail] = useState('');
  const [coupon, setCoupon] = useState('');
  const [total, setTotal] = useState(99.99);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState('');
  const [systemMessage, setSystemMessage] = useState('');

  // Flaw #3: The Reset Trap
  // Automatically clears session every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setEmail('');
      setCoupon('');
      setSystemMessage('Refreshing session for security...');
      setTimeout(() => setSystemMessage(''), 3000);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Flaw #2: The Fake Loader
  // Forces a 3-second delay before any action
  const secureAction = (action: () => void, message: string = 'Verifying...') => {
    if (isLoading) return;
    setIsLoading(true);
    setLoadingMessage(message);

    setTimeout(() => {
      setIsLoading(false);
      setLoadingMessage('');
      action();
    }, 3000);
  };

  // Flaw #1: The Inflationary Coupon
  // "SAVE20" increases price by 20%
  const applyCoupon = () => {
    secureAction(() => {
      if (coupon === 'SAVE20') {
        setTotal(prev => prev * 1.2);
        setSystemMessage('Coupon applied successfully!');
      } else {
        setSystemMessage('Invalid coupon code.');
      }
      setTimeout(() => setSystemMessage(''), 3000);
    }, 'Validating Coupon...');
  };

  const handlePayment = () => {
    secureAction(() => {
      alert(`Payment of $${total.toFixed(2)} processed for ${email}`);
    }, 'Processing Secure Payment...');
  };

  // Flaw #4: The Shouting UI
  // Forces email to uppercase
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value.toUpperCase());
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-gray-900">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">B</div>
            <h1 className="text-xl font-bold tracking-tight">BadUX Mart</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/auto" className="text-sm text-blue-600 hover:underline">Auto</Link>
            <div className="text-sm text-gray-500">Secure Checkout</div>
          </div>
        </div>
      </header>

      <main className="flex-grow p-4 md:p-8">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">

          {/* Product Summary */}
          <div className="bg-gray-900 p-6 text-white">
            <div className="text-gray-400 text-xs uppercase tracking-wider font-semibold mb-1">Order Summary</div>
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-bold">Premium Air</h2>
                <p className="text-gray-400 text-sm">100% Organic, Gluten-free</p>
              </div>
              <div className="text-3xl font-bold">${total.toFixed(2)}</div>
            </div>
          </div>

          <div className="p-6 space-y-6 relative">

            {/* Loading Overlay */}
            {isLoading && (
              <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-blue-600">
                <svg className="animate-spin h-10 w-10 mb-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span className="font-semibold animate-pulse">{loadingMessage}</span>
              </div>
            )}

            {/* System Messages */}
            {systemMessage && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">{systemMessage}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Email Input */}
            <div className="space-y-2">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
              <div className="relative">
                <input
                  type="text"
                  id="email"
                  value={email}
                  onChange={handleEmailChange}
                  placeholder="YOU@EXAMPLE.COM"
                  className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
              <p className="text-xs text-gray-500">We'll send your receipt here.</p>
            </div>

            {/* Coupon Input */}
            <div className="space-y-2">
              <label htmlFor="coupon" className="block text-sm font-medium text-gray-700">Discount Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  id="coupon"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Try SAVE20"
                  className="block w-full px-3 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
                <button
                  onClick={applyCoupon}
                  disabled={isLoading}
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors disabled:opacity-50"
                >
                  Apply
                </button>
              </div>
            </div>

            {/* Payment Section */}
            <div className="pt-4 border-t border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-600">Total Due</span>
                <span className="text-2xl font-bold text-blue-600">${total.toFixed(2)}</span>
              </div>

              <button
                onClick={handlePayment}
                disabled={isLoading}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:bg-blue-700 transform transition hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-300 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                Pay Now
              </button>

              <div className="mt-4 flex justify-center items-center gap-2 text-gray-400 text-sm">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <span>256-bit SSL Encrypted</span>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-gray-500 text-sm">
        <p>&copy; 2025 BadUX Mart. All rights reserved.</p>
        <div className="mt-2 space-x-4">
          <a href="#" className="hover:text-gray-900 underline">Privacy Policy</a>
          <a href="#" className="hover:text-gray-900 underline">Terms of Service</a>
          {/* Flaw #5: The Mystery Link */}
          <a
            href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            className="hover:text-gray-900 underline"
          >
            Contact Support
          </a>
        </div>
      </footer>
    </div>
  );
}
