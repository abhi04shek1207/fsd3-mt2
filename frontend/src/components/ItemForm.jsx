import { useState } from "react";
import { categories, items } from "../services/item.service";
export default function ItemForm({ item = {}, onSave }) {
  const [error, set] = useState("");
  const [busy, lock] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget));
    lock(true);
    set("");
    try {
      if (item._id) onSave(await items.update(item._id, body));
      else location.hash = "item/" + (await items.create(body))._id;
    } catch (err) {
      set(err.message);
      lock(false);
    }
  }
  function field(key, label, maxLength, type = "text") {
    return (
      <label>
        {label}
        <input
          name={key}
          type={type}
          defaultValue={item[key]}
          maxLength={maxLength}
          required
          pattern={key === "rollNumber" ? "[A-Za-z0-9_\\-]+" : undefined}
        />
      </label>
    );
  }
  return (
    <form onSubmit={submit}>
      <div className="grid">
        <label>
          Report type
          <select name="reportType" defaultValue={item.reportType}>
            <option>Lost</option>
            <option>Found</option>
          </select>
        </label>
        <label>
          Category
          <select name="category" required defaultValue={item.category || ""}>
            <option disabled value="">
              Select category
            </option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        {field("itemName", "Item name", 90)}
        {field("location", "Campus location", 100)}
        <label className="wide">
          Description
          <textarea
            name="description"
            required
            maxLength={1000}
            rows="3"
            defaultValue={item.description}
            placeholder="Include colour, brand or identifying features."
          />
        </label>
        <label>
          Report date
          <input
            name="reportDate"
            type="date"
            required
            defaultValue={
              item.reportDate?.slice(0, 10) ||
              new Date().toLocaleDateString("sv-SE")
            }
          />
        </label>
        {field("studentName", "Student name", 80)}
        {field("rollNumber", "Roll number", 32)}
        {field("contactEmail", "Contact email", 254, "email")}
      </div>
      <p>
        Report details are public, including your contact information. Use
        sample data for demonstrations.
      </p>
      {error && <p role="alert">{error}</p>}
      <button disabled={busy}>
        {busy ? "Saving…" : item._id ? "Save changes" : "Submit report"}
      </button>
    </form>
  );
}
