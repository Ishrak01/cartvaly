'use client';

import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';

const products = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    price: '$129.99',
    originalPrice: '$199.99',
    rating: 4.8,
    reviews: 324,
    image: '🎧',
    badge: 'Sale',
    badgeColor: 'bg-red-500',
  },
  {
    id: 2,
    name: 'Ultra-Fast USB-C Cable',
    price: '$19.99',
    originalPrice: '$39.99',
    rating: 4.6,
    reviews: 156,
    image: '🔌',
    badge: 'Hot',
    badgeColor: 'bg-orange-500',
  },
  {
    id: 3,
    name: 'Sleek Phone Case Pro',
    price: '$34.99',
    originalPrice: '$49.99',
    rating: 4.7,
    reviews: 298,
    image: '📱',
    badge: 'New',
    badgeColor: 'bg-green-500',
  },
  {
    id: 4,
    name: 'Smart Watch Ultra',
    price: '$249.99',
    originalPrice: '$349.99',
    rating: 4.9,
    reviews: 512,
    image: '⌚',
    badge: 'Best',
    badgeColor: 'bg-purple-500',
  },
  {
    id: 5,
    name: 'Crystal Clear Screen Protector',
    price: '$9.99',
    originalPrice: '$14.99',
    rating: 4.5,
    reviews: 189,
    image: '📺',
    badge: null,
    badgeColor: '',
  },
  {
    id: 6,
    name: 'Portable Power Bank 30K',
    price: '$39.99',
    originalPrice: '$59.99',
    rating: 4.7,
    reviews: 421,
    image: '🔋',
    badge: 'Sale',
    badgeColor: 'bg-red-500',
  },
  {
    id: 7,
    name: 'LED Desk Lamp Pro',
    price: '$44.99',
    originalPrice: '$69.99',
    rating: 4.6,
    reviews: 267,
    image: '💡',
    badge: 'Hot',
    badgeColor: 'bg-orange-500',
  },
  {
    id: 8,
    name: 'Premium Laptop Stand',
    price: '$59.99',
    originalPrice: '$89.99',
    rating: 4.8,
    reviews: 334,
    image: '💻',
    badge: 'New',
    badgeColor: 'bg-green-500',
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-16 md:py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
              Featured Products
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Handpicked items just for you
            </p>
          </div>
          <a
            href="#"
            className="text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition"
          >
            View All →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-lg hover:shadow-gray-300 dark:hover:shadow-black transition-all duration-300 group"
            >
              {/* Image Section */}
              <div className="relative h-48 bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                <span className="text-6xl">{product.image}</span>

                {product.badge && (
                  <div className={`absolute top-3 right-3 ${product.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold`}>
                    {product.badge}
                  </div>
                )}

                <button className="absolute top-3 left-3 p-2 bg-white dark:bg-gray-700 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition opacity-0 group-hover:opacity-100">
                  <Heart size={18} className="text-gray-600 dark:text-gray-300" />
                </button>
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition">
                  {product.name}
                </h3>

                {/* Rating */}
                <div className="flex items-center gap-1 mb-3">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        size={14}
                        className={i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                    ({product.reviews})
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg font-bold text-gray-900 dark:text-white">
                    {product.price}
                  </span>
                  <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                    {product.originalPrice}
                  </span>
                </div>

                {/* Add to Cart */}
                <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition flex items-center justify-center gap-2 group/btn">
                  <ShoppingCart size={18} />
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
