'use client';

import React from 'react';
import { ChevronRight, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 dark:from-blue-900 dark:via-purple-900 dark:to-pink-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-24 md:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-white z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              Discover Your Next
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-white">
                Favorite Product
              </span>
            </h1>
            <p className="text-lg md:text-xl text-gray-100 mb-8 leading-relaxed">
              Shop from thousands of premium products with exclusive deals, fast shipping, and guaranteed quality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button className="bg-white text-purple-600 font-semibold px-8 py-3 rounded-lg hover:bg-gray-100 transition flex items-center justify-center gap-2">
                Shop Now
                <ChevronRight size={20} />
              </button>
              <button className="border-2 border-white text-white font-semibold px-8 py-3 rounded-lg hover:bg-white hover:text-purple-600 transition">
                View Deals
              </button>
            </div>

            {/* Stats */}
            <div className="flex flex-col sm:flex-row gap-8">
              <div>
                <p className="text-3xl font-bold">50K+</p>
                <p className="text-gray-100">Happy Customers</p>
              </div>
              <div>
                <p className="text-3xl font-bold">10K+</p>
                <p className="text-gray-100">Premium Products</p>
              </div>
              <div>
                <p className="text-3xl font-bold">4.8★</p>
                <p className="text-gray-100">Average Rating</p>
              </div>
            </div>
          </div>

          {/* Right Side - Hero Image Placeholder */}
          <div className="relative h-96 md:h-full hidden md:block">
            <div className="absolute inset-0 bg-white/10 rounded-3xl flex items-center justify-center backdrop-blur-sm">
              <div className="text-center">
                <div className="w-48 h-48 bg-white/20 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <span className="text-6xl">🛍️</span>
                </div>
                <p className="text-white text-lg font-semibold">Premium Products Await</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full -ml-36 -mb-36"></div>
    </section>
  );
}
