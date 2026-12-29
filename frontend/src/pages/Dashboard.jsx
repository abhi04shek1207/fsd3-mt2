import {
  Files,
  Search,
  MapPinCheck,
  Clock3,
  CircleCheck,
  ArrowRight,
  GraduationCap,
} from "lucide-react";
import { dashboard } from "../services/dashboard.service";
import { useLoad } from "../services/item.service";
import ItemList, { Loading } from "../components/ItemList";
const cards = [
  ["Total reports", "totalReports", Files, ""],
  ["Lost items", "lostItems", Search, "Lost"],
  ["Found items", "foundItems", MapPinCheck, "Found"],
  ["Open reports", "openReports", Clock3, "Open"],
  ["Returned", "returnedItems", CircleCheck, "Returned"],
];
export default function Dashboard() {
  const state = useLoad(dashboard);
  const [stats, rows] = state.data || [];
  return (
    <>
      <section className="hero">
        <strong>
          <GraduationCap /> ABES ENGINEERING COLLEGE
        </strong>
        <h1>Campus lost &amp; found</h1>
        <p>Lost something? Found something? Help it get back home.</p>
        <a className="btn" href="#browse">
          Browse items <ArrowRight />
        </a>
        <img alt="" src="/campus.svg" />
      </section>
      <section className="stats">
        {cards.map(([label, key, Icon, type]) => (
          <a key={key} href={"#browse/" + type}>
            <i>
              <Icon />
            </i>
            <div>
              {label}
              <b>{stats?.[key] ?? "—"}</b>
            </div>
          </a>
        ))}
      </section>
      <section className="panel">
        <div className="heading">
          <h2>Recent reports</h2>
          <a href="#browse">
            View all <ArrowRight />
          </a>
        </div>
        {rows ? <ItemList rows={rows.slice(0, 5)} /> : <Loading {...state} />}
      </section>
    </>
  );
}
