import { Infinity, LayoutDashboard, Layers, Plus } from "lucide-react";
export default function Navbar({ page }) {
  return (
    <header>
      <nav>
        <a className="brand" href="#">
          <Infinity />
          Campus Loop
        </a>
        <div className="tabs">
          <a className={!page ? "active" : ""} href="#">
            <LayoutDashboard />
            Dashboard
          </a>
          <a
            className={["browse", "item"].includes(page) ? "active" : ""}
            href="#browse"
          >
            <Layers />
            Browse items
          </a>
        </div>
        <a className="btn" href="#report">
          <Plus />
          Report item
        </a>
      </nav>
    </header>
  );
}
