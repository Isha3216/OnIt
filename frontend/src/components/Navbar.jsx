import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();
  const linkClass = (path) =>
    `text-sm pb-1 ${
      pathname === path
        ? "font-bold text-slate-900 border-b-2 border-slate-900"
        : "text-slate-600 hover:text-slate-900"
    }`;

  return (
    <header className="bg-white border-b border-slate-300 px-8 h-[72px] flex items-center justify-between">
      <Link to="/" className="text-xl font-bold text-slate-900">
        OnIt.
      </Link>
      <nav className="flex items-center gap-8">
        <Link to="/" className={linkClass("/")}>Home</Link>
        <Link to="/dashboard" className={linkClass("/dashboard")}>Dashboard</Link>
        <Link to="/notes" className={linkClass("/notes")}>Notes</Link>
      </nav>
      <Link
        to="/settings"
        className="text-sm border border-slate-400 px-4 py-1.5 text-slate-900 hover:bg-slate-100"
      >
        Settings
      </Link>
    </header>
  );
}