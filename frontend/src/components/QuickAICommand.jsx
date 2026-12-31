export default function QuickAICommand() {
  return (
    <div className="bg-white border-t border-slate-300 px-8 py-4">
      <div className="flex justify-between items-center mb-2">
        <p className="text-xs font-bold text-slate-900">Quick AI Command</p>
        <p className="text-xs text-slate-500">Ask about your tasks, classes, or notes.</p>
      </div>
      <div className="flex gap-3">
        <input
          type="text"
          placeholder='Try "What should I study first today?"'
          className="flex-1 border border-slate-400 px-3 py-2 text-sm focus:outline-none focus:border-slate-900"
        />
        <button className="bg-slate-900 text-white text-sm font-semibold px-6 py-2 hover:bg-slate-800">
          Send
        </button>
      </div>
    </div>
  );
}