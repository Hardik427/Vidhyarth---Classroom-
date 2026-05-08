'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import DashboardCard from './DashboardCard';
import {
  Calendar,
  Users,
  BookOpen,
  TrendingUp,
  Clock,
  Eye,
  Plus,
  Filter,
  Search,
  MoreHorizontal,
  Loader2,
  AlertCircle,
  GraduationCap,
  Award,
  Target,
  Activity
} from 'lucide-react';

interface Class {
  _id: string;
  name: string;
  subject: string;
  description: string;
  createdAt: string;
  formattedDate: string;
  students?: any[];
}

const TeacherDashboard = () => {
  const { isLoggedIn, role, username } = useAuth();
  const router = useRouter();

  const [classes, setClasses] = useState<Class[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  useEffect(() => {
    if (isLoggedIn === null) return; // wait for auth to be resolved
    if (!isLoggedIn) return router.push('/login');
    if (role !== 'teacher') return router.push('/dashboard');

    const fetchClasses = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetch('/api/class/created', { credentials: 'include' });

        if (!res.ok) {
          throw new Error(`Failed to fetch classes: ${res.status}`);
        }

        const data = await res.json();

        // Safe: Format createdAt on client side only
        const formatted = (data || []).map((cls: any) => ({
          ...cls,
          formattedDate: new Date(cls.createdAt).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          }),
        }));

        setClasses(formatted);
      } catch (err) {
        console.error('Error fetching classes:', err);
        setError(err instanceof Error ? err.message : 'Failed to fetch classes');
      } finally {
        setLoading(false);
      }
    };

    fetchClasses();
  }, [isLoggedIn, role]);

  // Filter classes based on search and filter
  const filteredClasses = classes.filter(cls => {
    const matchesSearch = cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.subject.toLowerCase().includes(searchTerm.toLowerCase());

    if (selectedFilter === 'all') return matchesSearch;
    // Add more filter logic here if needed
    return matchesSearch;
  });

  // Calculate stats
  const totalStudents = classes.reduce((sum, cls) => sum + (cls.students?.length || 0), 0);
  const totalClasses = classes.length;
  const recentClasses = classes.filter(cls => {
    const classDate = new Date(cls.createdAt);
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return classDate >= thirtyDaysAgo;
  }).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col items-center justify-center py-12 sm:py-24">
            <div className="p-3 sm:p-4 bg-emerald-100 dark:bg-emerald-900/30 rounded-2xl mb-4 sm:mb-6">
              <Loader2 className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600 dark:text-emerald-400 animate-spin" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-2 text-center">
              Loading Dashboard
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 text-center max-w-xs sm:max-w-md px-4">
              Please wait while we fetch your teaching data...
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col items-center justify-center py-12 sm:py-24">
            <div className="p-3 sm:p-4 bg-red-100 dark:bg-red-900/30 rounded-2xl mb-4 sm:mb-6">
              <AlertCircle className="w-6 h-6 sm:w-8 sm:h-8 text-red-600 dark:text-red-400" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-slate-900 dark:text-white mb-2 text-center">
              Unable to Load Dashboard
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 text-center max-w-xs sm:max-w-md mb-4 px-4">
              {error}
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors text-sm sm:text-base"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-emerald-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="max-w-7xl  px-0 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        {/* Header Section */}
        <header className="mb-6 sm:mb-8 lg:mb-10 ">
          <div className="flex flex-col gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
                <div className="p-2 sm:p-3 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex-shrink-0">
                  <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="min-w-0 flex-1 ml-2">
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white break-words">
                    Welcome back, {username}!
                  </h1>
                  <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1">
                    Here's your teaching overview and recent activity
                  </p>
                </div>
              </div>
              <div className="ml-2">
                <button className=" sm:w-auto flex items-center justify-center gap-2 px-4 py-2 sm:px-6 sm:py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors text-sm sm:text-base">
                  <Plus className="w-4 h-4" />
                  <span>New Class</span>
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
              <div className="bg-white dark:bg-slate-800 p-3 sm:p-4 lg:p-5 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Users className="w-3 h-3 sm:w-4 sm:h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Students</span>
                </div>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white">{totalStudents}</p>
              </div>
              <div className="bg-white dark:bg-slate-800 p-3 sm:p-4 lg:p-5 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                    <BookOpen className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Classes</span>
                </div>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white">{totalClasses}</p>
              </div>
              <div className="bg-white dark:bg-slate-800 p-3 sm:p-4 lg:p-5 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4 text-purple-600 dark:text-purple-400" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Recent</span>
                </div>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white">{recentClasses}</p>
              </div>
              <div className="bg-white dark:bg-slate-800 p-3 sm:p-4 lg:p-5 rounded-xl border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 mb-2">
                  <div className="p-1 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-orange-600 dark:text-orange-400" />
                  </div>
                  <span className="text-xs sm:text-sm text-slate-600 dark:text-slate-400">Active</span>
                </div>
                <p className="text-lg sm:text-xl lg:text-2xl font-bold text-slate-900 dark:text-white">{totalClasses}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Analytics Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-10 lg:mb-12">
          <DashboardCard
            title="Total Students"
            value="34,527"
            growth="70%"
            color="from-emerald-400 to-emerald-600"
          />
          <DashboardCard
            title="New Students"
            value="6,547"
            growth="55%"
            color="from-blue-400 to-blue-600"
          />
          <DashboardCard
            title="Total Classes"
            value={classes.length.toString()}
            growth="86%"
            color="from-purple-400 to-purple-600"
          />
          <DashboardCard
            title="Revenue"
            value="$35,689"
            growth="32%"
            color="from-orange-400 to-orange-600"
          />
        </section>

        {/* Classes Management Section */}
        <section className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
          {/* Section Header */}
          <div className="px-4 sm:px-6 py-4 sm:py-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex flex-col gap-4 mb-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex-shrink-0">
                    <BookOpen className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
                      Your Classes
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-1">
                      Manage and monitor your teaching classes
                    </p>
                  </div>
                </div>
                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors flex-shrink-0">
                  <MoreHorizontal className="w-4 h-4 sm:w-5 sm:h-5 text-slate-600 dark:text-slate-400" />
                </button>
              </div>
            </div>

            {/* Search and Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search classes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                />
              </div>
              <select
                value={selectedFilter}
                onChange={(e) => setSelectedFilter(e.target.value)}
                className="px-3 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm sm:min-w-[120px]"
              >
                <option value="all">All Classes</option>
                <option value="recent">Recent</option>
                <option value="active">Active</option>
              </select>
            </div>
          </div>

          {/* Classes Content */}
          <div className="p-4 sm:p-6">
            {filteredClasses.length === 0 ? (
              <div className="text-center py-8 sm:py-12">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-slate-400" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {searchTerm ? 'No classes found' : 'No classes created yet'}
                </h3>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-4 max-w-md mx-auto px-4">
                  {searchTerm
                    ? `No classes match "${searchTerm}". Try adjusting your search.`
                    : 'Start by creating your first class to begin teaching.'
                  }
                </p>
                {!searchTerm && (
                  <button className="px-4 py-2 sm:px-6 sm:py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium transition-colors text-sm sm:text-base">
                    Create Your First Class
                  </button>
                )}
              </div>
            ) : (
              <>
                {/* Mobile Card Layout */}
                <div className="block lg:hidden">
                  <div className="space-y-3">
                    {filteredClasses.map((cls) => (
                      <div
                        key={cls._id}
                        className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 border border-slate-200 dark:border-slate-600"
                      >
                        <div className="flex items-start gap-3">
                          <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                            <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold text-slate-900 dark:text-white text-sm truncate pr-2">
                                {cls.name}
                              </h3>
                              <div className="flex items-center gap-1 flex-shrink-0">
                                <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded text-slate-600 dark:text-slate-400 transition-colors">
                                  <Eye className="w-3 h-3" />
                                </button>
                                <button className="p-1 hover:bg-slate-200 dark:hover:bg-slate-600 rounded text-slate-600 dark:text-slate-400 transition-colors">
                                  <MoreHorizontal className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                            <div className="flex items-center gap-2 mb-2">
                              <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full">
                                {cls.subject}
                              </span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                {cls.students?.length || 0} students
                              </span>
                            </div>
                            <p className="text-xs text-slate-600 dark:text-slate-400 mb-2 line-clamp-2">
                              {cls.description}
                            </p>
                            <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                              <Calendar className="w-3 h-3" />
                              {cls.formattedDate}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Desktop Table Layout */}
                <div className="hidden lg:block">
                  <div className="overflow-x-auto -mx-4 sm:-mx-6">
                    <div className="inline-block min-w-full px-4 sm:px-6">
                      <table className="min-w-full">
                        <thead className="bg-slate-50 dark:bg-slate-700/50">
                          <tr className="border-b border-slate-200 dark:border-slate-700">
                            <th className="text-left px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white">
                              Class Name
                            </th>
                            <th className="text-left px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white">
                              Subject
                            </th>
                            <th className="text-left px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white">
                              Description
                            </th>
                            <th className="text-left px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white">
                              Created
                            </th>
                            <th className="text-left px-4 py-3 text-sm font-semibold text-slate-900 dark:text-white">
                              Actions
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredClasses.map((cls) => (
                            <tr
                              key={cls._id}
                              className="border-b border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                            >
                              <td className="px-4 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                                    <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="font-medium text-slate-900 dark:text-white text-sm truncate">
                                      {cls.name}
                                    </p>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">
                                      {cls.students?.length || 0} students
                                    </p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-4">
                                <span className="inline-flex items-center px-2 py-1 text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded-full">
                                  {cls.subject}
                                </span>
                              </td>
                              <td className="px-4 py-4">
                                <p className="text-sm text-slate-900 dark:text-white truncate max-w-[200px]">
                                  {cls.description}
                                </p>
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex items-center gap-1 text-sm text-slate-600 dark:text-slate-400">
                                  <Calendar className="w-4 h-4" />
                                  {cls.formattedDate}
                                </div>
                              </td>
                              <td className="px-4 py-4">
                                <div className="flex items-center gap-2">
                                  <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-400 transition-colors">
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded text-slate-600 dark:text-slate-400 transition-colors">
                                    <MoreHorizontal className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};

export default TeacherDashboard;