import { Link, Outlet, useLocation } from "react-router-dom";
import LogoutButton from "./LogoutButton";

const steps = [
  ["/", "Start"],
  ["/interview", "Questions"],
  ["/checklist", "Checklist"],
  ["/passport", "Passport"],
  ["/application", "Application"],
  ["/documents", "Documents"],
  ["/review", "Review"],
  ["/payment", "Payment"],
  ["/result", "Status"],
];

export default function Layout() {
  const { pathname } = useLocation();
  const current = steps.findIndex(([to]) => to === pathname);

  return (
    <div className="app">
      <aside className="rail">
        <div>
          <h2 className="brand">Paperwork, sorted.</h2>
          <p>A guided draft of your residence paperwork. You review, you submit.</p>
          <ol className="steps">
            {steps.map(([to, label], i) => (
              <li key={to} className={i === current ? "on" : i < current ? "done" : ""}>
                <Link to={to}>
                  <span className="n">{i < current ? "✓" : i + 1}</span>
                  <span className="step-label">{label}</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div className="rail-foot">
          <Link to="/home" className={pathname === "/home" ? "homelink on" : "homelink"}>
            Home
          </Link>
          <Link to="/subscription" className={pathname === "/subscription" ? "homelink on" : "homelink"}>
            Subscription
          </Link>
          <LogoutButton />
        </div>
      </aside>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}