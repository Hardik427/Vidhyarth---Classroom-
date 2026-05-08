'use client';
import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const shouldUseDark = stored === 'dark' || (!stored && prefersDark);

    document.documentElement.classList.toggle('dark', shouldUseDark);
    setDarkMode(shouldUseDark);
    setMounted(true);
  }, []);

const toggleTheme = () => {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
};


  if (!mounted) return null;

  return (
    <button
      onClick={toggleTheme}
      className="ml-4 p-2 rounded-full border border-emerald-500 dark:border-sky-300 bg-white dark:bg-slate-800 transition-colors"
    >
      {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-emerald-600" />}
    </button>
  );
}
