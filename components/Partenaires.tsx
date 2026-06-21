/**
 * Section "Nos partenaires".
 * À COMPLÉTER plus tard : remplissez le tableau `partners` ci-dessous avec les
 * vrais partenaires (nom, catégorie, et logo dans /public/partners/...).
 * Tant qu'un `logo` n'est pas renseigné, un emplacement vide élégant s'affiche.
 */
type Partner = {
  name: string;
  category: string;
  logo?: string; // ex: "/partners/nom.png"
};

const partners: Partner[] = [
  { name: "Restaurant à venir", category: "Restaurant" },
  { name: "Restaurant à venir", category: "Restaurant" },
  { name: "Activité nautique à venir", category: "Activité" },
  { name: "Spa / Bien-être à venir", category: "Bien-être" },
  { name: "Excursion à venir", category: "Excursion" },
  { name: "Partenaire à venir", category: "Service" },
];

export default function Partenaires() {
  return (
    <section className="partners" id="partenaires">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Notre réseau local</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--ocean)", marginTop: 10 }}>
            Nos partenaires à Mohammedia
          </h2>
          <div className="rule" />
          <p className="lead" style={{ maxWidth: 640, margin: "0 auto" }}>
            Restaurants, activités et excursions soigneusement sélectionnés pour offrir à vos
            voyageurs une véritable expérience locale.
          </p>
        </div>

        <div className="pt-grid">
          {partners.map((p, i) => (
            <div className="pt-card reveal" key={i}>
              <div className="pt-logo">
                {p.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.logo} alt={p.name} />
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.3} aria-hidden>
                    <rect x="3" y="4" width="18" height="16" rx="2" />
                    <path d="M3 14l5-4 4 3 3-3 6 5" />
                  </svg>
                )}
              </div>
              <div className="pt-cat">{p.category}</div>
              <div className="pt-name">{p.name}</div>
            </div>
          ))}
        </div>

        <p className="center" style={{ marginTop: 30, fontSize: 13.5, color: "#8a96a0", fontStyle: "italic" }}>
          Nos partenariats se développent — cette sélection s&apos;enrichit régulièrement.
        </p>
      </div>
    </section>
  );
}
