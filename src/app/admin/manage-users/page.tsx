'use client';

import { useEffect, useState } from 'react';
import { Users, Trash2 } from 'lucide-react';

interface User {
  _id: string;
  name: string;
  email: string;
  role: 'student' | 'teacher' | 'admin';
}

interface GroupedUsers {
  students: User[];
  teachers: User[];
  admins: User[];
}

export default function ManageUsersPage() {
  const [users, setUsers] = useState<GroupedUsers>({
    students: [],
    teachers: [],
    admins: [],
  });

  const fetchUsers = () => {
    fetch('/api/admin/users')
      .then(res => res.json())
      .then(setUsers)
      .catch(err => console.error('Failed to load users:', err));
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (userId: string) => {
    const confirmed = confirm('Are you sure you want to delete this user?');
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/user/delete/${userId}`, {
        method: 'DELETE',
      });
      const data = await res.json();

      if (!res.ok) {
        alert(data.error || 'Failed to delete user');
        return;
      }

      alert('User deleted successfully');
      fetchUsers(); // Refresh the list
    } catch (error) {
      console.error('Delete failed:', error);
      alert('Something went wrong');
    }
  };

  const renderTable = (title: string, usersList: User[], showDelete = true) => (
    <div className="mb-8">
      <h2 className="text-xl font-semibold text-emerald-700 dark:text-emerald-300 mb-2">{title}</h2>
      <div className="overflow-x-auto bg-white dark:bg-gray-900 rounded-xl shadow p-4">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          <thead className="text-xs uppercase bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200">
            <tr>
              <th className="px-4 py-2">Name</th>
              <th className="px-4 py-2">Email</th>
              <th className="px-4 py-2">Role</th>
              {showDelete && <th className="px-4 py-2">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {usersList.map((user) => (
              <tr key={user._id} className="border-b border-gray-200 dark:border-gray-700">
                <td className="px-4 py-2">{user.name}</td>
                <td className="px-4 py-2">{user.email}</td>
                <td className="px-4 py-2 capitalize">{user.role}</td>
                {showDelete && (
                  <td className="px-4 py-2">
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="text-red-600 hover:text-red-800 dark:hover:text-red-400"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <main className="ml-0 md:ml-72 p-6 min-h-screen bg-sky-50 dark:bg-gray-950">
      <h1 className="text-3xl font-bold text-emerald-700 dark:text-emerald-200 mb-6">
        <Users className="inline-block w-7 h-7 mr-2" />
        Manage Users
      </h1>

      {renderTable('Teachers', users.teachers)}
      {renderTable('Students', users.students)}
      {renderTable('Admins', users.admins, false)}
    </main>
  );
}
