export default function Card({ num, title, description }) {
  return (
    <div className="bg-white border border-slate-300 p-6">
      <p className="text-xs font-bold text-slate-400">{num}</p>
      <h2 className="text-lg font-bold text-slate-900 mt-2">{title}</h2>
      <p className="text-sm text-slate-600 mt-2">{description}</p>
    </div>
  );
}