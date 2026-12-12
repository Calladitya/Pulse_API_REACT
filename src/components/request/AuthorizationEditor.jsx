function AuthorizationEditor({ authorization, setAuthorization }) {
  const updateAuthorization = (field, value) => {
    setAuthorization((current) => ({
      ...current,
      [field]: value,
    }));
  };

  return (
    <div className="space-y-4">
      <label className="block">
        <span className="mb-1 block text-sm font-medium text-slate-300">Auth type</span>
        <select
          value={authorization.type}
          onChange={(event) =>
            setAuthorization({ type: event.target.value })
          }
          className="min-h-10 rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
        >
          <option value="none">No Auth</option>
          <option value="bearer">Bearer Token</option>
          <option value="basic">Basic Auth</option>
        </select>
      </label>

      {authorization.type === "bearer" && (
        <label className="block">
          <span className="mb-1 block text-sm font-medium text-slate-300">Token</span>
          <input
            type="password"
            value={authorization.token || ""}
            onChange={(event) => updateAuthorization("token", event.target.value)}
            placeholder="Bearer token"
            className="min-h-10 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
            autoComplete="off"
          />
        </label>
      )}

      {authorization.type === "basic" && (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-300">Username</span>
            <input
              type="text"
              value={authorization.username || ""}
              onChange={(event) =>
                updateAuthorization("username", event.target.value)
              }
              className="min-h-10 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
              autoComplete="off"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-300">Password</span>
            <input
              type="password"
              value={authorization.password || ""}
              onChange={(event) =>
                updateAuthorization("password", event.target.value)
              }
              className="min-h-10 w-full rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
              autoComplete="new-password"
            />
          </label>
        </div>
      )}
    </div>
  );
}

export default AuthorizationEditor;
