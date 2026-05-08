'use client';

import StatCard from '@/components/StatCard';
import QuickLink from '@/components/QuickLink'
import {
  Users,  
  GraduationCap,
  Settings,
  LayoutDashboard,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { useEffect, useState } from 'react';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalTeachers: 0,
    totalStudents: 0,
    totalAdmins: 0,
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/admin/stats');
        const data = await res.json();
        if (res.ok) {
          setStats(data);
        } else {
          console.error('Error fetching stats:', data.error);
        }
      } catch (err) {
        console.error('Error:', err);
      }
    };

    fetchStats();
  }, []);

  return (
    <main className="ml-0 md:ml-72 p-6 min-h-screen bg-sky-50 dark:bg-gray-950">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-emerald-700 dark:text-emerald-200 mb-1">
          Admin Dashboard
        </h1>
        <p className="text-sm text-emerald-500 dark:text-emerald-300">
          Monitor platform activity and manage resources.
        </p>
      </header>

      {/* Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        <StatCard
          title="Total Users"
          value={stats.totalUsers.toString()}
          icon={<Users className="w-6 h-6 text-white" />}
          bg="bg-gradient-to-r from-emerald-600 to-emerald-700"
        />
        <StatCard
          title="Total Students"
          value={stats.totalStudents.toString()}
          icon={<GraduationCap className="w-6 h-6 text-white" />}
          bg="bg-gradient-to-r from-emerald-700 to-emerald-800"
        />
        <StatCard
          title="Total Teachers"
          value={stats.totalTeachers.toString()}
          icon={<LayoutDashboard className="w-6 h-6 text-white" />}
          bg="bg-gradient-to-r from-sky-500 to-emerald-600"
        />
        <StatCard
          title="Admins"
          value={stats.totalAdmins.toString()}
          icon={<Settings className="w-6 h-6 text-white" />}
          bg="bg-gradient-to-r from-emerald-800 to-emerald-900"
        />
      </section>

      {/* Main Content Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6 col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-emerald-800 dark:text-white">Recent Activity</h2>
            <button className="text-sm text-emerald-600 hover:underline">View All</button>
          </div>
          <ul className="space-y-4">
            <ActivityItem label="New user registered" time="2 hours ago" />
            <ActivityItem label="Teacher added a new class" time="5 hours ago" />
            <ActivityItem label="System settings updated" time="1 day ago" />
          </ul>
        </div>

        {/* Quick Management */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-6">
          <h2 className="text-lg font-semibold text-emerald-800 dark:text-white mb-4">Quick Management</h2>
          <div className="space-y-3">
            <QuickLink label="Manage Users" href="/admin/users" />
            <QuickLink label="Manage Classes" href="/admin/classes" />
            <QuickLink label="System Settings" href="/admin/settings" />
          </div>
        </div>
      </section>
    </main>
  );
}


function ActivityItem({ label, time }: { label: string; time: string }) {
  return (
    <li className="flex items-center justify-between text-sm text-gray-700 dark:text-gray-300">
      <span>{label}</span>
      <span className="text-xs text-gray-400">{time}</span>
    </li>
  );
}

