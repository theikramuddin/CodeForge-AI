import { useState } from "react";
import ChallengeCard from "./ChallengeCard.jsx";
const Head = ({ eyebrow, title, desc, action }) => (
  <div className="head">
    <div>
      <div className="eyebrow">{eyebrow}</div>
      <h1>{title}</h1>
      <p className="sub">{desc}</p>
    </div>
    {action}
  </div>
);
const Card = ({ title, children }) => (
  <section className="card">
    {title && <h3>{title}</h3>}
    {children}
  </section>
);
const Stat = ({ label, value, note }) => (
  <div className="card">
    <div className="statlabel">{label}</div>
    <div className="statnum">{value}</div>
    <div className="delta">{note}</div>
  </div>
);
export function Overview({ challenges, navigate, inspect }) {
  return (
    <>
      <Head
        eyebrow="Coding task factory"
        title="Build better coding evaluations."
        desc="Generate realistic software engineering challenges from existing codebases — then verify the tasks, solutions and tests."
        action={
          <button onClick={() => navigate("factory")}>
            ＋ Generate challenges
          </button>
        }
      />
      <div className="grid stats">
        <Stat
          label="Challenges generated"
          value="12"
          note="↑ Demo workspace total"
        />
        <Stat
          label="Validated challenges"
          value="10"
          note="83% validation success"
        />
        <Stat
          label="Test cases executed"
          value="148"
          note="Across 10 validated tasks"
        />
        <Stat
          label="Challenge variations"
          value="26"
          note="Across 4 skill categories"
        />
      </div>
      <div className="grid layout2">
        <Card title="Evaluation quality overview">
          {[
            ["Reference solution checks", 100],
            ["Generated test pass rate", 96],
            ["Mutation detection rate", 80],
            ["Variation uniqueness", 92],
          ].map(([n, v]) => (
            <div className="metric" key={n}>
              <div className="row">
                <span>{n}</span>
                <b>{v}%</b>
              </div>
              <div className="bar">
                <span style={{ width: v + "%" }} />
              </div>
            </div>
          ))}
          <p className="muted">
            Illustrative demo metrics — not measured benchmark results.
          </p>
        </Card>
        <Card title="Recent activity">
          <div className="activity">
            {[
              [
                "Coupon validation challenge",
                "generated",
                "2 minutes ago · Medium",
              ],
              ["Regression suite", "completed", "Yesterday · 18 tests passed"],
              ["API rate-limit variation", "created", "Yesterday · Hard"],
            ].map((x) => (
              <div className="activityitem" key={x[0]}>
                <i className="dot" />
                <div>
                  <p>
                    <b>{x[0]}</b> {x[1]}
                  </p>
                  <small>{x[2]}</small>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
      <div className="card spaced">
        <div className="row">
          <h3>Latest challenges</h3>
          <button className="ghost" onClick={() => navigate("library")}>
            View library →
          </button>
        </div>
        <div className="grid layout3">
          {challenges.slice(0, 3).map((c) => (
            <ChallengeCard key={c.id} challenge={c} onInspect={inspect} />
          ))}
        </div>
      </div>
    </>
  );
}
export function Repository() {
  const [done, setDone] = useState(false);
  const [url, setUrl] = useState("https://github.com/example/shop-api");
  return (
    <>
      <Head
        eyebrow="Step 01 · Understand the code"
        title="Repository Analyzer"
        desc="Connect a codebase so the factory can identify its architecture and feature opportunities."
      />
      <div className="grid layout2">
        <Card title="Connect a repository">
          <label>Git repository URL</label>
          <input value={url} onChange={(e) => setUrl(e.target.value)} />
          <label>Or select a local ZIP archive</label>
          <div className="drop">
            ⇧<strong>Upload project ZIP</strong>
            <span>Choose a repository archive for the prototype</span>
            <input type="file" accept=".zip" />
          </div>
          <div className="actions">
            <button
              onClick={() => {
                setDone(false);
                setTimeout(() => setDone(true), 650);
              }}
            >
              Analyze repository
            </button>
            <button
              className="secondary"
              onClick={() => setUrl("https://github.com/example/shop-api")}
            >
              Load sample
            </button>
          </div>
          {done && (
            <div className="notice spaced">
              ✓ Demo analysis complete. Repository structure and feature
              opportunities loaded.
            </div>
          )}
        </Card>
        <Card title="Repository profile">
          {done ? (
            <>
              <p>
                Repository　 <b>shop-api</b>
              </p>
              <p>
                Language　 <b>Python</b>
              </p>
              <p>
                Framework　 <b>FastAPI</b>
              </p>
              <span className="pill green">Analysis complete</span>
            </>
          ) : (
            <p className="muted">
              Connect or analyze a repository to view its detected structure.
            </p>
          )}
        </Card>
      </div>
      <div className="card spaced">
        <h3>Detected modules & opportunities</h3>
        {done ? (
          <>
            <div className="meta">
              {[
                "authentication",
                "products",
                "cart",
                "checkout",
                "orders",
                "database",
              ].map((x) => (
                <span className="pill" key={x}>
                  {x}
                </span>
              ))}
            </div>
            <p className="muted">
              Suggested opportunities: coupon validation · order tracking ·
              product reviews · inventory reservation.
            </p>
          </>
        ) : (
          <p className="muted">No repository analyzed yet.</p>
        )}
      </div>
    </>
  );
}
export function Factory({ onGenerate, navigate }) {
  const [category, setCategory] = useState("Business logic"),
    [difficulty, setDifficulty] = useState("Medium"),
    [generated, setGenerated] = useState(null),
    [busy, setBusy] = useState(false);
  return (
    <>
      <Head
        eyebrow="Step 02 · Create evaluation tasks"
        title="Challenge Factory"
        desc="Create grounded tasks with explicit requirements, acceptance criteria and difficulty."
      />
      <div className="grid layout2">
        <Card title="Generation settings">
          <label>Source codebase</label>
          <select>
            <option>Sample Shop API</option>
            <option>Uploaded repository</option>
          </select>
          <label>Challenge category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {[
              "Business logic",
              "API development",
              "Security",
              "Performance",
              "Data handling",
              "Bug fixing",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <label>Difficulty</label>
          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            {["Easy", "Medium", "Hard"].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
          <label>Number of variations</label>
          <select>
            <option>1</option>
            <option selected>3</option>
            <option>5</option>
          </select>
          <button
            disabled={busy}
            onClick={() => {
              setBusy(true);
              setTimeout(() => {
                setGenerated(onGenerate(category, difficulty));
                setBusy(false);
              }, 900);
            }}
          >
            {busy ? "Generating…" : "✦ Generate coding challenge"}
          </button>
        </Card>
        <Card title="Generation pipeline">
          {[
            "Repository context",
            "Requirement synthesis",
            "Reference solution",
            "Test suite generation",
            "Validation & packaging",
          ].map((x, i) => (
            <div className="testrow" key={x}>
              <span>
                {i + 1}. {x}
              </span>
              <span className={"pill " + (i === 0 ? "green" : "")}>
                {i === 0 ? "Ready" : busy ? "Processing" : "Waiting"}
              </span>
            </div>
          ))}
        </Card>
      </div>
      {generated && (
        <div className="card spaced">
          <h3>Generated challenge: {generated.title}</h3>
          <p>{generated.desc}</p>
          <b>Acceptance criteria</b>
          <ul>
            {generated.criteria.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <div className="notice">
            Prototype simulation: no LLM call or real repository code execution
            occurs in this standalone demo.
          </div>
          <button className="spaced" onClick={() => navigate("validation")}>
            Inspect validation lab →
          </button>
        </div>
      )}
    </>
  );
}
export function Library({ challenges, inspect, navigate }) {
  const [q, setQ] = useState("");
  const list = challenges.filter((c) =>
    (c.title + c.cat + c.desc).toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <>
      <Head
        eyebrow="Reusable evaluation assets"
        title="Challenge Library"
        desc="Browse generated tasks, compare variants and inspect their validation status."
        action={
          <button onClick={() => navigate("factory")}>＋ New challenge</button>
        }
      />
      <div className="card">
        <div className="row">
          <h3>All challenges</h3>
          <input
            className="search"
            placeholder="Search challenges…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="grid layout2">
          {list.map((c) => (
            <ChallengeCard key={c.id} challenge={c} onInspect={inspect} />
          ))}
        </div>
        {!list.length && (
          <p className="muted">No challenges match your search.</p>
        )}
      </div>
    </>
  );
}
export function Validation() {
  const [running, setRunning] = useState(false);
  return (
    <>
      <Head
        eyebrow="Step 03 · Prove correctness"
        title="Validation Lab"
        desc="Validate the reference implementation and test whether generated tests catch injected defects."
        action={
          <button
            onClick={() => {
              setRunning(true);
              setTimeout(() => setRunning(false), 700);
            }}
          >
            {running ? "Running…" : "▶ Run validation"}
          </button>
        }
      />
      <div className="grid stats">
        {[
          ["Unit tests", "12/12"],
          ["Integration tests", "4/4"],
          ["Regression tests", "8/8"],
          ["Mutation detection", "8/10"],
        ].map((x) => (
          <Stat key={x[0]} label={x[0]} value={x[1]} note="Passed" />
        ))}
      </div>
      <div className="grid layout2">
        <Card title="Test execution results">
          {[
            "Valid coupon applies 20% discount",
            "Expired coupon is rejected",
            "Discount cannot exceed order total",
            "Negative discount is rejected",
            "Existing checkout regression",
          ].map((x) => (
            <div className="testrow" key={x}>
              <span>{x}</span>
              <b className="check">✓ PASS</b>
            </div>
          ))}
        </Card>
        <Card title="Validation gates">
          {[
            "Reference solution compiles",
            "Acceptance tests pass",
            "Regression suite passes",
            "Mutation tests detect defects",
          ].map((x) => (
            <div className="testrow" key={x}>
              <span>{x}</span>
              <span className="pill green">Passed</span>
            </div>
          ))}
          <div className="notice warn spaced">
            Independent tests and mutation checks are required before a
            challenge is fully validated.
          </div>
        </Card>
      </div>
      <div className="card spaced">
        <h3>Reference implementation preview</h3>
        <pre>
          {
            'def calculate_discount(price, discount):\n    if price < 0:\n        raise ValueError("Price cannot be negative")\n    if discount < 0:\n        raise ValueError("Discount cannot be negative")\n    return max(0, price - min(price, discount))'
          }
        </pre>
      </div>
    </>
  );
}
export function Reports({ challenges }) {
  const download = () => {
    const blob = new Blob(
        [
          JSON.stringify(
            {
              product: "CodeForge AI",
              mode: "prototype-demo",
              note: "Illustrative prototype data; not measured test evidence.",
              challenges,
            },
            null,
            2,
          ),
        ],
        { type: "application/json" },
      ),
      a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "codeforge-evaluation-report.json";
    a.click();
    URL.revokeObjectURL(a.href);
  };
  return (
    <>
      <Head
        eyebrow="Evidence & reproducibility"
        title="Evaluation Reports"
        desc="A transparent evidence summary mapped to the five hackathon criteria."
        action={<button onClick={download}>↓ Export report JSON</button>}
      />
      <div className="grid layout2">
        <Card title="Prototype evidence scorecard">
          <div className="score">
            100 <small>/ 100 points allocated</small>
          </div>
          <p>Weights from official criteria. This is not a judge score.</p>
          {[
            ["Working Implementation", 25],
            ["Accuracy & Validation", 25],
            ["Meaningful Variation", 20],
            ["Originality & Engineering", 15],
            ["Practical Impact & Clarity", 15],
          ].map((x) => (
            <div className="testrow" key={x[0]}>
              <span>{x[0]}</span>
              <b>{x[1]}%</b>
            </div>
          ))}
        </Card>
        <Card title="Repeatability evidence">
          {[
            ["Generation seed", "CF-2026-001"],
            ["Repository snapshot", "shop-api@demo-v1"],
            ["Prompt version", "challenge-v1.0"],
            ["Test suite version", "tests-v1.0"],
            ["Run identifier", "RUN-DEMO-001"],
          ].map((x) => (
            <div className="testrow" key={x[0]}>
              <span>{x[0]}</span>
              <code>{x[1]}</code>
            </div>
          ))}
        </Card>
      </div>
      <div className="card spaced">
        <h3>Evidence to present to judges</h3>
        <div className="two">
          {[
            [
              "Working implementation",
              "Show one repository through the complete generation workflow.",
            ],
            [
              "Accuracy & validation",
              "Show independent tests, regression results and mutation detection.",
            ],
            [
              "Meaningful variation",
              "Compare variations exercising different engineering skills.",
            ],
            [
              "Originality & engineering",
              "Explain code-aware generation, reproducibility and sandboxing.",
            ],
            [
              "Practical impact & clarity",
              "Export a reusable challenge package with requirements, solution and tests.",
            ],
          ].map((x) => (
            <div key={x[0]}>
              <span className="pill green">{x[0]}</span>
              <p>{x[1]}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
