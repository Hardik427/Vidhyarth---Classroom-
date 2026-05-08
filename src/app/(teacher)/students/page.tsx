'use client';

import { useEffect, useState } from 'react';
import { Users, GraduationCap, Mail, BookOpen, Loader2, AlertCircle } from 'lucide-react';

interface Student {
  _id: string;
  name: string;
  email: string;
  profilePic?: string;
}

interface ClassWithStudents {
  _id: string;
  name: string;
  subject: string;
  students: Student[];
}

export default function StudentsPage() {
  const [classList, setClassList] = useState<ClassWithStudents[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const res = await fetch('/api/class/allstudents', {
          credentials: 'include',
        });
        
        if (!res.ok) {
          throw new Error(`Failed to fetch students: ${res.status}`);
        }
        
        const data = await res.json();
        setClassList(data || []);
      } catch (err) {
        console.error('Error fetching student data:', err);
        setError(err instanceof Error ? err.message : 'An error occurred while fetching students');
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col items-center justify-center py-24">
            <div className="p-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl mb-6">
              <Loader2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 animate-spin" />
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Loading Students
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-center max-w-md">
              Please wait while we fetch your student directory...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col items-center justify-center py-24">
            <div className="p-4 bg-red-100 dark:bg-red-900/30 rounded-2xl mb-6">
              <AlertCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
              Unable to Load Students
            </h2>
            <p className="text-slate-600 dark:text-slate-400 text-center max-w-md mb-4">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Calculate total students
  const totalStudents = classList.reduce((total, cls) => total + cls.students.length, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl">
              <GraduationCap className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                Student Directory
              </h1>
              <p className=" text-slate-600 dark:text-slate-400 mt-1">
                Manage and oversee your enrolled students across all classes
              </p>
            </div>
          </div>
          
          {/* Stats Overview */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                  <BookOpen className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {classList.length}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Active Classes
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                  <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {totalStudents}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Total Students
                  </p>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                  <GraduationCap className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">
                    {totalStudents > 0 ? Math.round(totalStudents / classList.length) : 0}
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Avg. per Class
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {classList.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-slate-400" />
            </div>
            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">
              No Classes Found
            </h3>
            <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto">
              You haven't created any classes yet or no students are enrolled. 
              Create your first class to get started.
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {classList.map((cls) => (
              <div
                key={cls._id}
                className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-all duration-200"
              >
                {/* Class Header */}
                <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 dark:from-emerald-700 dark:to-emerald-800 px-6 sm:px-8 py-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white/15 backdrop-blur-sm rounded-xl">
                        <BookOpen className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl font-bold text-white mb-1">
                          {cls.name}
                        </h2>
                        <div className="flex items-center gap-2 text-emerald-100">
                          <span className="text-sm font-medium bg-white/10 px-2 py-1 rounded-full">
                            {cls.subject}
                          </span>
                          <span className="w-1 h-1 bg-emerald-300 rounded-full"></span>
                          <span className="text-sm">
                            {cls.students.length} student{cls.students.length !== 1 && 's'} enrolled
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 bg-white/15 backdrop-blur-sm rounded-xl px-4 py-2">
                      <Users className="w-5 h-5 text-white" />
                      <span className="text-white font-bold text-lg">{cls.students.length}</span>
                    </div>
                  </div>
                </div>

                {/* Students List */}
                <div className="p-6 sm:p-8">
                  {cls.students.length === 0 ? (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Users className="w-8 h-8 text-slate-400" />
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                        No Students Enrolled
                      </h3>
                      <p className="text-slate-500 dark:text-slate-400">
                        This class doesn't have any students yet. Invite students to join this class.
                      </p>
                    </div>
                  ) : (
                    <div className="grid gap-4">
                      {cls.students.map((student, index) => (
                        <div
                          key={student._id}
                          className="group flex items-center gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-all duration-200 hover:shadow-sm"
                        >
                          {/* Student Avatar */}
                          <div className="relative flex-shrink-0">
                            {student.profilePic ? (
                              <img
                                src={student.profilePic}
                                alt={student.name}
                                className="w-14 h-14 rounded-full object-cover ring-2 ring-emerald-200 dark:ring-emerald-700 shadow-sm"
                              />
                            ) : (
                              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center text-white font-bold text-lg shadow-sm">
                                {student.name[0].toUpperCase()}
                              </div>
                            )}
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white dark:border-slate-800 text-xs flex items-center justify-center text-white font-bold">
                              {index + 1}
                            </div>
                          </div>

                          {/* Student Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1 truncate">
                              {student.name}
                            </h3>
                            <div className="flex items-center gap-2">
                              <Mail className="w-4 h-4 text-slate-400 flex-shrink-0" />
                              <p className="text-sm text-slate-600 dark:text-slate-400 truncate">
                                {student.email}
                              </p>
                            </div>
                          </div>

                          {/* Status Indicator */}
                          <div className="flex-shrink-0">
                            <div className="w-3 h-3 bg-emerald-500 rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}