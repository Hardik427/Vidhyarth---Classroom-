const DashboardCard = ({ title, value, growth, color }: { title: string; value: string | number; growth: string; color: string }) => (
  <div className={`bg-gradient-to-r ${color} text-white rounded-xl p-5 shadow py-12 `}>
    <h3 className="text-lg font-semibold">{title}</h3>
    <p className="text-3xl font-bold mt-1">{value}</p>
    <p className="text-sm mt-1">↑ {growth} growth</p>
  </div>
);

export default DashboardCard;