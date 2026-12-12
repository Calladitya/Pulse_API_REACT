import { useState } from "react";
import KeyValueEditor from "./KeyValueEditor";
import BodyEditor from "./BodyEditor";
import AuthorizationEditor from "./AuthorizationEditor";

const TABS = ["Params", "Headers", "Body", "Authorization"];

function RequestConfiguration({
  method,
  params,
  setParams,
  headers,
  setHeaders,
  body,
  setBody,
  authorization,
  setAuthorization,
}) {
  const [activeTab, setActiveTab] = useState("Params");

  return (
    <div className="mt-5 w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
      <div
        className="flex flex-wrap border-b border-slate-800"
        role="tablist"
        aria-label="Request configuration"
      >
        {TABS.map((tab) => (
          <button
            key={tab}
            type="button"
            role="tab"
            aria-selected={activeTab === tab}
            onClick={() => setActiveTab(tab)}
            className={
              activeTab === tab
                ? "flex-1 whitespace-nowrap border-b-2 border-cyan-400 px-3 py-3 text-sm font-medium text-cyan-300 sm:px-4"
                : "flex-1 whitespace-nowrap px-3 py-3 text-sm text-slate-400 hover:text-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400 sm:px-4"
            }
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="min-h-48 p-4 sm:p-5" role="tabpanel">
        {activeTab === "Params" && (
          <KeyValueEditor
            rows={params}
            setRows={setParams}
            keyPlaceholder="Parameter key"
            valuePlaceholder="Parameter value"
            emptyMessage="No query parameters configured."
          />
        )}

        {activeTab === "Headers" && (
          <KeyValueEditor
            rows={headers}
            setRows={setHeaders}
            keyPlaceholder="Header name"
            valuePlaceholder="Header value"
            emptyMessage="No custom headers configured."
          />
        )}

        {activeTab === "Body" && (
          <BodyEditor method={method} body={body} setBody={setBody} />
        )}

        {activeTab === "Authorization" && (
          <AuthorizationEditor
            authorization={authorization}
            setAuthorization={setAuthorization}
          />
        )}
      </div>
    </div>
  );
}

export default RequestConfiguration;
