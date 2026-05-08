'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, MapPin, Phone, Github, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-white to-emerald-50 dark:from-slate-950 dark:to-slate-900 border-t border-emerald-200 dark:border-slate-700 py-7">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* About */}
        <div>
          <h4 className="text-xl font-semibold text-emerald-700 dark:text-emerald-300 mb-4 tracking-wide">
            About <span className="text-emerald-600 dark:text-emerald-400">Vidhyarth</span>
          </h4>
          <p className="text-[15px] text-emerald-600 dark:text-emerald-400 leading-relaxed italic">
            Vidhyarth is your smart companion in academics — enabling easy class enrollments, assignment submissions, and insightful progress tracking.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-emerald-700 dark:text-emerald-300 mb-4 tracking-wide">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { label: 'Home', href: '/' },
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Assignments', href: '/assignments' },
              { label: 'Notes', href: '/notes' },
            ].map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-emerald-600 dark:text-emerald-400 hover:underline tracking-wide transition duration-150"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xl font-semibold text-emerald-700 dark:text-emerald-300 mb-4 tracking-wide">Get in Touch</h4>
          <ul className="space-y-2 text-[15px] text-emerald-600 dark:text-emerald-400">
            <li className="flex items-center gap-2"><Mail size={18} /> support@vidhyarth.com</li>
            <li className="flex items-center gap-2"><Phone size={18} /> +91 98765 43210</li>
            <li className="flex items-center gap-2"><MapPin size={18} /> New Delhi, India</li>
          </ul>

          {/* Social icons */}
          <div className="flex gap-4 mt-4">
            {[Github, Linkedin, Twitter].map((Icon, i) => (
              <a key={i} href="#" className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-white transition-transform duration-200 hover:scale-110">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-emerald-100 dark:border-slate-700 py-4 text-center text-sm text-emerald-600 dark:text-emerald-400 tracking-wide">
        © {new Date().getFullYear()} <span className="font-medium">Vidhyarth</span>. Empowering students & teachers.
      </div>
    </footer>
  );
};

export default Footer;
