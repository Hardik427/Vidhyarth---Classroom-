'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Class {
  _id: string;
  name: string;
  subject: string;
  description?: string;
  teacherName: string;
}

export default function JoinClass() {
  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await fetch('/api/class/created');
        if (!res.ok) throw new Error('Failed to load classes');
        const data = await res.json();
        setClasses(data);
      } catch (err) {
        setError('Could not fetch available classes.');
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, []);

  const handleJoin = async (classId: string) => {
    try {
      const res = await fetch('/api/class/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ classId }),
      });

      if (res.ok) {
        setClasses((prev) => prev.filter((cls) => cls._id !== classId));
        alert('Class joined successfully!');
      } else {
        alert('Failed to join the class.');
      }
    } catch {
      alert('Something went wrong.');
    }
  };

  return (
    <section className="min-h-screen bg-emerald-50 dark:bg-slate-900 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center text-emerald-700 dark:text-emerald-400 mb-10">
          📚 Join New Class
        </h1>

        {loading ? (
          <p className="text-center text-gray-600 dark:text-gray-300">Loading classes...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : classes.length === 0 ? (
          <p className="text-center text-gray-600 dark:text-gray-400">No available classes to join.</p>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {classes.map((cls) => (
              <div
                key={cls._id}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-md hover:shadow-lg p-5 transition hover:scale-[1.02]"
              >
                <h3 className="text-xl font-semibold text-emerald-700 dark:text-emerald-200 mb-1">{cls.name}</h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-2">{cls.subject}</p>
                {cls.description && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 line-clamp-3">{cls.description}</p>
                )}
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">By {cls.teacherName}</p>
                <button
                  onClick={() => handleJoin(cls._id)}
                  className="btn bg-emerald-600 hover:bg-emerald-700 text-white text-sm px-4 py-2 rounded"
                >
                  Join Class
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
