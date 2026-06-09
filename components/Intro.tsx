export default function Intro() {
  return (
    <section className="intro" id="intro">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Le constat</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--ocean)", marginTop: 10 }}>
            Un bien sous-exploité mérite mieux
          </h2>
          <div className="rule" />
        </div>
        <div className="two-col" style={{ marginTop: 46 }}>
          <div className="pcard prob reveal">
            <div className="tagk">Le problème</div>
            <h3>Gérer seul, c&apos;est épuisant</h3>
            <p>
              Vous avez un appartement à fort potentiel, mais pas le temps, les compétences ni
              l&apos;envie de gérer une location courte durée. Les agences classiques sont peu
              fiables, généralistes et impersonnelles.
            </p>
          </div>
          <div className="pcard sol reveal">
            <div className="tagk">Notre solution</div>
            <h3>Une gestion premium, clé en main</h3>
            <p>
              Photos professionnelles, optimisation des prix, check-in VIP, ménage hôtelier et
              assistance 7j/7. Safar Collection s&apos;occupe de tout, du premier voyageur jusqu&apos;à
              votre virement mensuel.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
