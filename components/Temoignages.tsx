import ImagePlaceholder from "./ImagePlaceholder";

/**
 * Témoignages — section prête, vide pour l'instant.
 * À COMPLÉTER dès les premiers clients : remplissez le tableau `reviews`
 * (name, role, text, et photo dans /public/photos/...).
 */
type Review = {
  name: string;
  role: string;
  text: string;
  photo?: string;
};

const reviews: Review[] = []; // ← ajoutez vos témoignages ici

export default function Temoignages() {
  return (
    <section className="temoi" id="temoignages">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Ils nous font confiance</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--ocean)", marginTop: 10 }}>
            Témoignages de propriétaires
          </h2>
          <div className="rule" />
        </div>

        {reviews.length === 0 ? (
          <div className="temoi-empty reveal">
            <div className="te-quote">“</div>
            <p>
              Nos premiers propriétaires partageront bientôt leur expérience ici.
              <br />
              Vous souhaitez être l&apos;un des premiers&nbsp;?
            </p>
            <a href="#contact" className="btn btn-gold">
              Rejoindre Safar Collection
            </a>
          </div>
        ) : (
          <div className="temoi-grid">
            {reviews.map((r, i) => (
              <figure className="temoi-card reveal" key={i}>
                <blockquote>{r.text}</blockquote>
                <figcaption>
                  <div className="te-av">
                    {r.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={r.photo} alt={r.name} />
                    ) : (
                      <ImagePlaceholder label="" ratio="1 / 1" rounded={999} />
                    )}
                  </div>
                  <div>
                    <div className="te-name">{r.name}</div>
                    <div className="te-role">{r.role}</div>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
