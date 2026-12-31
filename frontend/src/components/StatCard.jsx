export default function StatCard({ label, value, subtext }) {
  return (
    <div className="bg-white border border-slate-300 p-5">
      <p className="text-xs font-semibold text-slate-600">{label}</p>
      <p className="text-3xl font-bold text-slate-900 mt-1">{value}</p>
      <p className="text-xs text-slate-500 mt-1">{subtext}</p>
    </div>
  );
}