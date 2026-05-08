'use client';

import { useEffect, useState } from 'react';

interface Assignment {
  _id: string;
  title: string;
  description: string;
  dueDate: string;
}

interface ClassAssignments {
  classId: string;
  className: string;
  subject: string;
  assignments: Assignment[];
}

export default function TeacherAssignmentsPage() {
  const [data, setData] = useState<ClassAssignments[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAssignments = async () => {
      try {
        const res = await fetch('/api/teacher/assignments');
        if (res.ok) {
          const json = await res.json();
          setData(json);
        }
      } catch (err) {
        console.error('Error fetching teacher assignments', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAssignments();
  }, []);

  const formatDueDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return { text: `${Math.abs(diffDays)} days overdue`, className: 'text-red-600 dark:text-red-400' };
    } else if (diffDays === 0) {
      return { text: 'Due today', className: 'text-orange-600 dark:text-orange-400' };
    } else if (diffDays === 1) {
      return { text: 'Due tomorrow', className: 'text-yellow-600 dark:text-yellow-400' };
    } else if (diffDays <= 7) {
      return { text: `Due in ${diffDays} days`, className: 'text-blue-600 dark:text-blue-400' };
    } else {
      return { text: date.toLocaleDateString(), className: 'text-gray-600 dark:text-gray-400' };
    }
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-sky-50 dark:bg-slate-900 p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            <span className="ml-3 text-lg text-emerald-700 dark:text-emerald-300">Loading assignments...</span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-sky-50 dark:bg-slate-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-emerald-700 dark:text-emerald-300 mb-2">
            📚 All Class Assignments
          </h1>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
            Manage and track assignments across all your classes
          </p>
        </div>

        {/* Empty State */}
        {data.length === 0 && (
          <div className="text-center py-12 sm:py-16">
            <div className="mx-auto max-w-md">
              <div className="text-6xl sm:text-7xl mb-4">📝</div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                No assignments found
              </h3>
              <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
                Your assignments will appear here once you create them
              </p>
            </div>
          </div>
        )}

        {/* Classes Grid */}
        <div className="space-y-6 sm:space-y-8">
          {data.map((cls) => (
            <div key={cls.classId} className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
              {/* Class Header */}
              <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 sm:px-6 py-4 sm:py-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h2 className="text-lg sm:text-xl font-semibold text-white mb-1">
                      {cls.className}
                    </h2>
                    <p className="text-sm sm:text-base text-emerald-100">
                      {cls.subject} • {cls.assignments.length} assignment{cls.assignments.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="mt-2 sm:mt-0">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                      {cls.assignments.length} total
                    </span>
                  </div>
                </div>
              </div>

              {/* Assignments Content */}
              <div className="p-4 sm:p-6">
                {cls.assignments.length === 0 ? (
                  <div className="text-center py-8 sm:py-12">
                    <div className="text-3xl sm:text-4xl mb-3">📋</div>
                    <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
                      No assignments yet for this class
                    </p>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {cls.assignments.map((assignment) => {
                      const dueDateInfo = formatDueDate(assignment.dueDate);
                      return (
                        <div
                          key={assignment._id}
                          className="bg-gray-50 dark:bg-slate-700 rounded-lg p-4 sm:p-5 border border-gray-200 dark:border-slate-600 hover:shadow-md transition-shadow duration-200"
                        >
                          <div className="flex items-start justify-between mb-3">
                            <h3 className="text-base sm:text-lg font-semibold text-emerald-700 dark:text-emerald-300 line-clamp-2">
                              {assignment.title}
                            </h3>
                          </div>
                          
                          <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 mb-4 line-clamp-3">
                            {assignment.description}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center text-xs sm:text-sm">
                              <span className="text-gray-500 dark:text-gray-400 mr-1">Due:</span>
                              <span className={`font-medium ${dueDateInfo.className}`}>
                                {dueDateInfo.text}
                              </span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <button className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-200 text-sm font-medium">
                                Edit
                              </button>
                              <button className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 text-sm font-medium">
                                Delete
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}