import { useState } from "react";

const JSON_TOKEN_PATTERN =
  /("(?:\\.|[^"\\])*"(?=\s*:)|"(?:\\.|[^"\\])*"|true|false|null|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|[{}\x5B\x5D,:])/g;

function highlightJson(jsonText) {
  const segments = [];
  let lastIndex = 0;
  let match;

  while ((match = JSON_TOKEN_PATTERN.exec(jsonText)) !== null) {
    if (match.index > lastIndex) {
      segments.push(jsonText.slice(lastIndex, match.index));
    }

    const token = match[0];
    let tokenClass = "text-purple-300";

    if (token.startsWith('"')) {
      const isKey = /^\s*:/.test(jsonText.slice(match.index + token.length));
      tokenClass = isKey ? "text-sky-300" : "text-emerald-300";
    } else if (token === "true" || token === "false") {
      tokenClass = "text-amber-300";
    } else if (token === "null") {
      tokenClass = "text-pink-300";
    } else if (/^-?\d/.test(token)) {
      tokenClass = "text-orange-300";
    }

    segments.push(
      <span className={tokenClass} key={`${match.index}-${token}`}>
        {token}
      </span>,
    );
    lastIndex = JSON_TOKEN_PATTERN.lastIndex;
  }

  if (lastIndex < jsonText.length) {
    segments.push(jsonText.slice(lastIndex));
  }

  return segments;
}

function ResponseBody({ loading, response, error }) {
  const [view, setView] = useState("pretty");
  const [copyMessage, setCopyMessage] = useState("");

  const rawBody = response?.rawBody ?? "";
  const hasBody = rawBody.length > 0;
  const isJson = Boolean(response?.isJson);
  const jsonValid = response?.jsonValid !== false;
  const prettyText =
    isJson && jsonValid && hasBody
      ? JSON.stringify(response.body, null, 2)
      : rawBody;

  const copyResponse = async () => {
    try {
      await navigator.clipboard.writeText(rawBody);
      setCopyMessage("Copied response.");
    } catch {
      setCopyMessage("Clipboard access is unavailable in this browser context.");
    }
  };

  if (loading) {
    return (
      <div className="rounded-lg border border-slate-700 bg-slate-950 p-6 text-sm text-slate-400">
        Sending request and waiting for response...
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="rounded-lg border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200"
      >
        {error}
      </div>
    );
  }

  if (!response) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 bg-slate-950/60 p-8 text-center text-sm text-slate-400">
        Send a request to inspect its response.
      </div>
    );
  }

  if (!hasBody) {
    return (
      <div className="rounded-lg border border-dashed border-slate-700 bg-slate-950/60 p-8 text-center text-sm text-slate-400">
        The server returned an empty response body.
      </div>
    );
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setView("pretty")}
            aria-pressed={view === "pretty"}
            className="rounded px-3 py-1.5 text-sm text-slate-400 hover:text-white aria-pressed:bg-slate-800 aria-pressed:font-medium aria-pressed:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Pretty
          </button>
          <button
            type="button"
            onClick={() => setView("raw")}
            aria-pressed={view === "raw"}
            className="rounded px-3 py-1.5 text-sm text-slate-400 hover:text-white aria-pressed:bg-slate-800 aria-pressed:font-medium aria-pressed:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Raw
          </button>
        </div>
        <button
          type="button"
          onClick={copyResponse}
          className="rounded-md border border-slate-700 px-3 py-1.5 text-sm text-slate-300 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
        >
          Copy response
        </button>
      </div>

      {isJson && !jsonValid && view === "pretty" && (
        <p className="mb-2 text-sm text-amber-300">
          The response is labeled or formatted as JSON, but it contains invalid
          JSON. Showing the original text.
          {response.parseError ? ` ${response.parseError}` : ""}
        </p>
      )}

      <pre className="max-h-[65vh] max-w-full overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-4 font-mono text-xs leading-6 text-slate-200 sm:text-sm">
        <code className="break-words">
          {view === "pretty" && isJson && jsonValid
            ? highlightJson(prettyText)
            : view === "pretty"
              ? prettyText
              : rawBody}
        </code>
      </pre>
      <p className="mt-2 min-h-5 text-xs text-slate-500" aria-live="polite">
        {copyMessage}
      </p>
    </div>
  );
}

export default ResponseBody;
