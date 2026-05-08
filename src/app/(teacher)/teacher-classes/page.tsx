'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Plus, Search, BookOpen, Users, CheckCircle, Eye, Calendar, FileText } from 'lucide-react';

const TeacherClassesPage = () => {
    const { isLoggedIn, role } = useAuth();
    const router = useRouter();
    const [classes, setClasses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        if (isLoggedIn === null) return;
        if (!isLoggedIn) return router.push('/login');
        if (role !== 'teacher') return router.push('/dashboard');

        const fetchClasses = async () => {
            try {
                const res = await fetch('/api/class/created', { credentials: 'include' });
                const data = await res.json();

                const formatted = (data || []).map((cls: any) => ({
                    ...cls,
                    formattedDate: new Date(cls.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                    }),
                    studentCount: cls.students?.length || 0,
                }));

                setClasses(formatted);
            } catch (err) {
                console.error('Error loading classes:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchClasses();
    }, [isLoggedIn, role]);

    const handleCreateClass = () => {
        router.push('/create-class');
    };

    const handleViewClass = (classId: string) => {
        router.push(`/teacher-classes/class/${classId}`);
    };

    const filteredClasses = classes.filter(cls =>
        cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        cls.subject.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sky-50 to-emerald-50 dark:from-slate-900 dark:to-slate-800 px-4">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-b-2 border-emerald-600 mx-auto mb-4"></div>
                    <p className="text-emerald-600 dark:text-emerald-400 font-medium text-sm sm:text-base">Loading your classes...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 to-emerald-50 dark:from-slate-900 dark:to-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
                {/* Header Section */}
                <div className="mb-6 sm:mb-8">
                    <div className="flex flex-col space-y-4 sm:flex-row sm:items-center sm:justify-between sm:space-y-0">
                        <div className="space-y-1 sm:space-y-2">
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-emerald-600 to-emerald-800 dark:from-emerald-400 dark:to-emerald-600 bg-clip-text text-transparent">
                                My Classes
                            </h1>
                            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base lg:text-lg">
                                Manage and organize your teaching classes
                            </p>
                        </div>
                        <button
                            onClick={handleCreateClass}
                            className="bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white font-semibold px-4 py-2.5 sm:px-6 sm:py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105 flex items-center justify-center gap-2 w-full sm:w-auto text-sm sm:text-base"
                        >
                            <Plus size={18} />
                            <span className="hidden xs:inline">Create New Class</span>
                            <span className="xs:hidden">Create Class</span>
                        </button>
                    </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100 dark:border-slate-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Classes</p>
                                <p className="text-2xl sm:text-3xl font-bold text-emerald-600 dark:text-emerald-400">{classes.length}</p>
                            </div>
                            <div className="bg-emerald-100 dark:bg-emerald-900 p-2 sm:p-3 rounded-full">
                                <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-emerald-600 dark:text-emerald-400" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100 dark:border-slate-700">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Total Students</p>
                                <p className="text-2xl sm:text-3xl font-bold text-sky-600 dark:text-sky-400">
                                    {classes.reduce((sum, cls) => sum + cls.studentCount, 0)}
                                </p>
                            </div>
                            <div className="bg-sky-100 dark:bg-sky-900 p-2 sm:p-3 rounded-full">
                                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-sky-600 dark:text-sky-400" />
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-white dark:bg-slate-800 rounded-xl p-4 sm:p-6 shadow-lg border border-gray-100 dark:border-slate-700 sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">Active Classes</p>
                                <p className="text-2xl sm:text-3xl font-bold text-indigo-600 dark:text-indigo-400">{classes.length}</p>
                            </div>
                            <div className="bg-indigo-100 dark:bg-indigo-900 p-2 sm:p-3 rounded-full">
                                <CheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-600 dark:text-indigo-400" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="mb-6">
                    <div className="relative max-w-full sm:max-w-md">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="h-4 w-4 sm:h-5 sm:w-5 text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search classes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="block w-full pl-9 sm:pl-10 pr-3 py-2.5 sm:py-3 border border-gray-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm sm:text-base"
                        />
                    </div>
                </div>

                {/* Classes Display */}
                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-gray-100 dark:border-slate-700 overflow-hidden">
                    {filteredClasses.length === 0 ? (
                        <div className="text-center py-12 sm:py-16 px-4">
                            <div className="mx-auto h-16 w-16 sm:h-24 sm:w-24 text-gray-400 dark:text-gray-600 mb-4">
                                <BookOpen className="w-full h-full" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-medium text-gray-900 dark:text-white mb-2">
                                {searchTerm ? 'No classes found' : 'No classes yet'}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6 text-sm sm:text-base">
                                {searchTerm ? 'Try adjusting your search terms' : 'Create your first class to get started'}
                            </p>
                            {!searchTerm && (
                                <button
                                    onClick={handleCreateClass}
                                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-lg transition text-sm sm:text-base"
                                >
                                    Create Your First Class
                                </button>
                            )}
                        </div>
                    ) : (
                        <>
                            {/* Mobile Card View */}
                            <div className="block lg:hidden">
                                <div className="p-4 space-y-4">
                                    {filteredClasses.map((cls) => (
                                        <div
                                            key={cls._id}
                                            className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 space-y-3 border border-slate-200 dark:border-slate-600"
                                        >
                                            {/* Class Header */}
                                            <div className="flex items-start justify-between">
                                                <div className="flex items-start gap-3 flex-1 min-w-0">
                                                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 flex items-center justify-center">
                                                        <span className="text-white font-semibold text-sm">
                                                            {cls.name.charAt(0).toUpperCase()}
                                                        </span>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="font-medium text-gray-900 dark:text-white truncate">
                                                            {cls.name}
                                                        </h3>
                                                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 mt-1">
                                                            {cls.subject}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Description */}
                                            <div className="flex items-start gap-2">
                                                <FileText size={14} className="text-gray-400 mt-0.5 flex-shrink-0" />
                                                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                                                    {cls.description}
                                                </p>
                                            </div>

                                            {/* Stats Row */}
                                            <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 pt-2 border-t border-slate-200 dark:border-slate-600">
                                                <div className="flex items-center gap-4">
                                                    <div className="flex items-center gap-1">
                                                        <Users size={12} />
                                                        <span>{cls.studentCount} students</span>
                                                    </div>
                                                    <div className="flex items-center gap-1">
                                                        <Calendar size={12} />
                                                        <span>{cls.formattedDate}</span>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => handleViewClass(cls._id)}
                                                    className="bg-sky-600 hover:bg-sky-700 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors flex items-center gap-1"
                                                >
                                                    <Eye size={12} />
                                                    View
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Desktop Table View */}
                            <div className="hidden lg:block overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200 dark:divide-slate-700">
                                    <thead className="bg-gradient-to-r from-emerald-50 to-sky-50 dark:from-emerald-900 dark:to-sky-900">
                                        <tr>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                                                Class Details
                                            </th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                                                Subject
                                            </th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                                                Students
                                            </th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                                                Created
                                            </th>
                                            <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
                                                Actions
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white dark:bg-slate-800 divide-y divide-gray-200 dark:divide-slate-700">
                                        {filteredClasses.map((cls) => (
                                            <tr
                                                key={cls._id}
                                                className="hover:bg-gray-50 dark:hover:bg-slate-700 transition-colors duration-150"
                                            >
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <div className="flex items-center">
                                                        <div className="flex-shrink-0 h-10 w-10">
                                                            <div className="h-10 w-10 rounded-full bg-gradient-to-r from-emerald-400 to-sky-400 flex items-center justify-center">
                                                                <span className="text-white font-semibold text-sm">
                                                                    {cls.name.charAt(0).toUpperCase()}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className="ml-4">
                                                            <div className="text-sm font-medium text-gray-900 dark:text-white">
                                                                {cls.name}
                                                            </div>
                                                            <div className="text-sm text-gray-500 dark:text-gray-400 truncate max-w-xs">
                                                                {cls.description}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap">
                                                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200">
                                                        {cls.subject}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                                                    <div className="flex items-center">
                                                        <Users className="w-4 h-4 text-gray-400 mr-2" />
                                                        {cls.studentCount}
                                                    </div>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                                                    {cls.formattedDate}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                    <button
                                                        onClick={() => handleViewClass(cls._id)}
                                                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 flex items-center gap-2"
                                                    >
                                                        <Eye size={16} />
                                                        View
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TeacherClassesPage; 