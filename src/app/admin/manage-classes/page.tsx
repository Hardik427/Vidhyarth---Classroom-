'use client';

import { useEffect, useState } from 'react';
import { LayoutDashboard, Trash2 } from 'lucide-react';

interface Class {
  _id: string;
  title: string;
  description: string;
  subject: string;
  createdBy: {
    name: string;
    email: string;
  };
}

export default function ManageClassPage() {
  const [classes, setClasses] = useState<Class[]>([]);

  const fetchClasses = () => {
    fetch('/api/admin/classes')
      .then((res) => res.json())
      .then((data) => setClasses(data))
      .catch((err) => console.error('Error loading classes:', err));
  };

  const handleDelete = async (id: string) => {
    const confirmDelete = confirm('Are you sure you want to delete this class?');
    if (!confirmDelete) return;

    try {
      const res = await fetch(`/api/admin/classes/delete/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) {
        alert(data.error || 'Failed to delete class');
        return;
      }
      alert('Class deleted successfully');
      fetchClasses();
    } catch (err) {
      alert('Something went wrong');
    }
  };

  useEffect(() => {
    fetchClasses();
  }, []);

  return (
    <main className="ml-0 md:ml-72 p-6 min-h-screen bg-sky-50 dark:bg-gray-950">
      <h1 className="text-3xl font-bold text-emerald-700 dark:text-emerald-200 mb-6 flex items-center gap-2">
        <LayoutDashboard className="w-7 h-7" />
        Manage Classes
      </h1>

      <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-xl shadow p-4">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          <thead className="text-xs uppercase bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200">
            <tr>
              <th className="px-4 py-2">Title</th>
              <th className="px-4 py-2">Subject</th>
              <th className="px-4 py-2">Description</th>
              <th className="px-4 py-2">Created By</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {classes.map((cls) => (
              <tr key={cls._id} className="border-b border-gray-200 dark:border-gray-700">
                <td className="px-4 py-2">{cls.title}</td>
                <td className="px-4 py-2">{cls.subject}</td>
                <td className="px-4 py-2">{cls.description}</td>
                <td className="px-4 py-2">
                  {cls.createdBy.name} <br />
                  <span className="text-xs text-gray-500">{cls.createdBy.email}</span>
                </td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => handleDelete(cls._id)}
                    className="text-red-600 hover:text-red-800 dark:hover:text-red-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
