import { useState } from "react";
import { categories, items, useLoad } from "../services/item.service";
import ItemList, { Loading } from "../components/ItemList";
export default function BrowseItems({ filter }) {
  const state = useLoad(items.list);
  const [query, set] = useState("");
  const [filters, change] = useState({
    reportType: ["Lost", "Found"].includes(filter) ? filter : "",
    category: "",
    status: ["Open", "Returned"].includes(filter) ? filter : "",
  });
  const rows = state.data?.filter(
    (i) =>
      i.itemName.toLowerCase().includes(query.trim().toLowerCase()) &&
      Object.entries(filters).every(([k, v]) => !v || i[k] === v),
  );
  return (
    <>
      <h1>Browse items</h1>
      <div className="filters">
        <input
          type="search"
          aria-label="Search by item name"
          placeholder="Search by item name…"
          value={query}
          onChange={(e) => set(e.target.value)}
        />
        {[
          ["reportType", "types", ["Lost", "Found"]],
          ["category", "categories", categories],
          ["status", "statuses", ["Open", "Claimed", "Returned"]],
        ].map(([k, label, choices]) => (
          <select
            key={k}
            aria-label={k}
            value={filters[k]}
            onChange={(e) => change({ ...filters, [k]: e.target.value })}
          >
            <option value="">All {label}</option>
            {choices.map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        ))}
        <button
          className="plain"
          onClick={() => {
            set("");
            change({ reportType: "", category: "", status: "" });
          }}
        >
          Reset
        </button>
      </div>
      <section className="panel">
        <div className="heading">
          <h2>Reports {rows && "(" + rows.length + ")"}</h2>
        </div>
        {rows ? (
          <ItemList rows={rows} filtered={!!state.data.length} />
        ) : (
          <Loading {...state} />
        )}
      </section>
    </>
  );
}
