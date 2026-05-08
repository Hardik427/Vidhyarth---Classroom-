/* app/teacher/layout.tsx */
import AdminSidebar from '@/components/AdminSidebar';

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-sky-50 dark:bg-slate-900 flex">
      <AdminSidebar />
      {/* push content right of the sticky sidebar */}
      <main className="flex-1 p-0 md:p-6">{children}</main>
    </div>
  );
}
