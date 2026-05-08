'use client';

import { motion } from "framer-motion";

const features = [
  {
    title: "Smart Notes",
    desc: "Organize, categorize, and access your class notes anytime. Filter by subject or topic and never lose track again.",
    icon: "📝",
    color: "emerald",
  },
  {
    title: "Assignment Tracker",
    desc: "Track all your homework and projects. Set due dates, receive reminders, and manage submissions in one place.",
    icon: "📋",
    color: "blue",
  },
  {
    title: "Personal Dashboard",
    desc: "View your academic progress, upcoming deadlines, and performance metrics personalized just for you.",
    icon: "📊",
    color: "purple",
  },
  {
    title: "Study Planner",
    desc: "Plan your weekly study goals, create routines, and stay on top of your preparation for exams.",
    icon: "📅",
    color: "orange",
  },
  {
    title: "Resource Library",
    desc: "Access curated notes, PDFs, tutorials, and guides shared by peers and educators.",
    icon: "📚",
    color: "cyan",
  },
  {
    title: "Collaboration Tools",
    desc: "Form study groups, chat, and collaborate on group assignments within the platform.",
    icon: "👥",
    color: "pink",
  },
];

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2 },
  }),
};

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: "easeInOut",
    },
  },
};

const FeaturesSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-slate-50 via-white to-emerald-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 py-24 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-slate-100 dark:bg-grid-slate-800/25 [mask-image:radial-gradient(ellipse_at_center,white,transparent)] opacity-50"></div>
      
      {/* Floating Elements */}
      <div className="absolute top-20 -left-20 w-80 h-80 bg-emerald-200/20 dark:bg-emerald-800/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-sky-200/20 dark:bg-sky-800/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center px-4 py-2 bg-emerald-100 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-800 rounded-full mb-6">
            <span className="text-sm font-medium text-emerald-700 dark:text-emerald-300">
              ✨ Everything You Need
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Powerful Tools for{' '}
            <span className="bg-gradient-to-r from-emerald-600 to-sky-600 dark:from-emerald-400 dark:to-sky-400 bg-clip-text text-transparent">
              Smart Learning
            </span>
          </h2>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Transform your academic journey with our comprehensive suite of tools designed to help you succeed in every aspect of your studies.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map((feature, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ 
                y: -8, 
                transition: { duration: 0.3, ease: "easeOut" }
              }}
              className="group relative"
            >
              <div className="relative bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm p-8 rounded-3xl border border-slate-200/50 dark:border-slate-700/50 shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Icon Container */}
                <div className="mb-6">
                  <div className="relative inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-sky-500 text-white text-2xl shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-110">
                    {feature.icon}
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-400 to-sky-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">
                    {feature.title}
                  </h3>
                  
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-lg">
                    {feature.desc}
                  </p>
                </div>

                {/* Hover Effect Arrow */}
                <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <svg className="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-100 to-sky-100 dark:from-emerald-900/20 dark:to-sky-900/20 rounded-full -translate-y-16 translate-x-16 opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16"
        >
          <p className="text-slate-600 dark:text-slate-300 text-lg mb-6">
            Ready to transform your learning experience?
          </p>
          <button className="group relative px-8 py-4 bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-700 hover:to-sky-700 text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            <span className="relative z-10">Get Started Today</span>
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-sky-500 rounded-2xl blur opacity-0 group-hover:opacity-30 transition-opacity duration-300"></div>
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;