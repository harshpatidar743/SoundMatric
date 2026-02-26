'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsLoggedIn(!!token);
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setIsLoggedIn(false);
    router.push('/login');
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
<span className="text-2xl font-bold text-primary-600">SoundMetric</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/buds" className="text-gray-700 hover:text-primary-600 font-medium">
              Earbuds
            </Link>
            <Link href="/speakers" className="text-gray-700 hover:text-primary-600 font-medium">
              Speakers
            </Link>
<Link href="/neckbands" className="text-gray-700 hover:text-primary-600 font-medium">
              Neckbands
            </Link>
            <Link href="/earphones" className="text-gray-700 hover:text-primary-600 font-medium">
              Earphones
            </Link>
            <Link href="/compare" className="text-gray-700 hover:text-primary-600 font-medium">
              Compare
            </Link>
            <Link href="/search" className="text-gray-700 hover:text-primary-600 font-medium">
              Search
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link href="/admin" className="text-gray-700 hover:text-primary-600 font-medium">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-primary-600 font-medium hover:text-primary-700"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 py-4 space-y-3">
            <Link href="/buds" className="block text-gray-700 hover:text-primary-600 font-medium">
              Earbuds
            </Link>
            <Link href="/speakers" className="block text-gray-700 hover:text-primary-600 font-medium">
              Speakers
            </Link>
<Link href="/neckbands" className="block text-gray-700 hover:text-primary-600 font-medium">
              Neckbands
            </Link>
            <Link href="/earphones" className="block text-gray-700 hover:text-primary-600 font-medium">
              Earphones
            </Link>
            <Link href="/compare" className="block text-gray-700 hover:text-primary-600 font-medium">
              Compare
            </Link>
            <Link href="/search" className="block text-gray-700 hover:text-primary-600 font-medium">
              Search
            </Link>
            <hr className="my-2" />
            {isLoggedIn ? (
              <>
                <Link href="/admin" className="block text-gray-700 hover:text-primary-600 font-medium">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="space-y-2">
                <Link
                  href="/login"
                  className="block w-full px-4 py-2 text-center text-primary-600 font-medium border border-primary-600 rounded-lg"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  className="block w-full px-4 py-2 text-center bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
