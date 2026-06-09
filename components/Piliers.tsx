const piliers = [
  {
    title: "Service hôtelier",
    text: "Accueil personnalisé, linge de qualité et petites attentions à l'arrivée. Chaque séjour est pensé comme une nuit dans un 5 étoiles.",
    icon: (
      <path d="M12 2l2.5 6.5L21 9l-5 4.5L17.5 21 12 17l-5.5 4L8 13.5 3 9l6.5-.5z" />
    ),
  },
  {
    title: "Ancrage local",
    text: "Partenariats avec les meilleurs restaurants et activités de Mohammedia. Une expérience authentique que les voyageurs n'oublient pas.",
    icon: (
      <>
        <path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
  },
  {
    title: "Tranquillité totale",
    text: "Vous ne faites absolument rien. Zéro stress, zéro gestion — vos revenus tombent automatiquement, mois après mois.",
    icon: (
      <>
        <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
];

export default function Piliers() {
  return (
    <section className="piliers" id="piliers">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Pourquoi Safar Collection</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--ocean)", marginTop: 10 }}>
            Trois engagements qui font la différence
          </h2>
          <div className="rule" />
        </div>
        <div className="pil-grid">
          {piliers.map((p) => (
            <div className="pil reveal" key={p.title}>
              <div className="ic">
                <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
                  {p.icon}
                </svg>
              </div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
