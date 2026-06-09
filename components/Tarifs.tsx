const Check = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth={2}>
    <path d="M5 12l4 4 10-10" />
  </svg>
);

const plans = [
  {
    name: "Gestion complète",
    price: "20",
    desc: "Sur les revenus locatifs",
    feat: false,
    items: [
      "Gestion des annonces & réservations",
      "Check-in VIP & ménage hôtelier",
      "Assistance voyageurs 7j/7",
      "Reporting mensuel transparent",
    ],
    cta: { label: "Choisir cette formule", cls: "btn-outline" },
  },
  {
    name: "Pack Premium",
    price: "25",
    desc: "L'expérience 5 étoiles complète",
    feat: true,
    items: [
      "Tout de la Gestion complète",
      "Photos professionnelles incluses",
      "Optimisation dynamique des prix",
      "Conciergerie & partenariats locaux",
    ],
    cta: { label: "Choisir cette formule", cls: "btn-gold" },
  },
];

export default function Tarifs() {
  return (
    <section className="tarifs" id="tarifs">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Tarification</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--ocean)", marginTop: 10 }}>
            Simple, transparent, sans frais cachés
          </h2>
          <div className="rule" />
          <p className="lead">
            Vous êtes payé d&apos;abord. Nous nous rémunérons uniquement sur les revenus générés.
          </p>
        </div>
        <div className="tar-grid">
          {plans.map((p) => (
            <div className={`tar reveal${p.feat ? " feat" : ""}`} key={p.name}>
              <h3>{p.name}</h3>
              <div className="price">
                {p.price}
                <small>%</small>
              </div>
              <div className="pdesc">{p.desc}</div>
              <ul>
                {p.items.map((it) => (
                  <li key={it}>
                    <Check /> {it}
                  </li>
                ))}
              </ul>
              <a href="#contact" className={`btn ${p.cta.cls}`}>
                {p.cta.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
