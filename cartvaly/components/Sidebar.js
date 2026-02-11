'use client';

import React, { useState } from 'react';
import {
  LayoutGrid,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  Settings,
  LogOut,
  ChevronRight,
  Plus,
  List,
} from 'lucide-react';
import Link from 'next/link';

const menuItems = [
  { icon: LayoutGrid, label: 'Dashboard', href: '/' },
  { icon: ShoppingCart, label: 'Orders', href: '/orders' },
  { 
    icon: Package, 
    label: 'Products', 
    href: '/products',
    submenu: [
      { icon: List, label: 'All Products', href: '/products' },
      { icon: Plus, label: 'Upload Product', href: '/products/upload' },
    ]
  },
  { icon: Users, label: 'Customers', href: '/customers' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
];

const bottomMenuItems = [
  { icon: Settings, label: 'Settings', href: '/settings' },
  { icon: LogOut, label: 'Logout', href: '/logout' },
];

export default function Sidebar({ open }) {
  const [expandedMenu, setExpandedMenu] = useState(null);

  return (
    <>
      {/* Sidebar */}
      <div
        className={`${
          open ? 'w-64' : 'w-20'
        } bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 flex flex-col transition-all duration-300 max-md:hidden md:flex`}
      >
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-linear-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <ShoppingCart size={20} className="text-white" />
            </div>
            {open && (
              <div>
                <h1 className="font-bold text-lg text-gray-900 dark:text-white">
                  CartValy
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Dashboard
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Main Menu */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {menuItems.map((item) => (
            <div key={item.href}>
              <button
                onClick={() => item.submenu && setExpandedMenu(expandedMenu === item.href ? null : item.href)}
                className="w-full flex items-center gap-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition group relative"
              >
                <item.icon size={20} className="shrink-0" />
                {open && (
                  <>
                    <span className="font-medium text-sm">{item.label}</span>
                    {item.submenu && (
                      <ChevronRight
                        size={16}
                        className={`ml-auto transition-transform ${
                          expandedMenu === item.href ? 'rotate-90' : ''
                        }`}
                      />
                    )}
                  </>
                )}
                {!open && (
                  <div className="absolute left-20 bg-gray-900 text-white px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap text-xs">
                    {item.label}
                  </div>
                )}
              </button>

              {/* Submenu */}
              {item.submenu && open && expandedMenu === item.href && (
                <div className="mt-2 space-y-1 ml-4 border-l border-gray-200 dark:border-gray-700">
                  {item.submenu.map((subitem) => (
                    <Link
                      key={subitem.href}
                      href={subitem.href}
                      className="flex items-center gap-3 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition text-sm"
                    >
                      <subitem.icon size={16} className="shrink-0" />
                      <span>{subitem.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Bottom Menu */}
        <div className="px-4 py-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
          {bottomMenuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-4 py-3 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition group relative"
            >
              <item.icon size={20} className="shrink-0" />
              {open && <span className="font-medium text-sm">{item.label}</span>}
              {!open && (
                <div className="absolute left-20 bg-gray-900 text-white px-3 py-1 rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap text-xs">
                  {item.label}
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
