'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';

interface Student {
    _id: string;
    name: string;
    email: string;
    profilePic?: string;
}

interface Assignment {
    _id: string;
    title: string;
    dueDate: string;
}

interface ClassData {
    _id: string;
    name: string;
    subject: string;
    description?: string;
    students: Student[];
    createdAt: string;
}

export default function TeacherClassPage() {
    const { id } = useParams();
    const [classData, setClassData] = useState<ClassData | null>(null);
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [loading, setLoading] = useState(true);
    const [editForm, setEditForm] = useState({ name: '', description: '' });
    const [showAddAssignment, setShowAddAssignment] = useState(false);
    const [newAssignment, setNewAssignment] = useState({ title: '', description: '', dueDate: '' });


    useEffect(() => {
        if (!id) return;

        const fetchData = async () => {
            try {
                const [classRes, assignmentsRes] = await Promise.all([
                    fetch(`/api/class/${id}`),
                    fetch(`/api/class/${id}/assignments`)
                ]);

                if (classRes.ok) {
                    const data = await classRes.json();
                    setClassData(data);
                    setEditForm({ name: data.name, description: data.description || '' });
                }

                if (assignmentsRes.ok) {
                    const data = await assignmentsRes.json();
                    setAssignments(data);
                }
            } catch (err) {
                console.error('Error fetching data:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [id]);

    const handleUpdateClass = async () => {
        if (!id) return;

        try {
            const res = await fetch(`/api/class/update/${id}`, {
                method: 'PATCH',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(editForm),
            });

            if (res.ok) {
                alert('Class updated successfully!');
            } else {
                alert('Failed to update class');
            }
        } catch (error) {
            console.error(error);
            alert('Something went wrong');
        }
    };

    const handleAddAssignment = async () => {
        if (!newAssignment.title || !newAssignment.dueDate) return;

        try {
            const res = await fetch(`/api/class/${id}/assignments/new`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...newAssignment, classId: id }),
            });

            if (res.ok) {
                const added = await res.json();
                setAssignments(prev => [...prev, added]);
                setNewAssignment({ title: '', description: '', dueDate: '' });
                setShowAddAssignment(false);
            }
        } catch (err) {
            console.error('Assignment creation failed:', err);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600 mx-auto mb-4"></div>
                    <p className="text-slate-600 dark:text-slate-400">Loading class data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:to-slate-800">
            <div className="max-w-6xl mx-auto p-6 space-y-8">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center space-y-2"
                >
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                        Class Management
                    </h1>
                    <p className="text-slate-600 dark:text-slate-400">
                        Manage your class settings, assignments, and enrolled students
                    </p>
                </motion.div>

                {/* Class Information Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                        <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">Class Details</h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                Class Name
                            </label>
                            <input
                                className="w-full px-4 py-3 rounded-xl bg-slate-100/50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                                value={editForm.name}
                                onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                placeholder="Enter class name"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                Description
                            </label>
                            <textarea
                                className="w-full px-4 py-3 rounded-xl bg-slate-100/50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
                                rows={3}
                                value={editForm.description}
                                onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                placeholder="Add class description..."
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end">
                        <button
                            onClick={handleUpdateClass}
                            className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-emerald-700 text-white rounded-xl font-medium hover:from-emerald-700 hover:to-emerald-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
                        >
                            Save Changes
                        </button>
                    </div>
                </motion.div>

                {/* Assignments Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
                >
                    <div className="flex items-center justify-between mb-6">
                        <div className="flex items-center gap-3">
                            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                            <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">
                                Assignments ({assignments.length})
                            </h2>
                        </div>
                        <button
                            onClick={() => setShowAddAssignment(!showAddAssignment)}
                            className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 shadow-md"
                        >
                            + New Assignment
                        </button>
                    </div>

                    {showAddAssignment && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-6 mb-6 border border-slate-200 dark:border-slate-600"
                        >
                            <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200 mb-4">
                                Create New Assignment
                            </h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Title
                                    </label>
                                    <input
                                        className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        placeholder="Assignment title"
                                        value={newAssignment.title}
                                        onChange={(e) => setNewAssignment({ ...newAssignment, title: e.target.value })}
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                        Due Date
                                    </label>
                                    <input
                                        type="datetime-local"
                                        className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                        value={newAssignment.dueDate}
                                        onChange={(e) => setNewAssignment({ ...newAssignment, dueDate: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2 pt-4 md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                                    Description
                                </label>
                                <textarea
                                    rows={3}
                                    className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-600 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                    placeholder="Write a short description..."
                                    value={newAssignment.description || ''}
                                    onChange={(e) => setNewAssignment({ ...newAssignment, description: e.target.value })}
                                />
                            </div>
                            <div className="flex gap-3 mt-6 justify-end">
                                <button
                                    onClick={() => setShowAddAssignment(false)}
                                    className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleAddAssignment}
                                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all"
                                >
                                    Add Assignment
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* Assignment List */}
                    <div className="space-y-3">
                        {assignments.length === 0 ? (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">📝</span>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400">No assignments created yet</p>
                            </div>
                        ) : (
                            assignments.map((assignment) => (
                                <div key={assignment._id} className="bg-slate-50 dark:bg-slate-700/50 rounded-xl p-4 border border-slate-200 dark:border-slate-600">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h3 className="font-semibold text-slate-800 dark:text-white">{assignment.title}</h3>
                                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                                Due: {new Date(assignment.dueDate).toLocaleDateString('en-US', {
                                                    weekday: 'short',
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </motion.div>


                {/* Students Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <h2 className="text-2xl font-semibold text-slate-800 dark:text-white">
                            Enrolled Students ({classData?.students?.length || 0})
                        </h2>
                    </div>

                    <div className="grid gap-4">
                        {classData?.students?.length ? (
                            classData.students.map((student) => (
                                <div key={student._id} className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-700/50 rounded-xl border border-slate-200 dark:border-slate-600">
                                    {student.profilePic ? (
                                        <img
                                            src={student.profilePic}
                                            alt={student.name}
                                            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
                                        />
                                    ) : (
                                        <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-sm">
                                            {student.name.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                    <div className="flex-1">
                                        <p className="font-semibold text-slate-800 dark:text-white">{student.name}</p>
                                        <p className="text-sm text-slate-500 dark:text-slate-400">{student.email}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-12">
                                <div className="w-16 h-16 bg-slate-200 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <span className="text-2xl">👥</span>
                                </div>
                                <p className="text-slate-500 dark:text-slate-400">No students enrolled yet</p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}