'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const categories = [
    { name: 'Politics', href: '#politics' },
    { name: 'Sports', href: '#sports' },
    { name: 'Entertainment', href: '#entertainment' },
    { name: 'Technology', href: '#technology' },
    { name: 'Health', href: '#health' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-md border-b-4 border-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">NP</span>
            </div>
            <span className="hidden sm:inline font-bold text-xl text-secondary">NewsPortal</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            {categories.map((cat) => (
              <a
                key={cat.name}
                href={cat.href}
                className="text-gray-700 hover:text-primary font-medium transition-colors"
              >
                {cat.name}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-md text-gray-700 hover:bg-light"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {categories.map((cat) => (
              <a
                key={cat.name}
                href={cat.href}
                className="block px-3 py-2 rounded-md text-gray-700 hover:bg-light transition-colors"
              >
                {cat.name}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
