import { useState } from "react";
import ResponseBody from "./ResponseBody";
import ResponseHeaders from "./ResponseHeaders";

const TABS = ["Body", "Headers", "Cookies"];

function ResponseViewer({ loading, response, error }) {
  const [activeTab, setActiveTab] = useState("Body");
  const currentError = response?.error || error;
  const responseHeaders = response?.headers ?? {};

  return (
    <section className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      <div
        role="tablist"
        aria-label="Response details"
        className="flex border-b border-slate-800"
      >
        {TABS.map((tab) => (
          <button
            key={tab}
            id={`response-tab-${tab.toLowerCase()}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            aria-controls={`response-panel-${tab.toLowerCase()}`}
            onClick={() => setActiveTab(tab)}
            className={
              activeTab === tab
                ? "border-b-2 border-cyan-400 px-4 py-3 text-sm font-medium text-cyan-300"
                : "px-4 py-3 text-sm text-slate-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400"
            }
          >
            {tab}
          </button>
        ))}
      </div>

      <div
        id={`response-panel-${activeTab.toLowerCase()}`}
        role="tabpanel"
        aria-labelledby={`response-tab-${activeTab.toLowerCase()}`}
        className="p-4 sm:p-5"
      >
        {activeTab === "Body" && (
          <ResponseBody
            loading={loading}
            response={response}
            error={currentError}
          />
        )}

        {activeTab === "Headers" && (
          <ResponseHeaders headers={responseHeaders} loading={loading} />
        )}

        {activeTab === "Cookies" && (
          <div className="rounded-lg border border-slate-800 bg-slate-950 p-4 text-sm leading-6 text-slate-400">
            {loading
              ? "Cookies will be shown only if the browser exposes them."
              : "Fetch does not expose Set-Cookie response headers to JavaScript. HttpOnly cookies are not readable here."}
          </div>
        )}
      </div>
    </section>
  );
}

export default ResponseViewer;
