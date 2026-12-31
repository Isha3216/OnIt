import QuickAICommand from "../components/QuickAICommand";

export default function TasksNotes() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-72px)] justify-between">
      <main className="max-w-6xl w-full mx-auto px-8 py-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Tasks &amp; Notes.</h1>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-300 p-5">
            <p className="text-xs font-bold text-slate-500 mb-3">CLASSES</p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="font-bold text-slate-900">Psychology 101</li>
              <li>Calculus II</li>
              <li>Biology Lab</li>
              <li>World History</li>
            </ul>
          </div>
          <div className="md:col-span-2 bg-white border border-slate-300 p-6">
            <h2 className="text-xl font-bold text-slate-900">Read chapter 4</h2>
            <p className="text-xs text-slate-500 mt-1">Psychology 101 · Due today at 11:00 AM</p>
            <div className="mt-4 p-4 bg-slate-50 border border-slate-200 text-sm text-slate-700">
              Lecture notes and study checklist placeholder.
            </div>
          </div>
        </div>
      </main>
      <QuickAICommand />
    </div>
  );
}