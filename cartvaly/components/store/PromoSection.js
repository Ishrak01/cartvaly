'use client';

import React from 'react';
import { Truck, Shield, Zap, RotateCcw } from 'lucide-react';

export default function PromoSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-purple-600 to-blue-600 dark:from-purple-900 dark:to-blue-900">
      <div className="max-w-7xl mx-auto px-4">
        {/* Main Promo */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-16 mb-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <span className="text-sm font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">
                Limited Time Offer
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white my-4">
                Get 40% Off
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                on all electronics this week only. Use code: <span className="font-bold text-gray-900 dark:text-white">CARTVALY40</span>
              </p>
              <button className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 rounded-lg transition">
                Shop Now
              </button>
            </div>
            <div className="text-center">
              <div className="text-8xl mb-4">⏰</div>
              <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">Offer ends in</p>
              <div className="flex justify-center gap-4 text-center">
                <div>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">02</p>
                  <p className="text-sm text-gray-500">Days</p>
                </div>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">:</p>
                <div>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">14</p>
                  <p className="text-sm text-gray-500">Hours</p>
                </div>
                <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">:</p>
                <div>
                  <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">32</p>
                  <p className="text-sm text-gray-500">Mins</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Truck, title: 'Free Shipping', desc: 'On orders over $100' },
            { icon: Shield, title: 'Secure Payment', desc: '100% safe transactions' },
            { icon: Zap, title: 'Fast Delivery', desc: '2-3 days delivery' },
            { icon: RotateCcw, title: 'Easy Returns', desc: '30-day return policy' },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center hover:shadow-lg transition"
            >
              <feature.icon size={32} className="text-purple-600 dark:text-purple-400 mx-auto mb-3" />
              <h3 className="font-bold text-gray-900 dark:text-white mb-1">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
