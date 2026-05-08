// components/WhyVidhyarthSection.tsx
'use client';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { ThumbsUp, CheckCircle, Smile } from 'lucide-react';

const testimonials = [
  {
    icon: <ThumbsUp className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />,
    title: 'User-Friendly',
    desc: 'Designed for simplicity, Vidhyarth is intuitive and easy to navigate.',
    stat: '4.9/5',
    statLabel: 'User Rating',
  },
  {
    icon: <CheckCircle className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />,
    title: 'Trusted by Students',
    desc: 'Hundreds of students rely on Vidhyarth to stay on top of their academics.',
    stat: '5000+',
    statLabel: 'Active Users',
  },
  {
    icon: <Smile className="text-emerald-600 dark:text-emerald-400 w-8 h-8" />,
    title: 'Boost Productivity',
    desc: 'Helps reduce stress and improve study efficiency.',
    stat: '85%',
    statLabel: 'Better Grades',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function WhyVidhyarthSection() {
  return (
    <section className="relative bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-100 dark:bg-grid-slate-800/25 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] opacity-30"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-emerald-200/20 dark:bg-emerald-800/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-sky-200/20 dark:bg-sky-800/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-full mb-6">
            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
              💚 Student Success Stories
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Why Students Love{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-sky-600 dark:from-emerald-400 dark:to-sky-400 bg-clip-text text-transparent">
              Vidhyarth
            </span>
          </h2>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Join thousands of students who have transformed their academic journey with Vidhyarth's powerful features and intuitive design.
          </p>
        </motion.div>

        {/* Testimonial Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid md:grid-cols-3 gap-8"
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ 
                y: -12, 
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group relative"
            >
              <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Icon Container */}
                <div className="mb-6">
                  <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    {t.icon}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4 mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">
                    {t.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                    {t.desc}
                  </p>
                </div>

                {/* Statistics */}
                <div className="border-t border-slate-200/50 dark:border-slate-700/50 pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                        {t.stat}
                      </div>
                      <div className="text-sm text-slate-500 dark:text-slate-400">
                        {t.statLabel}
                      </div>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                      <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-sky-100 dark:from-emerald-900/20 dark:to-sky-900/20 rounded-full -translate-y-16 translate-x-16 opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-emerald-500/10 to-sky-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <div className="inline-flex items-center space-x-2 px-6 py-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
            <div className="flex -space-x-2">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-8 h-8 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 border-2 border-white dark:border-slate-800 flex items-center justify-center text-white text-sm font-bold"
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <span className="text-slate-700 dark:text-slate-300 font-medium">
              Join 5,000+ happy students
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}