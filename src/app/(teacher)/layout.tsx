/* app/teacher/layout.tsx */
import Sidebar from '@/components/SideBar';

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-sky-50 dark:bg-slate-900 flex">
      <Sidebar />
      {/* push content right of the sticky sidebar */}
      <main className="flex-1 ml-0 md:ml-64 p-0 md:p-6">{children}</main>
    </div>
  );
}
