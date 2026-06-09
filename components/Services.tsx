const services = [
  { n: "01", t: "Photos professionnelles", d: "Mise en valeur de votre bien pour des annonces qui se démarquent et qui louent plus cher." },
  { n: "02", t: "Optimisation des prix", d: "Tarification dynamique pilotée par logiciel pour maximiser revenus et taux d'occupation." },
  { n: "03", t: "Check-in VIP", d: "Boîte à clés sécurisée et accueil personnalisé. Arrivée fluide, à toute heure." },
  { n: "04", t: "Ménage hôtelier", d: "Nettoyage professionnel et linge impeccable après chaque séjour." },
  { n: "05", t: "Assistance 7j/7", d: "Disponibilité totale pour les voyageurs, en français comme à l'international." },
  { n: "06", t: "Gestion des plateformes", d: "Annonces, calendriers et réservations sur Airbnb et Booking.com, entièrement pris en charge." },
  { n: "07", t: "Partenariats locaux", d: "Restaurants, activités et excursions de Mohammedia pour enrichir chaque expérience." },
  { n: "08", t: "Licence & conformité", d: "Accompagnement sur la licence d'exploitation (loi 80.14) — vous êtes 100% en règle." },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Ce qui est inclus</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", marginTop: 10 }}>
            Une prestation complète, sans compromis
          </h2>
          <div className="rule" />
        </div>
        <div className="sv-grid">
          {services.map((s) => (
            <div className="sv reveal" key={s.n}>
              <div className="num">{s.n}</div>
              <h4>{s.t}</h4>
              <p>{s.d}</p>
            </div>
          ))}
          <div
            className="sv reveal"
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              background: "linear-gradient(135deg,#024a6b,#003B5C)",
            }}
          >
            <div className="num" style={{ fontSize: 14 }}>
              Et plus encore
            </div>
            <h4 style={{ fontFamily: "var(--serif)", fontStyle: "italic" }}>
              Tout est géré.
              <br />
              Vous profitez.
            </h4>
          </div>
        </div>
      </div>
    </section>
  );
}
