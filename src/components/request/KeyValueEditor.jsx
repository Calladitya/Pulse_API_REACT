import { createKeyValueRow } from "../../utils/requestUtils";

function KeyValueEditor({
  rows,
  setRows,
  keyPlaceholder,
  valuePlaceholder,
  emptyMessage,
}) {
  const updateRow = (id, field, value) => {
    setRows((currentRows) =>
      currentRows.map((row) =>
        row.id === id ? { ...row, [field]: value } : row,
      ),
    );
  };

  const removeRow = (id) => {
    setRows((currentRows) =>
      currentRows.filter((row) => row.id !== id),
    );
  };

  return (
    <div>
      {rows.length === 0 ? (
        <p className="mb-3 text-sm text-slate-500">{emptyMessage}</p>
      ) : (
        <div className="space-y-2">
          {rows.map((row) => (
            <div
              key={row.id}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-2 sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)_auto]"
            >
              <input
                type="checkbox"
                checked={row.enabled}
                onChange={(event) =>
                  updateRow(row.id, "enabled", event.target.checked)
                }
                aria-label="Enable row"
                className="h-4 w-4 accent-cyan-400"
              />
              <input
                type="text"
                value={row.key}
                onChange={(event) =>
                  updateRow(row.id, "key", event.target.value)
                }
                placeholder={keyPlaceholder}
                className="min-h-10 min-w-0 rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20"
              />
              <input
                type="text"
                value={row.value}
                onChange={(event) =>
                  updateRow(row.id, "value", event.target.value)
                }
                placeholder={valuePlaceholder}
                className="col-start-2 min-h-10 min-w-0 rounded-md border border-slate-700 bg-slate-950 px-3 text-sm text-slate-100 placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/20 sm:col-auto"
              />
              <button
                type="button"
                onClick={() => removeRow(row.id)}
                className="col-start-2 justify-self-start rounded-md border border-slate-700 px-3 py-2 text-xs text-rose-300 hover:border-rose-500/50 hover:bg-rose-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 sm:col-auto"
                aria-label={`Remove ${keyPlaceholder}`}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={() =>
          setRows((currentRows) => [...currentRows, createKeyValueRow()])
        }
        className="mt-3 rounded-md border border-slate-700 px-3 py-2 text-sm text-slate-300 hover:border-slate-500 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
      >
        Add
      </button>
    </div>
  );
}

export default KeyValueEditor;