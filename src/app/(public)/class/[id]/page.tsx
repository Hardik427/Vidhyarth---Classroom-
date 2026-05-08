'use client';

import { JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal, useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

interface ClassDetail {
  _id: string;
  name: string;
  subject: string;
  description: string;
  teacherName: string;
  createdAt: string;
}

interface Assignment {
  _id: string;
  title: string;
  dueDate: string;
  description?: string;
}

interface AssignmentData {
  submitted: Assignment[];
  notSubmitted: Assignment[];
}

interface Resource {
  _id: string;
  title: string;
  link: string;
}

export default function ClassPage() {
  const { id } = useParams();
  const router = useRouter();
  const [classData, setClassData] = useState<ClassDetail | null>(null);
  const [assignmentData, setAssignmentData] = useState<AssignmentData>({ submitted: [], notSubmitted: [] });
  const [resources, setResources] = useState<Resource[]>([]);
  const [tab, setTab] = useState<'overview' | 'assignments' | 'resources'>('overview');
  const [loading, setLoading] = useState(true);

  // Calculate total assignments
  const totalAssignments = assignmentData.submitted.length + assignmentData.notSubmitted.length;

  useEffect(() => {
    const fetchClass = async () => {
      try {
        const res = await fetch(`/api/class/${id}`);
        if (res.ok) {
          const data = await res.json();
          setClassData({
            _id: data._id,
            name: data.name,
            subject: data.subject,
            description: data.description || 'No description available.',
            teacherName: data.teacher.name,
            createdAt: data.createdAt,
          });
        }
      } catch (error) {
        console.error('Error fetching class details:', error);
      }
    };

    const fetchAssignments = async () => {
      const res = await fetch(`/api/class/${id}/assignments/submission-status`);
      if (res.ok) {
        const data = await res.json();
        setAssignmentData(data);
      }
    };

    const fetchResources = async () => {
      const res = await fetch(`/api/class/${id}/resources`);
      if (res.ok) setResources(await res.json());
    };

    const fetchData = async () => {
      if (id) {
        await Promise.all([fetchClass(), fetchAssignments(), fetchResources()]);
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const formatDueDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = date.getTime() - now.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { text: `${Math.abs(diffDays)} days overdue`, className: 'text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/30' };
    } else if (diffDays === 0) {
      return { text: 'Due today', className: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30' };
    } else if (diffDays === 1) {
      return { text: 'Due tomorrow', className: 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/30' };
    } else if (diffDays <= 7) {
      return { text: `Due in ${diffDays} days`, className: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30' };
    } else {
      return { text: date.toLocaleDateString(), className: 'text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-800' };
    }
  };

  if (loading) {
    return (
      <section className="min-h-screen bg-sky-50 dark:bg-slate-900 py-6 sm:py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
            <span className="ml-3 text-lg text-emerald-700 dark:text-emerald-300">Loading class details...</span>
          </div>
        </div>
      </section>
    );
  }

  if (!classData) {
    return (
      <section className="min-h-screen bg-sky-50 dark:bg-slate-900 py-6 sm:py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center py-20">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">Class not found</h2>
            <p className="text-gray-500 dark:text-gray-400">The class you're looking for doesn't exist or has been removed.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-sky-50 dark:bg-slate-900 py-6 sm:py-10 px-4">
      <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
        {/* Header */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-gray-200 dark:border-slate-700 overflow-hidden">
          <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-6 sm:px-8 py-6 sm:py-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2">
                  {classData.name}
                </h1>
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-6 text-emerald-100">
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base">📚 Subject:</span>
                    <span className="font-medium">{classData.subject}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base">👨‍🏫 Instructor:</span>
                    <span className="font-medium">{classData.teacherName}</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 sm:mt-0">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-emerald-100 text-emerald-800">
                  Created: {new Date(classData.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-1">
          <nav className="flex space-x-1">
            {[
              { key: 'overview', label: 'Overview', icon: '📋' },
              { key: 'assignments', label: 'Assignments', icon: '📝', count: totalAssignments },
              { key: 'resources', label: 'Resources', icon: '📚', count: resources.length }
            ].map(({ key, label, icon, count }) => (
              <button
                key={key}
                onClick={() => setTab(key as typeof tab)}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${tab === key
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-slate-700'
                  }`}
              >
                <span className="text-base">{icon}</span>
                <span className="hidden sm:inline">{label}</span>
                <span className="sm:hidden">{label.split(' ')[0]}</span>
                {count !== undefined && (
                  <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${tab === key ? 'bg-emerald-700 text-emerald-100' : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }`}>
                    {count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-200 dark:border-slate-700 p-6 sm:p-8">
          {tab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-semibold text-emerald-700 dark:text-emerald-300 mb-4">
                  Class Description
                </h2>
                <div className="prose prose-emerald dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                    {classData.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 sm:p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-300 mb-3 flex items-center gap-2">
                    📝 Total Assignments
                  </h3>
                  <p className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                    {totalAssignments}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Assignments available
                  </p>
                </div>

                <div className="bg-green-50 dark:bg-green-900/20 p-4 sm:p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-green-700 dark:text-green-300 mb-3 flex items-center gap-2">
                    ✅ Submitted
                  </h3>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {assignmentData.submitted.length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Assignments completed
                  </p>
                </div>

                <div className="bg-orange-50 dark:bg-orange-900/20 p-4 sm:p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-orange-700 dark:text-orange-300 mb-3 flex items-center gap-2">
                    ⏳ Pending
                  </h3>
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                    {assignmentData.notSubmitted.length}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Assignments pending
                  </p>
                </div>
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 p-4 sm:p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-700 dark:text-blue-300 mb-3 flex items-center gap-2">
                  📚 Resources
                </h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {resources.length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Learning resources shared
                </p>
              </div>
            </div>
          )}

          {tab === 'assignments' && (
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-semibold text-emerald-700 dark:text-emerald-300">
                  Assignments ({totalAssignments})
                </h2>
              </div>

              {totalAssignments ? (
                <div className="space-y-10">
                  {/* Submitted Assignments */}
                  <div>
                    <h3 className="text-lg font-semibold text-emerald-600 dark:text-emerald-400 mb-4">
                      Submitted
                    </h3>
                    <div className="grid gap-4 sm:gap-6">
                      {assignmentData.submitted.map((assignment: Assignment) => {
                        const dueDateInfo = formatDueDate(assignment.dueDate);
                        return (
                          <div
                            key={assignment._id}
                            className="bg-gray-50 dark:bg-slate-700 p-4 sm:p-6 rounded-lg border border-gray-200 dark:border-slate-600 hover:shadow-md transition-shadow duration-200"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-300 mb-2">
                                  {assignment.title}
                                </h3>
                              </div>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`px-3 py-1 text-xs font-medium rounded-full ${dueDateInfo.className}`}
                                >
                                  {dueDateInfo.text}
                                </span>
                                <button className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-200 text-sm font-medium"
                                  onClick={() => {
                                    router.push(`assignment/${assignment._id}`);
                                  }}

                                >
                                  View Details
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Not Submitted Assignments */}
                  <div>
                    <h3 className="text-lg font-semibold text-rose-600 dark:text-rose-400 mb-4">
                      Not Submitted
                    </h3>
                    <div className="grid gap-4 sm:gap-6">
                      {assignmentData.notSubmitted.map((assignment: Assignment) => {
                        const dueDateInfo = formatDueDate(assignment.dueDate);
                        return (
                          <div
                            key={assignment._id}
                            className="bg-gray-50 dark:bg-slate-700 p-4 sm:p-6 rounded-lg border border-gray-200 dark:border-slate-600 hover:shadow-md transition-shadow duration-200"
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                              <div className="flex-1">
                                <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-300 mb-2">
                                  {assignment.title}
                                </h3>
                              </div>
                              <div className="flex items-center gap-3">
                                <span
                                  className={`px-3 py-1 text-xs font-medium rounded-full ${dueDateInfo.className}`}
                                >
                                  {dueDateInfo.text}
                                </span>
                                <button
                                  className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-200 text-sm font-medium"
                                  onClick={() => {
                                    router.push(`assignment/${assignment._id}`);
                                  }}
                                >
                                  View Details
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12 sm:py-16">
                  <div className="text-4xl sm:text-5xl mb-4">📝</div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    No assignments yet
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
                    Assignments for this class will appear here once they're created
                  </p>
                </div>
              )}
            </div>
          )}


          {tab === 'resources' && (
            <div className="space-y-4 sm:space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl sm:text-2xl font-semibold text-emerald-700 dark:text-emerald-300">
                  Resources ({resources.length})
                </h2>
              </div>

              {resources.length ? (
                <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
                  {resources.map((resource) => (
                    <div
                      key={resource._id}
                      className="bg-gray-50 dark:bg-slate-700 p-4 sm:p-6 rounded-lg border border-gray-200 dark:border-slate-600 hover:shadow-md transition-shadow duration-200"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-300 mb-3">
                            {resource.title}
                          </h3>
                          <a
                            href={resource.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-200 text-sm font-medium border border-emerald-200 dark:border-emerald-700 px-3 py-1.5 rounded-md hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors duration-200"
                          >
                            <span>Open Resource</span>
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                            </svg>
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 sm:py-16">
                  <div className="text-4xl sm:text-5xl mb-4">📚</div>
                  <h3 className="text-lg sm:text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    No resources available
                  </h3>
                  <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400">
                    Learning resources for this class will be shared here
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}