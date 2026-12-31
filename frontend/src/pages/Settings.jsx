export default function Settings() {
  return (
    <main className="max-w-4xl mx-auto px-8 py-8 space-y-6">
      <h1 className="text-3xl font-bold text-slate-900">Settings.</h1>
      <div className="bg-white border border-slate-300 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-4">Profile</h2>
        <div className="grid md:grid-cols-2 gap-4">
          <input className="border border-slate-400 px-3 py-2 text-sm" defaultValue="Alex" />
          <input className="border border-slate-400 px-3 py-2 text-sm" defaultValue="alex@university.edu" />
        </div>
      </div>
      <div className="bg-white border border-slate-300 p-6">
        <h2 className="text-lg font-bold text-slate-900 mb-3">AI Preferences</h2>
        <label className="flex items-center gap-3 text-sm text-slate-700">
          <input type="checkbox" defaultChecked className="accent-slate-900" />
          Confirm before AI executes actions
        </label>
      </div>
    </main>
  );
}