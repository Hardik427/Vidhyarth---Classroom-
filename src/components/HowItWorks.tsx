'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '1',
    title: 'Sign Up',
    description: 'Create your free account in seconds and get started instantly.',
  },
  {
    number: '2',
    title: 'Explore Resources',
    description: 'Browse notes, assignments, and smart learning tools tailored for students.',
  },
  {
    number: '3',
    title: 'Track Progress',
    description: 'Monitor your learning journey and stay ahead with our intuitive dashboard.',
  },
];

const HowItWorks = () => {
  return (
    <section className="bg-emerald-50 dark:bg-slate-900 py-20 px-4 text-center">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl sm:text-4xl font-bold text-emerald-900 dark:text-emerald-300 mb-12"
      >
        How It Works
      </motion.h2>
      <div className="max-w-5xl mx-auto grid gap-12 sm:grid-cols-3">
        {steps.map((step, idx) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div className="w-14 h-14 rounded-full bg-emerald-600 text-white dark:text-slate-900 flex items-center justify-center text-xl font-bold mb-4">
              {step.number}
            </div>
            <h3 className="text-xl font-semibold text-emerald-600 dark:text-emerald-400 mb-2">{step.title}</h3>
            <p className="text-gray-600 dark:text-gray-300">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;
