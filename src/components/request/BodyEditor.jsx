function BodyEditor({ method, body, setBody }) {
  const canSendBody = ["POST", "PUT", "PATCH", "DELETE"].includes(method);
  let validationMessage = null;

  if (body.trim()) {
    try {
      JSON.parse(body);
      validationMessage = "Valid JSON";
    } catch (error) {
      validationMessage = `Invalid JSON: ${error.message}`;
    }
  }

  if (!canSendBody) {
    return (
      <div className="rounded-md border border-slate-700 bg-slate-950 p-4 text-sm text-slate-400">
        This method does not send a request body. Use POST, PUT, PATCH, or DELETE.
      </div>
    );
  }

  return (
    <div>
      <textarea
        value={body}
        onChange={(event) => setBody(event.target.value)}
        placeholder={'{\n  "name": "PulseAPI"\n}'}
        spellCheck="false"
        className="min-h-52 w-full resize-y rounded-lg border border-slate-700 bg-slate-950 p-3 font-mono text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
        aria-label="JSON request body"
      />
      {validationMessage && (
        <p
          className={
            validationMessage.startsWith("Valid")
              ? "mt-2 text-sm text-emerald-300"
              : "mt-2 text-sm text-rose-300"
          }
          role={validationMessage.startsWith("Valid") ? undefined : "alert"}
        >
          {validationMessage}
        </p>
      )}
    </div>
  );
}

export default BodyEditor;