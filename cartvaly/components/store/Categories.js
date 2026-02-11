'use client';

import React from 'react';
import { Smartphone, Headphones, Watch, Zap } from 'lucide-react';

const categories = [
  {
    id: 1,
    name: 'Electronics',
    icon: Smartphone,
    color: 'from-blue-500 to-cyan-500',
    count: '2,450 products',
  },
  {
    id: 2,
    name: 'Headphones',
    icon: Headphones,
    color: 'from-purple-500 to-pink-500',
    count: '890 products',
  },
  {
    id: 3,
    name: 'Smartwatches',
    icon: Watch,
    color: 'from-orange-500 to-red-500',
    count: '340 products',
  },
  {
    id: 4,
    name: 'Trending Now',
    icon: Zap,
    color: 'from-green-500 to-teal-500',
    count: '1,200 products',
  },
];

export default function Categories() {
  return (
    <section className="py-16 md:py-24 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Browse our most popular product categories
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <div
              key={category.id}
              className="group cursor-pointer"
            >
              <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 h-48 flex flex-col items-center justify-center text-white mb-4 hover:shadow-lg hover:shadow-current transition-all duration-300 transform group-hover:scale-105`}>
                <category.icon size={48} className="mb-4" />
                <h3 className="text-xl font-bold text-center">{category.name}</h3>
              </div>
              <p className="text-center text-gray-600 dark:text-gray-400 font-medium mb-2">
                {category.name}
              </p>
              <p className="text-center text-sm text-gray-500 dark:text-gray-500">
                {category.count}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
