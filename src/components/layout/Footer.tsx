import React from 'react';
import Link from 'next/link';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold text-primary-500 mb-4">SoundMetric</h3>
            <p className="text-gray-400">
              Your ultimate destination for comparing audio products. Find the best earbuds, speakers, and neckbands.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/buds" className="text-gray-400 hover:text-primary-500 transition">
                  Earbuds
                </Link>
              </li>
              <li>
                <Link href="/speakers" className="text-gray-400 hover:text-primary-500 transition">
                  Speakers
                </Link>
              </li>
              <li>
                <Link href="/neckbands" className="text-gray-400 hover:text-primary-500 transition">
                  Neckbands
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/compare" className="text-gray-400 hover:text-primary-500 transition">
                  Compare Products
                </Link>
              </li>
              <li>
                <Link href="/search" className="text-gray-400 hover:text-primary-500 transition">
                  Search
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-gray-400 hover:text-primary-500 transition">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: support@soundmetric.com</li>
              <li>Phone: +91 9876543210</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} SoundMetric. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
