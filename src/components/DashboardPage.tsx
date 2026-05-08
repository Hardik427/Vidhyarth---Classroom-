'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaBook, FaTasks } from 'react-icons/fa';
import { motion } from 'framer-motion';

interface Class {
  _id: string;
  name: string;
  subject: string;
}

interface Assignment {
  _id: string;
  title: string;
  dueDate: string;
  className: string;
}

export default function Dashboard() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [assignments, setAssignments] = useState<Assignment[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const resClasses = await fetch('/api/student/classes');
        const resAssignments = await fetch('/api/student/assignments');
        if (resClasses.ok) setClasses(await resClasses.json());
        if (resAssignments.ok) setAssignments(await resAssignments.json());
      } catch (err) {
        console.error('Fetch error:', err);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="min-h-screen bg-emerald-50 dark:bg-slate-900 py-10 px-4 font-sans">
      <div className="max-w-7xl mx-auto space-y-14">
        <motion.h1
          className="text-4xl sm:text-5xl font-bold text-center text-emerald-700 dark:text-emerald-400"
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        >
          Welcome to Your Dashboard
        </motion.h1>

        {/* Enrolled Classes */}
        <motion.section
          className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <FaBook /> Your Classes
            </h2>
            <Link href="/classes">
              <button className="btn text-sm px-4 py-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 rounded-lg transition dark:text-white">Join New Class</button>
            </Link>
          </div>

          {classes.length ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {classes.map((cls) => (
                <div
                  key={cls._id}
                  className="bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-xl transition-transform hover:scale-[1.02] border border-emerald-100 dark:border-slate-700 min-h-[220px] flex flex-col justify-between item-center"
                >
                  <div className="bg-emerald-100 dark:bg-emerald-900 px-5 py-4">
                    <h3 className="text-xl font-semibold text-emerald-800 dark:text-emerald-200 truncate">{cls.name}</h3>
                    <span className="text-sm text-emerald-700 dark:text-emerald-300 bg-emerald-200 dark:bg-emerald-800 mt-1 inline-block px-3 py-0.5 rounded-full">
                      {cls.subject}
                    </span>
                  </div>
                  <div className="px-5 py-4">
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                      Explore class materials and stay up to date with {cls.subject}.
                    </p>
                    <Link href={`/class/${cls._id}`}>
                      <button className="btn text-sm px-4 py-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white dark:bg-emerald-500 dark:hover:bg-emerald-400 rounded-lg transition ">
                        Open Class
                      </button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-sm">You're not enrolled in any classes.</p>
          )}

        </motion.section>

        {/* Upcoming Assignments */}
        <motion.section
          className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-md"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
              <FaTasks /> Upcoming Assignments
            </h2>
            <Link href="/assignments">
              <button className="btn px-4 py-1 text-sm dark:text-white">View All</button>
            </Link>
          </div>

          {assignments.length ? (
            <ul className="grid gap-4">
              {assignments.map((a) => (
                <li key={a._id} className="bg-sky-50 dark:bg-slate-700 p-4 rounded-xl border border-emerald-200 dark:border-slate-600 shadow hover:shadow-md transition">
                  <h4 className="font-semibold text-emerald-800 dark:text-emerald-200 text-base">{a.title}</h4>
                  <p className="text-xs text-gray-700 dark:text-gray-300 mt-1">
                    Due: {new Date(a.dueDate).toLocaleDateString()} | Class: {a.className}
                  </p>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-600 dark:text-gray-400 text-sm">No upcoming assignments.</p>
          )}
        </motion.section>

        {/* Quick Access Section */}
        <motion.section
          className="bg-gradient-to-br from-sky-50 to-emerald-100 dark:from-slate-800 dark:to-slate-900 p-8 rounded-2xl shadow-md"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        >
          <h2 className="text-2xl font-bold text-center text-emerald-800 dark:text-emerald-300 mb-6">Quick Access</h2>
          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <Link href="/resources">
              <div className="p-5 bg-white dark:bg-slate-800 rounded-xl shadow hover:shadow-xl hover:scale-[1.02] transition text-center">
                <h3 className="font-semibold text-emerald-700 dark:text-emerald-200 mb-1">📚 Explore Resources</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Notes, PDFs, guides from teachers and peers.</p>
              </div>
            </Link>
            <Link href="/assignments">
              <div className="p-5 bg-white dark:bg-slate-800 rounded-xl shadow hover:shadow-xl hover:scale-[1.02] transition text-center">
                <h3 className="font-semibold text-emerald-700 dark:text-emerald-200 mb-1">📝 View Assignments</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">Track your assignments and due dates.</p>
              </div>
            </Link>
          </div>
        </motion.section>
      </div>
    </section>
  );
}
