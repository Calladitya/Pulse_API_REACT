import { useState } from "react";

function ResponseHeaders({ headers, loading }) {
  const [copyMessage, setCopyMessage] = useState("");
  const headerEntries = Object.entries(headers);

  const copyHeaders = async () => {
    try {
      await navigator.clipboard.writeText(
        headerEntries.map(([name, value]) => `${name}: ${value}`).join("\n"),
      );
      setCopyMessage("Copied response headers.");
    } catch {
      setCopyMessage("Clipboard access is unavailable in this browser context.");
    }
  };

  if (loading) {
    return <p className="text-sm text-slate-500">Waiting for response headers...</p>;
  }

  if (headerEntries.length === 0) {
    return (
      <p className="rounded-lg bg-slate-950 p-4 text-sm text-slate-400">
        No response headers are available.
      </p>
    );
  }

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-slate-200">Response headers</h3>
        <button
          type="button"
          onClick={copyHeaders}
          className="rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          Copy headers
        </button>
      </div>
      <dl className="divide-y divide-slate-800">
        {headerEntries.map(([name, value]) => (
          <div
            key={name}
            className="grid gap-1 py-2 sm:grid-cols-[minmax(10rem,1fr)_2fr] sm:gap-4"
          >
            <dt className="break-all font-mono text-xs font-semibold text-slate-300">
              {name}
            </dt>
            <dd className="break-all font-mono text-xs text-slate-400">
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-slate-500" aria-live="polite">
        {copyMessage}
      </p>
      <p className="mt-3 text-xs leading-5 text-slate-500">
        Browsers expose only permitted response headers. For cross-origin
        requests, the server must list additional headers in
        Access-Control-Expose-Headers. Set-Cookie is never readable here.
      </p>
    </div>
  );
}

export default ResponseHeaders;
