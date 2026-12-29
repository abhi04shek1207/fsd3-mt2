import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import BrowseItems from "./pages/BrowseItems";
import ReportItem from "./pages/ReportItem";
import ItemDetails from "./pages/ItemDetails";
export default function App() {
  const [demo, setDemo] = useState(false);
  useEffect(() => {
    fetch("/api/storage")
      .then((r) => r.json())
      .then((d) => setDemo(d.temporary))
      .catch(() => setDemo(true));
  }, []);
  const [hash, set] = useState(location.hash);
  useEffect(() => {
    function navigate() {
      set(location.hash);
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", navigate);
    return () => window.removeEventListener("hashchange", navigate);
  }, []);
  const [page, id] = hash.slice(1).split("/");
  return (
    <>
      <Navbar page={page} />
      {demo && (
        <aside className="demo">
          Demo mode · Use sample details only. Reports reset when the server
          restarts.
        </aside>
      )}
      <main key={hash}>
        {page === "browse" ? (
          <BrowseItems filter={id} />
        ) : page === "report" ? (
          <ReportItem />
        ) : page === "item" ? (
          <ItemDetails id={id} />
        ) : (
          <Dashboard />
        )}
      </main>
      <footer>
        Campus Loop <span>Abhishek Bhardwaj · 2500320100041</span>
      </footer>
    </>
  );
}
