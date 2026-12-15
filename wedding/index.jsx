import { createRoot } from "react-dom/client";
import Guest from "./src/pages/Guest";
import Admin from "./src/pages/Admin";
import { Couple } from "./src/components/Gouache";
import { api } from "./src/services/api";
const query = new URLSearchParams(location.search);
const mode = query.get("mode");
const root = createRoot(document.getElementById("root"));
parent.rsvpActive ??= "sample-1";
api.list().then(() => parent.dispatchEvent(new Event("rsvp-ready")));
document.body.dataset.mode = mode;
if (mode === "cover" || mode === "layers") document.body.inert = true;
if (mode === "motion") {
  const show = (state) =>
    root.render(
      <div
        key={performance.now()}
        className="guest-site study"
        data-state={state}
      >
        <Couple />
      </div>,
    );
  window.showMotion = show;
  show("idle");
} else if (mode === "host" || mode === "summary") root.render(<Admin />);
else
  root.render(
    <Guest
      token={
        mode === "cover" || mode === "layers" ? "sample-1" : parent.rsvpActive
      }
    />,
  );
