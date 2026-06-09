const stats = [
  { n: "5★", l: "Service hôtelier" },
  { n: "7j/7", l: "Assistance voyageurs" },
  { n: "0", l: "Effort pour vous" },
  { n: "100%", l: "Focus Mohammedia" },
];

export default function Stats() {
  return (
    <section className="stats" style={{ padding: 0 }}>
      <div className="wrap">
        {stats.map((s) => (
          <div className="stat" key={s.l}>
            <div className="n">{s.n}</div>
            <div className="l">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
