'use client';

import React from 'react';
import { MoreVertical, Eye } from 'lucide-react';

const orders = [
  {
    id: '#ORD-001',
    customer: 'John Doe',
    product: 'Wireless Headphones',
    amount: '$129.99',
    status: 'Delivered',
    date: 'Jan 10, 2025',
    statusColor: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
  },
  {
    id: '#ORD-002',
    customer: 'Jane Smith',
    product: 'USB-C Cable',
    amount: '$19.99',
    status: 'Processing',
    date: 'Jan 11, 2025',
    statusColor: 'bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400',
  },
  {
    id: '#ORD-003',
    customer: 'Michael Brown',
    product: 'Phone Case',
    amount: '$29.99',
    status: 'Shipped',
    date: 'Jan 11, 2025',
    statusColor: 'bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400',
  },
  {
    id: '#ORD-004',
    customer: 'Sarah Johnson',
    product: 'Screen Protector',
    amount: '$9.99',
    status: 'Delivered',
    date: 'Jan 12, 2025',
    statusColor: 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400',
  },
  {
    id: '#ORD-005',
    customer: 'Robert Wilson',
    product: 'Laptop Stand',
    amount: '$49.99',
    status: 'Pending',
    date: 'Jan 12, 2025',
    statusColor: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400',
  },
];

export default function RecentOrders() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white">
          Recent Orders
        </h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Date
              </th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition"
              >
                <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                  {order.id}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {order.customer}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {order.product}
                </td>
                <td className="px-6 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                  {order.amount}
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${order.statusColor}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600 dark:text-gray-400">
                  {order.date}
                </td>
                <td className="px-6 py-4 text-center">
                  <button className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 dark:hover:text-white transition">
                    <Eye size={16} />
                    <span className="text-xs">View</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Showing 5 of 128 orders
        </p>
        <a
          href="#"
          className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
        >
          View All Orders →
        </a>
      </div>
    </div>
  );
}
