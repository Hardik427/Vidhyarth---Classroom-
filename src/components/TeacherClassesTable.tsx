'use client';

import { useState, useMemo } from 'react';
import { Edit, Trash2, Search, Calendar, BookOpen, FileText } from 'lucide-react';
import { useRouter } from 'next/navigation';

export interface ClassType {
  _id: string;
  name: string;
  subject: string;
  description: string;
  formattedDate: string;
}

interface Props {
  data: ClassType[];
  /** optional callbacks for parent component */
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => Promise<void>;
}

export default function TeacherClassesTable({ data, onEdit, onDelete }: Props) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [sortKey, setSortKey] = useState<'name' | 'date'>('name');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');
  const [busyId, setBusyId] = useState<string | null>(null);

  /* filtered + sorted list */
  const classes = useMemo(() => {
    const q = query.toLowerCase();
    let arr = data.filter(
      (c) => c.name.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q),
    );

    arr.sort((a, b) => {
      const aVal = sortKey === 'name' ? a.name : a.formattedDate;
      const bVal = sortKey === 'name' ? b.name : b.formattedDate;
      return sortDir === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });
    return arr;
  }, [data, query, sortKey, sortDir]);

  /* toggle sort direction */
  const toggleSort = (key: 'name' | 'date') => {
    setSortKey((prev) => (prev === key ? prev : key));
    setSortDir((prev) => (sortKey === key ? (prev === 'asc' ? 'desc' : 'asc') : 'asc'));
  };

  /* delete handler with optimistic UI */
  const handleDelete = async (id: string) => {
    if (!onDelete) return;
    if (!confirm('Delete this class?')) return;
    setBusyId(id);
    await onDelete(id);
    setBusyId(null);
  };

  /* skeleton when loading (data array length === 0 & no query) */
  if (!data.length)
    return (
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-12 rounded bg-slate-200/60 dark:bg-slate-700/40 animate-pulse" />
        ))}
      </div>
    );

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl ring-1 ring-slate-200 dark:ring-slate-700 shadow">
      {/* Search */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={16} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search classes…"
            className="w-full rounded-lg bg-slate-50 dark:bg-slate-700 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:placeholder-slate-400"
          />
        </div>
      </div>

      {/* Mobile/Tablet Card Layout (< lg) */}
      <div className="lg:hidden">
        <div className="p-4 space-y-4">
          {/* Mobile Sort Controls */}
          <div className="flex gap-2 justify-center">
            <button
              onClick={() => toggleSort('name')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                sortKey === 'name'
                  ? 'bg-emerald-100 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-100'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              Name {sortKey === 'name' && (sortDir === 'asc' ? '↑' : '↓')}
            </button>
            <button
              onClick={() => toggleSort('date')}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                sortKey === 'date'
                  ? 'bg-emerald-100 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-100'
                  : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'
              }`}
            >
              Date {sortKey === 'date' && (sortDir === 'asc' ? '↑' : '↓')}
            </button>
          </div>

          {/* Mobile Cards */}
          {classes.map((cls) => (
            <div
              key={cls._id}
              className="bg-slate-50 dark:bg-slate-700/50 rounded-lg p-4 space-y-3 border border-slate-200 dark:border-slate-600"
            >
              {/* Class Name & Subject */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="font-medium text-slate-900 dark:text-slate-100 truncate">
                  {cls.name}
                </h3>
                <span className="inline-flex items-center bg-emerald-100 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-100 px-2 py-1 rounded-full text-xs font-medium w-fit">
                  <BookOpen size={12} className="mr-1" />
                  {cls.subject}
                </span>
              </div>

              {/* Description */}
              <div className="flex items-start gap-2">
                <FileText size={14} className="text-slate-400 mt-0.5 flex-shrink-0" />
                <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">
                  {cls.description}
                </p>
              </div>

              {/* Date & Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-600">
                <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                  <Calendar size={12} />
                  {cls.formattedDate}
                </div>
                
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => (onEdit ? onEdit(cls._id) : router.push(`/teacher/classes/${cls._id}`))}
                    className="inline-flex items-center p-2 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-md hover:bg-emerald-50 dark:hover:bg-emerald-900/20"
                    title="Edit"
                  >
                    <Edit size={16} />
                  </button>

                  <button
                    disabled={busyId === cls._id}
                    onClick={() => handleDelete(cls._id)}
                    className="inline-flex items-center p-2 text-slate-500 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-40 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
                    title="Delete"
                  >
                    {busyId === cls._id ? (
                      <svg
                        className="animate-spin h-4 w-4 text-red-500"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 110 16V8l-3 3 3 3v4a8 8 0 01-8-8z"
                        />
                      </svg>
                    ) : (
                      <Trash2 size={16} />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop Table Layout (lg+) */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="sticky top-0 z-10 bg-emerald-100 dark:bg-emerald-700 text-emerald-900 dark:text-white">
            <tr>
              <th 
                onClick={() => toggleSort('name')} 
                className="px-6 py-4 cursor-pointer select-none hover:bg-emerald-200 dark:hover:bg-emerald-600 transition-colors text-left"
              >
                <div className="flex items-center gap-2">
                  Name
                  {sortKey === 'name' && (
                    <span className="text-xs">{sortDir === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th className="px-6 py-4 text-left">Subject</th>
              <th className="px-6 py-4 text-left xl:table-cell">Description</th>
              <th 
                onClick={() => toggleSort('date')} 
                className="px-6 py-4 cursor-pointer select-none hover:bg-emerald-200 dark:hover:bg-emerald-600 transition-colors text-left"
              >
                <div className="flex items-center gap-2">
                  Created At
                  {sortKey === 'date' && (
                    <span className="text-xs">{sortDir === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {classes.map((cls) => (
              <tr
                key={cls._id}
                className="hover:bg-sky-50 dark:hover:bg-slate-700 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="font-medium text-slate-900 dark:text-slate-100 truncate max-w-xs">
                    {cls.name}
                  </div>
                </td>

                <td className="px-6 py-4">
                  <span className="inline-flex items-center bg-emerald-100 dark:bg-emerald-800 text-emerald-800 dark:text-emerald-100 px-2 py-0.5 rounded-full text-xs font-medium">
                    {cls.subject}
                  </span>
                </td>

                <td className="px-6 py-4 xl:table-cell max-w-md">
                  <div className="text-gray-700 dark:text-gray-300 truncate" title={cls.description}>
                    {cls.description}
                  </div>
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-gray-600 dark:text-gray-400">
                  {cls.formattedDate}
                </td>

                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => (onEdit ? onEdit(cls._id) : router.push(`/teacher/classes/${cls._id}`))}
                      className="inline-flex items-center p-2 text-slate-500 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-md hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                      title="Edit"
                    >
                      <Edit size={16} />
                    </button>

                    <button
                      disabled={busyId === cls._id}
                      onClick={() => handleDelete(cls._id)}
                      className="inline-flex items-center p-2 text-slate-500 hover:text-red-600 dark:hover:text-red-400 disabled:opacity-40 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      title="Delete"
                    >
                      {busyId === cls._id ? (
                        <svg
                          className="animate-spin h-4 w-4 text-red-500"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 110 16V8l-3 3 3 3v4a8 8 0 01-8-8z"
                          />
                        </svg>
                      ) : (
                        <Trash2 size={16} />
                      )}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Empty State */}
      {classes.length === 0 && query && (
        <div className="p-8 text-center text-slate-500 dark:text-slate-400">
          <Search size={48} className="mx-auto mb-4 opacity-50" />
          <p>No classes found matching "{query}"</p>
        </div>
      )}
    </div>
  );
}