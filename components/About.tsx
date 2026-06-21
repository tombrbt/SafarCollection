import ImagePlaceholder from "./ImagePlaceholder";

export default function About() {
  return (
    <section className="about" id="apropos">
      <div className="wrap">
        <div className="ab-grid">
          <div className="reveal">
            <div className="eyebrow">Mohammedia, notre terrain</div>
            <h2 style={{ fontSize: "clamp(28px,4vw,40px)", color: "var(--ocean)", margin: "10px 0" }}>
              L&apos;expertise locale fait toute la différence
            </h2>
            <div className="rule left" />
            <p style={{ color: "#55636b", marginBottom: 8 }}>
              « Safar » signifie <em>voyage</em> en arabe. Une conciergerie pensée comme une signature
              premium, 100&nbsp;% dédiée à Mohammedia&nbsp;: sa corniche, ses plages et sa table
              réputée.
            </p>
            <ul className="ab-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
                  <path d="M3 12h18M12 3v18" />
                </svg>
                <span>
                  <b>Ville balnéaire prisée</b> à 25 minutes de Casablanca, forte affluence l&apos;été
                  et les week-ends.
                </span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
                  <path d="M4 20V8l8-5 8 5v12" />
                  <path d="M9 20v-6h6v6" />
                </svg>
                <span>
                  <b>Réseau de terrain</b> : ménage, accueil, artisans de confiance et photographe
                  local.
                </span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" strokeWidth={1.6}>
                  <path d="M12 2l3 7h7l-5.5 4 2 7L12 16l-6.5 4 2-7L2 9h7z" />
                </svg>
                <span>
                  <b>Positionnement premium</b> et personnalisé, là où les agences multi-villes restent
                  généralistes.
                </span>
              </li>
            </ul>
          </div>
          <div className="ab-col reveal">
            <div style={{ marginBottom: 24 }}>
              <ImagePlaceholder label="Photo de Mohammedia à venir" ratio="16 / 10" />
            </div>
            <div className="ab-visual">
            <div className="qt">
              « Safar Collection transforme votre bien en expérience hôtelière 5 étoiles, et gère tout
              à votre place. »
            </div>
            <div className="by">— Notre promesse aux propriétaires</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
