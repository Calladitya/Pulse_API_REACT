
function UrlBar({
  method,
  setMethod,
  url,
  setUrl,
  isLoading,
  onSend,
}) {
  const methodColors = {
    GET: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
    POST: "border-amber-500/40 bg-amber-500/10 text-amber-300",
    PUT: "border-sky-500/40 bg-sky-500/10 text-sky-300",
    PATCH: "border-violet-500/40 bg-violet-500/10 text-violet-300",
    DELETE: "border-rose-500/40 bg-rose-500/10 text-rose-300",
  };

  return (
    <div className="flex w-full flex-wrap items-stretch gap-2 rounded-xl border border-slate-800 bg-slate-900 p-2 shadow-lg shadow-black/10 sm:flex-nowrap">
      <select
        value={method}
        onChange={(e) => setMethod(e.target.value)}
        className={`min-h-11 cursor-pointer rounded-lg border px-3 text-sm font-bold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-cyan-400 ${methodColors[method]}`}
        aria-label="HTTP method"
      >
        <option value="GET">GET</option>
        <option value="POST">POST</option>
        <option value="PUT">PUT</option>
        <option value="DELETE">DELETE</option>
        <option value="PATCH">PATCH</option>
      </select>

      <input
        type="text"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="Enter URL"
        aria-label="Request URL"
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            onSend();
          }
        }}
        className="min-h-11 min-w-0 flex-1 rounded-lg border border-transparent bg-slate-950 px-4 font-mono text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 sm:min-w-64"
      />
      <button
        type="button"
        disabled={isLoading}
        onClick={onSend}
        className="min-h-11 rounded-lg bg-cyan-400 px-5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
       >
       {isLoading ? "Sending..." : "Send"}
      </button>
    </div>
  );
}

export default UrlBar;
