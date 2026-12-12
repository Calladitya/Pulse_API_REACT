function formatSize(bytes) {
  if (bytes === null || bytes === undefined) {
    return "Unknown size";
  }

  if (bytes < 1024) {
    return `${bytes} B`;
  }

  return `${(bytes / 1024).toFixed(2)} KB`;
}

function ResponseMeta({ response, requestInfo, loading }) {
  const method = response?.method ?? requestInfo?.method;
  const url = response?.url ?? requestInfo?.url;
  const status = response?.status;
  const statusText = response?.statusText;
  const responseTime = response?.responseTime;
  const responseSize = response?.responseSize;

  if (!method && !url && !response) {
    return null;
  }

  const statusStyle =
    status === null || status === undefined
      ? "bg-gray-100 text-gray-700"
      : status >= 200 && status < 300
        ? "bg-green-100 text-green-800"
        : status < 400
          ? "bg-amber-100 text-amber-800"
          : "bg-red-100 text-red-800";

  return (
    <section
      aria-label="Response overview"
      className="mb-4 rounded-xl border border-slate-800 bg-slate-900 p-4"
    >
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded bg-slate-800 px-2 py-1 text-xs font-semibold text-slate-300">
          {method || "REQUEST"}
        </span>
        <span
          className={`rounded px-2 py-1 text-sm font-semibold ${statusStyle}`}
          aria-live="polite"
        >
          {loading
            ? "Sending..."
            : status === null || status === undefined
              ? "No HTTP response"
              : `${status} ${statusText || ""}`.trim()}
        </span>
        {responseTime !== null && responseTime !== undefined && (
          <span className="text-sm text-slate-400">{responseTime} ms</span>
        )}
        {response && !response.error && (
          <span className="text-sm text-slate-400">
            {formatSize(responseSize)}
          </span>
        )}
      </div>
      {url && (
        <p className="break-all font-mono text-xs text-slate-400" title={url}>
          {url}
        </p>
      )}
    </section>
  );
}

export default ResponseMeta;
