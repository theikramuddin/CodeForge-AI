export default function ChallengeCard({ challenge, onInspect }) {
  const c = challenge;
  return (
    <article className="challenge">
      <div className="row">
        <span className="pill blue">{c.id}</span>
        <span
          className={"pill " + (c.status === "Validated" ? "green" : "amber")}
        >
          {c.status}
        </span>
      </div>
      <h3>{c.title}</h3>
      <p>{c.desc}</p>
      <div className="meta">
        <span className="pill">{c.cat}</span>
        <span className="pill">{c.level}</span>
      </div>
      <button className="ghost inspect" onClick={() => onInspect(c)}>
        Inspect challenge →
      </button>
    </article>
  );
}
