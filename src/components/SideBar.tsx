'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Menu, 
  X, 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  Users, 
  GraduationCap,
  ChevronRight,
  LogOut
} from 'lucide-react';

const links = [
  { label: 'Dashboard', href: '/teacher-dashboard', icon: LayoutDashboard },
  { label: 'My Classes', href: '/teacher-classes', icon: BookOpen },
  { label: 'Assignments', href: '/teacher-assignments', icon: FileText },
  { label: 'Students', href: '/students', icon: Users },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const linkCls = (active: boolean) =>
    `group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 relative ${
      active
        ? 'bg-white/10 text-white shadow-lg backdrop-blur-sm border border-white/20'
        : 'text-emerald-100 hover:bg-white/5 hover:text-white hover:translate-x-1'
    }`;

  const handleLogout = async () => {
    try {
      await fetch('/api/logout', { method: 'POST' });
      router.push('/login');
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {open && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-20 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Hamburger (mobile) */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden fixed top-4 left-4 z-40 p-2 bg-white/90 backdrop-blur-sm rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-300 hover:bg-white transition-all duration-200"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-gradient-to-b from-emerald-600 via-emerald-700 to-emerald-800 transition-transform duration-300 z-30 shadow-2xl border-r border-emerald-500/20
        ${open ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        {/* Header */}
        <div className="px-6 py-8 border-b border-white/10">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Vidhyarth</h2>
              <p className="text-sm text-emerald-100">Teacher Dashboard</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col h-full">
          <nav className="flex-1 px-6 pt-6">
            <div className="mb-2">
              <p className="text-xs font-semibold text-emerald-200 uppercase tracking-wider mb-3">
                Main Menu
              </p>
              <div className="space-y-1">
                {links.map(({ label, href, icon: Icon }) => (
                  <Link 
                    key={href} 
                    href={href} 
                    className={linkCls(pathname === href)}
                    onClick={() => setOpen(false)}
                  >
                    <Icon size={20} className="flex-shrink-0" />
                    <span className="font-medium">{label}</span>
                    {pathname === href && (
                      <>
                        <ChevronRight size={16} className="ml-auto opacity-60" />
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-white rounded-r-full" />
                      </>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Logout Button */}
          <div className="px-6 pt-4 pb-8 border-t border-white/10 bg-black/20">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-all"
            >
              <LogOut size={18} className="flex-shrink-0" />
              <span className="text-sm font-medium">Logout</span>
            </button>
          </div>

          {/* User Profile Section */}
          <div className="px-6 py-4 bg-black/20 border-t border-white/10">
            <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl backdrop-blur-sm">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">T</span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">Teacher</p>
                <p className="text-xs text-emerald-200 truncate">Online</p>
              </div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
