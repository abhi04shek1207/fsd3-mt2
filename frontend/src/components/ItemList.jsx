import {
  Laptop,
  Backpack,
  BookOpen,
  Contact,
  Watch,
  Package,
  ChevronRight,
  Inbox,
} from "lucide-react";
import StatusBadge from "./StatusBadge";
import { categories } from "../services/item.service";
export const dateLabel = (d) =>
  new Date(d).toLocaleDateString("en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
export function Loading({ error, retry }) {
  return (
    <div className="empty" role="status">
      {error ? (
        <>
          {error}
          <button onClick={retry}>Try again</button>
        </>
      ) : (
        "Loading reports…"
      )}
    </div>
  );
}
export default function ItemList({ rows, filtered = false }) {
  if (!rows.length)
    return (
      <div className="empty">
        <Inbox />
        <b>{filtered ? "No matching reports" : "No reports yet"}</b>
        {filtered ? (
          "Try another name or clear your filters."
        ) : (
          <a href="#report">Be the first to report an item →</a>
        )}
      </div>
    );
  return (
    <div>
      <div className="row labels">
        <span>Item</span>
        <span>Type</span>
        <span>Location</span>
        <span>Report date</span>
        <span>Status</span>
      </div>
      {rows.map((i) => {
        const Icon =
          [Laptop, Contact, BookOpen, Backpack, Watch, Package][
            categories.indexOf(i.category)
          ] || Package;
        return (
          <a key={i._id} href={"#item/" + i._id} className="row">
            <div className="identity">
              <i>
                <Icon />
              </i>
              <div>
                <b>{i.itemName}</b>
                <small>{i.category}</small>
              </div>
            </div>
            <StatusBadge value={i.reportType} />
            <span>{i.location}</span>
            <span>{dateLabel(i.reportDate)}</span>
            <StatusBadge value={i.status} />
            <ChevronRight />
          </a>
        );
      })}
    </div>
  );
}
