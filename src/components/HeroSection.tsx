'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
} as const;

export default function HeroSection() {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-sky-50 to-emerald-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-700/25 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] pointer-events-none"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-200/30 dark:bg-emerald-800/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-sky-200/30 dark:bg-sky-800/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="relative max-w-6xl mx-auto px-6 text-center"
      >
        {/* Badge */}
        <motion.div
          variants={fadeUp}
          className="inline-flex items-center px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-full mb-8"
        >
          <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
            🎓 Your Academic Success Partner
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-8 leading-tight tracking-tight"
        >
          Welcome to{' '}
          <span className="bg-gradient-to-r from-emerald-600 to-sky-600 dark:from-emerald-400 dark:to-sky-400 bg-clip-text text-transparent">
            Vidhyarth
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={fadeUp}
          className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light"
        >
          Your comprehensive academic companion for managing notes, tracking assignments, 
          and achieving excellence in your studies with intelligent organization.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          variants={fadeUp} 
          className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 max-w-md mx-auto"
        >
          <Link
            href="/register"
            className="group relative px-8 py-4 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-emerald-500/25 transform hover:-translate-y-1"
          >
            <span className="relative z-10">Start Your Journey</span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </Link>
          
          <Link
            href="/dashboard"
            className="group px-8 py-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:bg-white dark:hover:bg-slate-800 transform hover:-translate-y-1"
          >
            <span className="flex items-center gap-2">
              Explore Dashboard
              <svg className="w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </Link>
        </motion.div>

        {/* Stats or Features */}
        <motion.div
          variants={fadeUp}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          {[
            { icon: '📚', title: 'Smart Notes', desc: 'Organized learning' },
            { icon: '📋', title: 'Assignment Tracker', desc: 'Never miss deadlines' },
            { icon: '🎯', title: 'Goal Setting', desc: 'Track your progress' },
          ].map((feature, index) => (
            <div
              key={index}
              className="p-6 bg-white/60 dark:bg-slate-800/60 backdrop-blur-sm rounded-2xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg"
            >
              <div className="text-3xl mb-3">{feature.icon}</div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{feature.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{feature.desc}</p>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}