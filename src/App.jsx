
import { useState } from "react";
import UrlBar from "./components/request/UrlBar";
import ResponseMeta from "./components/response/ResponseMeta";
import ResponseViewer from "./components/response/ResponseViewver";
import useRequestExecution from "./hooks/useRequestExecution";
import RequestConfiguration from "./components/request/RequestConfiguration";
import { createKeyValueRow } from "./utils/requestUtils";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

function App() {
  const [method, setMethod] = useState("GET");
  const [url, setUrl] = useState(
    "https://jsonplaceholder.typicode.com/todos/1"
  );
  const [params, setParams] = useState([createKeyValueRow()]);
  const [headers, setHeaders] = useState([createKeyValueRow()]);
  const [body, setBody] = useState("");
  const [authorization, setAuthorization] = useState({ type: "none" });
  const {
    executeRequest,
    loading,
    response,
    error,
    requestInfo,
  } = useRequestExecution();

  return (
    <div className="flex min-h-screen w-full bg-slate-950 text-slate-200">
      <Sidebar />
      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header loading={loading} />
        <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <section id="request-builder" className="mx-auto w-full max-w-5xl">
            <div className="mb-6">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-cyan-400">
                HTTP client
              </p>
              <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Request builder
              </h1>
              <p className="mt-1 text-sm text-slate-400">
                Configure and inspect an API request.
              </p>
            </div>

            <UrlBar
              method={method}
              setMethod={setMethod}
              url={url}
              setUrl={setUrl}
              isLoading={loading}
              onSend={() =>
                executeRequest({
                  url,
                  method,
                  params,
                  headers,
                  body,
                  authorization,
                })
              }
            />

            <RequestConfiguration
              method={method}
              params={params}
              setParams={setParams}
              headers={headers}
              setHeaders={setHeaders}
              body={body}
              setBody={setBody}
              authorization={authorization}
              setAuthorization={setAuthorization}
            />

            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-100">
                  Response
                </h2>
                <span className="text-xs text-slate-500">
                  {response || error ? "Latest request" : "No response yet"}
                </span>
              </div>
              <ResponseMeta
                response={response}
                requestInfo={requestInfo}
                loading={loading}
              />
              <ResponseViewer
                loading={loading}
                response={response}
                error={error}
              />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}

export default App;
