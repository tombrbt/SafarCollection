import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="wrap">
        <div className="hero-mono">SC</div>
        <div className="eyebrow" style={{ color: "var(--gold-pale)" }}>
          Conciergerie Haut de Gamme · Mohammedia
        </div>
        <h1>
          Votre appartement,
          <br />
          une <em>expérience hôtelière&nbsp;5&nbsp;étoiles</em>.
        </h1>
        <p className="sub">
          Nous transformons votre bien en location courte durée premium et gérons absolument tout à
          votre place. Vous ne faites rien&nbsp;— vous percevez vos revenus chaque mois.
        </p>
        <p className="tag">« {site.tagline} »</p>
        <div className="hero-btns">
          <a href="#contact" className="btn btn-gold">
            Estimation gratuite de revenus
          </a>
          <a href="#simulateur" className="btn btn-ghost-light">
            Simuler mes revenus
          </a>
        </div>
      </div>
      <div className="scroll-cue">Découvrir ↓</div>
    </section>
  );
}
