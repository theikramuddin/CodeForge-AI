import { navItems } from "../data/challenges.js";
export default function Sidebar({ page, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="logo">CF</span> CodeForge{" "}
        <span className="cyan">AI</span>
      </div>
      <div>
        <div className="navlabel">Workspace</div>
        <nav className="nav">
          {navItems.map(([id, icon, label]) => (
            <button
              key={id}
              className={page === id ? "active" : ""}
              onClick={() => onNavigate(id)}
            >
              <span className="ico">{icon}</span>
              {label}
            </button>
          ))}
        </nav>
      </div>
      <div className="sidebottom">
        <b>Prototype mode</b>
        <br />
        This demo uses illustrative data and simulated execution. Connect an LLM
        and isolated test runner for production validation.
      </div>
    </aside>
  );
}
