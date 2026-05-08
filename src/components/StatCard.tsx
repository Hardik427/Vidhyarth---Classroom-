export default function StatCard({ title, value, icon, bg }: { title: string; value: string; icon: React.ReactNode; bg: string }) {
  return (
    <div className={`rounded-2xl p-5 text-white shadow-xl flex items-center justify-between ${bg}`}>
      <div>
        <h3 className="text-sm font-medium opacity-80">{title}</h3>
        <p className="text-2xl font-bold mt-1">{value}</p>
      </div>
      <div className="p-3 bg-white/10 rounded-full">{icon}</div>
    </div>
  );
}
