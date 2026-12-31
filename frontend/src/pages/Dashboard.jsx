import StatCard from "../components/StatCard";
import TaskItem from "../components/TaskItem";
import QuickAICommand from "../components/QuickAICommand";

export default function Dashboard() {
  return (
    <div className="flex flex-col min-h-[calc(100vh-72px)] justify-between">
      <main className="max-w-6xl w-full mx-auto px-8 py-8">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Good morning, Alex.</h1>
            <p className="text-sm text-slate-600 mt-1">
              You have 3 tasks due today. Here's what's on your plate.
            </p>
          </div>
          <p className="text-sm font-semibold text-slate-900">Thursday, October 15</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <StatCard label="Tasks Due" value="3" subtext="Due today" />
          <StatCard label="Completed" value="8" subtext="Tasks finished this week" />
          <StatCard label="Notes Saved" value="12" subtext="Across all classes" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-white border border-slate-300 p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Today's Tasks</h2>
            <TaskItem title="Read chapter 4" course="Psychology 101" time="11:00 AM" />
            <TaskItem title="Finish problem set 08" course="Calculus II" time="3:00 PM" />
            <TaskItem title="Draft lab report outline" course="Biology Lab" time="6:00 PM" />
            <TaskItem title="Review lecture slides" course="World History" done />
          </div>

          <div className="space-y-6">
            <div className="bg-white border border-slate-300 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-3">Recent AI Activity</h2>
              <ul className="space-y-3 text-sm text-slate-700">
                <li>01 · Summarized lecture notes</li>
                <li>02 · Made a review checklist</li>
                <li>03 · Organized assignment deadlines</li>
              </ul>
            </div>
            <div className="bg-white border border-slate-300 p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-2">Weekly Progress</h2>
              <p className="text-xs text-slate-600 mb-2">8 of 12 tasks complete (67%)</p>
              <div className="w-full h-2.5 bg-slate-200">
                <div className="h-2.5 bg-slate-900 w-2/3" />
              </div>
            </div>
          </div>
        </div>
      </main>
      <QuickAICommand />
    </div>
  );
}