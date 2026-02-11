'use client';

import React from 'react';
import { TrendingUp } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    sales: 342,
    revenue: '$4,404',
    growth: 12.5,
    image: 'bg-blue-500',
  },
  {
    id: 2,
    name: 'USB-C Cable',
    sales: 281,
    revenue: '$5,629',
    growth: 8.2,
    image: 'bg-green-500',
  },
  {
    id: 3,
    name: 'Phone Case',
    sales: 221,
    revenue: '$6,629',
    growth: 15.3,
    image: 'bg-purple-500',
  },
  {
    id: 4,
    name: 'Screen Protector',
    sales: 189,
    revenue: '$1,891',
    growth: 5.1,
    image: 'bg-orange-500',
  },
];

export default function TopProducts() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Top Products
        </h2>
      </div>

      <div className="divide-y divide-gray-200 dark:divide-gray-700">
        {products.map((product) => (
          <div
            key={product.id}
            className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition cursor-pointer"
          >
            <div className="flex items-start gap-4 mb-3">
              <div className={`w-12 h-12 ${product.image} rounded-lg flex-shrink-0`}></div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 dark:text-white truncate">
                  {product.name}
                </h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {product.sales} sales
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-gray-900 dark:text-white">
                  {product.revenue}
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-green-600 dark:text-green-400">
                <TrendingUp size={14} />
                {product.growth}%
              </div>
            </div>

            <div className="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                style={{ width: `${(product.sales / 342) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700">
        <a
          href="#"
          className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
        >
          View All Products →
        </a>
      </div>
    </div>
  );
}
