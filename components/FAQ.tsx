"use client";

import { useState } from "react";

/**
 * FAQ — accordéon.
 * À COMPLÉTER : remplacez/complétez le tableau `faqs` ci-dessous avec vos
 * questions/réponses définitives. Le design et l'animation sont déjà prêts.
 */
type QA = { q: string; a: string };

const faqs: QA[] = [
  {
    q: "Que comprend exactement la gestion ?",
    a: "Réponse à compléter : annonces, tarification, accueil des voyageurs, ménage hôtelier, assistance 7j/7, etc.",
  },
  {
    q: "Quelle commission prenez-vous ?",
    a: "Réponse à compléter : 20 % en gestion complète, 25 % en pack premium, sans frais cachés.",
  },
  {
    q: "Dois-je m'occuper de quelque chose ?",
    a: "Réponse à compléter : non, Safar Collection gère tout, vous percevez vos revenus chaque mois.",
  },
  {
    q: "Comment se passe la mise en règle (licence, loi 80.14) ?",
    a: "Réponse à compléter : accompagnement complet sur la licence d'exploitation.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="faq" id="faq">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Questions fréquentes</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", color: "var(--ocean)", marginTop: 10 }}>
            Tout ce que vous devez savoir
          </h2>
          <div className="rule" />
        </div>

        <div className="faq-list reveal">
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div className={`faq-item${isOpen ? " open" : ""}`} key={i}>
                <button
                  className="faq-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.q}</span>
                  <span className="faq-ico" aria-hidden>
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                <div className="faq-a" style={{ maxHeight: isOpen ? 300 : 0 }}>
                  <p>{item.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
