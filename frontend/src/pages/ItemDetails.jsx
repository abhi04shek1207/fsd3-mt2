import { useState, useCallback } from "react";
import { items, useLoad } from "../services/item.service";
import { dateLabel, Loading } from "../components/ItemList";
import ItemForm from "../components/ItemForm";
import StatusBadge from "../components/StatusBadge";
export default function ItemDetails({ id }) {
  const state = useLoad(useCallback(() => items.get(id), [id]));
  const [edit, toggle] = useState(false);
  const [error, set] = useState("");
  const [busy, lock] = useState(false);
  if (!state.data) return <Loading {...state} />;
  const i = state.data;
  function refresh() {
    toggle(false);
    state.retry();
  }
  async function change(status) {
    if (!status && !confirm("Permanently delete this report?")) return;
    lock(true);
    set("");
    try {
      if (status) {
        await items.update(id, { status });
        refresh();
      } else {
        await items.remove(id);
        location.hash = "browse";
      }
    } catch (e) {
      set(e.message);
    } finally {
      lock(false);
    }
  }
  return (
    <section className="panel detail">
      <div className="heading">
        <a href="#browse">← Browse items</a>
        <button className="plain" disabled={busy} onClick={() => toggle(!edit)}>
          {edit ? "Cancel" : "Edit report"}
        </button>
      </div>
      {edit ? (
        <ItemForm item={i} onSave={refresh} />
      ) : (
        <>
          <h1>{i.itemName}</h1>
          <StatusBadge value={i.reportType} /> <StatusBadge value={i.status} />
          <p className="desc">{i.description}</p>
          <dl className="grid">
            {[
              ["Category", i.category],
              ["Location", i.location],
              ["Report date", dateLabel(i.reportDate)],
              ["Reported by", i.studentName],
              ["Roll number", i.rollNumber],
              [
                "Contact email",
                <a href={"mailto:" + i.contactEmail}>{i.contactEmail}</a>,
              ],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
          <div className="actions">
            {["Claimed", "Returned", "Open"]
              .filter((s) => s !== i.status)
              .map((s) => (
                <button key={s} disabled={busy} onClick={() => change(s)}>
                  {s === "Open" ? "Reopen" : "Mark as " + s}
                </button>
              ))}
            <button disabled={busy} className="danger" onClick={() => change()}>
              Delete report
            </button>
          </div>
          {error && <p role="alert">{error}</p>}
        </>
      )}
    </section>
  );
}
