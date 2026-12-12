function Header({ loading }) {
  return (
    <header className="flex min-h-16 items-center justify-between border-b border-slate-800 bg-slate-950/80 px-4 sm:px-6">
      <div className="flex items-center gap-2">
        <span className="flex h-8 w-8 items-center justify-center rounded-md bg-cyan-400 text-sm font-bold text-slate-950 lg:hidden">
          P
        </span>
        <div>
        <p className="text-sm font-medium text-slate-100">API Workspace</p>
        <p className="text-xs text-slate-500">Request builder</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs text-slate-400" aria-live="polite">
        <span
          className={`h-2 w-2 rounded-full ${loading ? "bg-amber-400" : "bg-emerald-400"}`}
          aria-hidden="true"
        />
        {loading ? "Request in progress" : "Ready"}
      </div>
    </header>
  );
}

export default Header;