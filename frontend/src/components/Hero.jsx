import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="grid md:grid-cols-2 gap-10 items-center">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
          The OnIt Workspace
        </p>
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mt-3 leading-tight">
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
      <div className="bg-slate-200 border border-slate-300 h-64 md:h-72 flex items-center justify-center text-slate-500 text-sm">
        Workspace Preview
      </div>
    </section>
  );
}