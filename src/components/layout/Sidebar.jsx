function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-800 bg-slate-950 lg:flex">
      <div className="flex h-16 items-center gap-3 border-b border-slate-800 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400 font-bold text-slate-950">
          P
        </div>
        <div>
          <p className="font-semibold tracking-tight text-white">PulseAPI</p>
          <p className="text-xs text-slate-500">API testing workspace</p>
        </div>
      </div>

      <nav aria-label="Workspace navigation" className="flex-1 space-y-7 px-3 py-6">
        <div>
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Workspace
          </p>
          <a
            href="#request-builder"
            aria-current="page"
            className="flex items-center gap-3 rounded-md bg-slate-800 px-3 py-2.5 text-sm font-medium text-white outline-none ring-cyan-400 transition-colors hover:bg-slate-800 focus-visible:ring-2"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4 text-cyan-300" aria-hidden="true">
              <path d="M3 5h14M3 10h14M3 15h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
            Request builder
          </a>
        </div>

        <div>
          <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
            Organize
          </p>
          <div className="space-y-1">
            <div className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm text-slate-400" aria-disabled="true">
              <span className="flex items-center gap-3">
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                  <path d="M3 5.5h5l1.5 2H17v8H3v-10Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
                </svg>
                Collections
              </span>
              <span className="text-[10px] text-slate-600">Later</span>
            </div>
            <div className="flex items-center justify-between rounded-md px-3 py-2.5 text-sm text-slate-400" aria-disabled="true">
              <span className="flex items-center gap-3">
                <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                  <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M10 6v4l2.5 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                History
              </span>
              <span className="text-[10px] text-slate-600">Later</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="border-t border-slate-800 p-4">
        <label htmlFor="environment-select" className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          Environment
        </label>
        <select
          id="environment-select"
          disabled
          className="w-full cursor-not-allowed rounded-md border border-slate-800 bg-slate-900 px-3 py-2 text-sm text-slate-500 disabled:opacity-80"
        >
          <option>No environments yet</option>
        </select>
        <div className="mt-4 flex items-center justify-between px-1 text-sm text-slate-400" aria-disabled="true">
          <span className="flex items-center gap-3">
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <circle cx="10" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
              <path d="m8.8 2.8.4-1h1.6l.4 1 1.4.6 1-.4 1.1 1.1-.4 1 .6 1.4 1 .4v1.6l-1 .4-.6 1.4.4 1-1.1 1.1-1-.4-1.4.6-.4 1H9.2l-.4-1-1.4-.6-1 .4-1.1-1.1.4-1-.6-1.4-1-.4V7.3l1-.4.6-1.4-.4-1 1.1-1.1 1 .4 1.4-.6Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
            </svg>
            Settings
          </span>
          <span className="text-[10px] text-slate-600">Later</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;