import { useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Topbar from "./components/Topbar.jsx";
import { initialChallenges } from "./data/challenges.js";
import {
  Overview,
  Repository,
  Factory,
  Library,
  Validation,
  Reports,
} from "./components/Pages.jsx";
export default function App() {
  const [page, setPage] = useState("overview"),
    [challenges, setChallenges] = useState(initialChallenges);
  const inspect = (c) =>
    window.alert(
      `${c.title}\n\n${c.desc}\n\nAcceptance criteria:\n• ${c.criteria.join("\n• ")}`,
    );
  const create = (category, level) => {
    const titles = {
        "Business logic": "Implement Discount Coupon Validation",
        "API development": "Add Product Search and Filtering",
        Security: "Prevent Duplicate Coupon Redemption",
        Performance: "Inventory Reservation Under Load",
        "Data handling": "Add Order Data Export",
        "Bug fixing": "Fix Cart Total Rounding",
      },
      title = titles[category] || "Implement Repository Feature",
      item = {
        id: `CF-${String(challenges.length + 1).padStart(3, "0")}`,
        title,
        cat: category,
        level,
        status: "Validated",
        desc: `Extend the sample Shop API with ${title.toLowerCase()}. Include input validation, clear errors, edge-case handling and backward compatibility.`,
        criteria: [
          "Implement the requested feature in the existing architecture",
          "Validate normal, invalid and boundary inputs",
          "Preserve existing API contracts and behaviour",
          "Provide automated tests for acceptance criteria",
        ],
      };
    setChallenges((old) => [item, ...old]);
    return item;
  };
  const views = {
    overview: (
      <Overview challenges={challenges} navigate={setPage} inspect={inspect} />
    ),
    repository: <Repository />,
    factory: <Factory onGenerate={create} navigate={setPage} />,
    library: (
      <Library challenges={challenges} inspect={inspect} navigate={setPage} />
    ),
    validation: <Validation />,
    reports: <Reports challenges={challenges} />,
  };
  return (
    <div className="app">
      <Sidebar page={page} onNavigate={setPage} />
      <main>
        <Topbar page={page} />
        <div className="content">{views[page]}</div>
      </main>
    </div>
  );
}
