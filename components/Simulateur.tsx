"use client";

import { useMemo, useState } from "react";

const DH_EUR = 0.0925;
const fmt = (n: number) => Math.round(n).toLocaleString("fr-FR");

export default function Simulateur() {
  const [prix, setPrix] = useState(550);
  const [occ, setOcc] = useState(65);
  const [premium, setPremium] = useState(true);

  const r = useMemo(() => {
    const com = premium ? 0.25 : 0.2;
    const nights = Math.round(30 * (occ / 100));
    const brut = prix * nights;
    const commission = brut * com;
    const net = brut - commission;
    return { brut, commission, net };
  }, [prix, occ, premium]);

  return (
    <section className="sim" id="simulateur">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Estimation</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--ocean)", marginTop: 10 }}>
            Combien votre bien peut générer
          </h2>
          <div className="rule" />
          <p className="lead" style={{ maxWidth: 620, margin: "0 auto" }}>
            Ajustez les curseurs selon votre appartement et découvrez votre revenu net estimé.
          </p>
        </div>

        <div className="sim-box reveal">
          <div className="sim-controls">
            <h3>Votre appartement</h3>
            <p style={{ fontSize: 13.5, color: "#5a6770" }}>Estimation indicative, hors saisonnalité.</p>

            <div className="field">
              <label>
                Prix moyen par nuit <b>{fmt(prix)} DH</b>
              </label>
              <input
                type="range"
                min={300}
                max={900}
                step={25}
                value={prix}
                onChange={(e) => setPrix(+e.target.value)}
              />
            </div>

            <div className="field">
              <label>
                Taux d&apos;occupation <b>{occ} %</b>
              </label>
              <input
                type="range"
                min={40}
                max={90}
                step={5}
                value={occ}
                onChange={(e) => setOcc(+e.target.value)}
              />
            </div>

            <div className="field">
              <label>
                Formule <b>{premium ? "Premium · 25%" : "Standard · 20%"}</b>
              </label>
              <input
                type="range"
                min={0}
                max={1}
                step={1}
                value={premium ? 1 : 0}
                onChange={(e) => setPremium(+e.target.value === 1)}
              />
            </div>
          </div>

          <div className="sim-result">
            <div className="rk">Vos revenus nets estimés</div>
            <div className="big">
              {fmt(r.net)} DH<span style={{ fontSize: 24 }}>/mois</span>
            </div>
            <div className="eur">soit environ {fmt(r.net * DH_EUR)} € par mois</div>
            <div className="sim-line">
              <span>Revenu brut mensuel</span>
              <span>{fmt(r.brut)} DH</span>
            </div>
            <div className="sim-line">
              <span>Commission Safar Collection</span>
              <span>− {fmt(r.commission)} DH</span>
            </div>
            <div className="sim-line">
              <span>Estimation annuelle nette</span>
              <span>{fmt(r.net * 12)} DH</span>
            </div>
            <p className="sim-note">
              Chiffres indicatifs basés sur le marché de Mohammedia. Demandez votre estimation
              personnalisée gratuite.
            </p>
            <a href="#contact" className="btn btn-gold" style={{ marginTop: 20, justifyContent: "center" }}>
              Obtenir mon estimation précise
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
