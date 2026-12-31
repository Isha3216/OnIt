import { Link } from "react-router-dom";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-8 py-16">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            The OnIt Workspace
          </p>
          <h1 className="text-5xl font-bold text-slate-900 mt-3 leading-tight">
            Stay on top of student life.
          </h1>
          <p className="text-slate-600 mt-4">
            Plan your assignments, make sense of class notes, and track what you finished—all in one AI workspace.
          </p>
          <Link
            to="/dashboard"
            className="inline-block mt-6 bg-slate-900 text-white text-sm font-semibold px-6 py-3 hover:bg-slate-800"
          >
            Go to Dashboard
          </Link>
        </div>
        <div className="bg-slate-200 border border-slate-300 h-72 flex items-center justify-center text-slate-500 text-sm">
          Workspace Preview
        </div>
      </div>

      <section className="grid md:grid-cols-3 gap-6 mt-16">
        {[
          ["01", "Task Board", "Organize assignments by class and due date."],
          ["02", "Smart Notes", "Turn class notes into quick review summaries."],
          ["03", "Weekly Insights", "See what you finished and what's left."],
        ].map(([num, title, desc]) => (
          <div key={num} className="bg-white border border-slate-300 p-6">
            <p className="text-xs font-bold text-slate-400">{num}</p>
            <h2 className="text-lg font-bold text-slate-900 mt-2">{title}</h2>
            <p className="text-sm text-slate-600 mt-2">{desc}</p>
          </div>
        ))}
      </section>
    </main>
  );
}