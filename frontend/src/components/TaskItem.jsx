export default function TaskItem({ title, course, time, done }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-slate-200 last:border-0">
      <div className="flex items-center gap-3">
        <input type="checkbox" defaultChecked={done} className="w-4 h-4 accent-slate-900" />
        <div>
          <p className={`text-sm font-medium ${done ? "line-through text-slate-400" : "text-slate-900"}`}>
            {title}
          </p>
          <p className="text-xs text-slate-500">{course}</p>
        </div>
      </div>
      <span className="text-xs text-slate-600">{done ? "Done" : time}</span>
    </div>
  );
}