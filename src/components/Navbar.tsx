'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import ToggleMode from './ToggleMode';

const Navbar = () => {
  const { isLoggedIn, username, role, checkAuth } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/logout', { method: 'POST', credentials: 'include' });
    await checkAuth(); // Update context
    router.push('/');
  };

  return (
    <nav className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200/60 dark:border-slate-700/60 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link 
            href="/" 
            className="flex items-center space-x-2 text-2xl font-bold bg-gradient-to-r from-emerald-600 to-sky-600 dark:from-emerald-400 dark:to-sky-400 bg-clip-text text-transparent hover:from-emerald-700 hover:to-sky-700 transition-colors duration-300"
          >
            <span className="text-2xl">📚</span>
            <span>Vidhyarth</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            <Link 
              href="/" 
              className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
            >
              Home
            </Link>

            {isLoggedIn ? (
              <>
                <Link
                  href={role === 'teacher' ? '/teacher-dashboard' : '/dashboard'}
                  className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
                >
                  Dashboard
                </Link>

                <Link 
                  href="/notes" 
                  className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
                >
                  Notes
                </Link>
                <Link 
                  href="/assignments" 
                  className="px-4 py-2 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
                >
                  Assignments
                </Link>
              </>
            ) : (
              <>
                <button 
                  onClick={() => alert("Please login first")} 
                  className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 font-medium rounded-lg transition-all duration-200 cursor-not-allowed"
                >
                  Dashboard
                </button>
                <button 
                  onClick={() => alert("Please login first")} 
                  className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 font-medium rounded-lg transition-all duration-200 cursor-not-allowed"
                >
                  Notes
                </button>
                <button 
                  onClick={() => alert("Please login first")} 
                  className="px-4 py-2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 font-medium rounded-lg transition-all duration-200 cursor-not-allowed"
                >
                  Assignments
                </button>
              </>
            )}
          </div>

          {/* Auth & Toggle */}
          <div className="hidden md:flex items-center gap-3">
            {!isLoggedIn ? (
              <>
                <Link 
                  href="/login" 
                  className="px-5 py-2 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 font-medium transition-all duration-200 hover:border-emerald-400 dark:hover:border-emerald-400"
                >
                  Login
                </Link>
                <Link 
                  href="/register" 
                  className="px-5 py-2 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white rounded-lg font-medium transition-all duration-200 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-2 px-3 py-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">
                    Hi, <span className="text-emerald-700 dark:text-emerald-400">{username}</span>
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 text-red-600 dark:text-red-400 border border-red-300 dark:border-red-600 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 font-medium transition-all duration-200 hover:border-red-400 dark:hover:border-red-400"
                >
                  Logout
                </button>
              </>
            )}
            <div className="pl-2 border-l border-slate-200 dark:border-slate-700">
              <ToggleMode />
            </div>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <ToggleMode />
            <button
              className="p-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden mt-4 space-y-1 pb-4 border-t border-slate-200 dark:border-slate-700 pt-4">
            <Link 
              href="/" 
              className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
            >
              🏠 Home
            </Link>

            {isLoggedIn ? (
              <>
                <Link 
                 href={role === 'teacher' ? '/teacher-dashboard' : '/dashboard'}
                  className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
                >
                  📊 Dashboard
                </Link>
                <Link 
                  href="/notes" 
                  className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
                >
                  📝 Notes
                </Link>
                <Link 
                  href="/assignments" 
                  className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
                >
                  📋 Assignments
                </Link>
              </>
            ) : (
              <>
                <button 
                  onClick={() => alert("Please login first")} 
                  className="block w-full text-left px-4 py-3 text-slate-500 dark:text-slate-400 font-medium rounded-lg transition-all duration-200 cursor-not-allowed"
                >
                  📊 Dashboard
                </button>
                <button 
                  onClick={() => alert("Please login first")} 
                  className="block w-full text-left px-4 py-3 text-slate-500 dark:text-slate-400 font-medium rounded-lg transition-all duration-200 cursor-not-allowed"
                >
                  📝 Notes
                </button>
                <button 
                  onClick={() => alert("Please login first")} 
                  className="block w-full text-left px-4 py-3 text-slate-500 dark:text-slate-400 font-medium rounded-lg transition-all duration-200 cursor-not-allowed"
                >
                  📋 Assignments
                </button>
              </>
            )}

            <div className="border-t border-slate-200 dark:border-slate-700 pt-4 mt-4">
              {!isLoggedIn ? (
                <div className="space-y-2">
                  <Link 
                    href="/login" 
                    className="block px-4 py-3 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-medium rounded-lg transition-all duration-200"
                  >
                    🔐 Login
                  </Link>
                  <Link 
                    href="/register" 
                    className="block px-4 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-medium rounded-lg transition-all duration-200 text-center"
                  >
                    ✨ Register
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 px-4 py-3 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg border border-emerald-200 dark:border-emerald-800">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-slate-700 dark:text-slate-300 font-medium">
                      Hi, <span className="text-emerald-700 dark:text-emerald-400">{username}</span>
                    </span>
                  </div>
                  <button 
                    onClick={handleLogout} 
                    className="block w-full px-4 py-3 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 font-medium rounded-lg transition-all duration-200 text-center border border-red-300 dark:border-red-600"
                  >
                    🚪 Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;