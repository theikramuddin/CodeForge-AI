import { navItems } from "../data/challenges.js";
export default function Topbar({ page }) {
  return (
    <header className="topbar">
      <div className="crumb">
        Workspace / <b>{navItems.find((x) => x[0] === page)?.[2]}</b>
      </div>
      <div className="topright">
        <span className="pill blue">● Demo environment</span>
        <div className="avatar">IK</div>
      </div>
    </header>
  );
}
