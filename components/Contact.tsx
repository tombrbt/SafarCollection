import { site } from "@/lib/site";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="center reveal">
          <div className="eyebrow">Parlons de votre bien</div>
          <h2 style={{ fontSize: "clamp(28px,4vw,42px)", marginTop: 10 }}>
            Estimation gratuite &amp; sans engagement
          </h2>
          <div className="rule" />
          <p className="lead" style={{ color: "#cfe0e8", maxWidth: 600, margin: "0 auto" }}>
            Recevez une estimation personnalisée de ce que votre appartement peut générer.
          </p>
        </div>

        <div className="ct-grid">
          <div className="ct-info reveal">
            <a className="ct-item" href={site.whatsappLink} target="_blank" rel="noopener noreferrer">
              <div className="ci">
                <svg viewBox="0 0 24 24" fill="#25D366">
                  <path d="M12 2C6.5 2 2 6.5 2 12c0 1.9.5 3.7 1.4 5.2L2 22l4.8-1.4A10 10 0 0012 22c5.5 0 10-4.5 10-10S17.5 2 12 2zm5.1 14c-.2.6-1.1 1.1-1.8 1.3-.5.1-1.1.2-3.1-.7-2.6-1.1-4.3-3.7-4.5-3.9-.1-.2-1-1.4-1-2.7s.7-1.9.9-2.2c.2-.2.5-.3.6-.3h.5c.1 0 .3-.1.5.4l.7 1.7c.1.2.1.3 0 .5l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.7 1.1 1.4 1.8 1 .9 1.8 1.2 2.1 1.3.3.1.4.1.6-.1l.8-.9c.2-.3.4-.2.7-.1l1.9.9c.3.1.4.2.5.3.1.1.1.6-.2 1.2z" />
                </svg>
              </div>
              <div>
                <div className="cl">WhatsApp</div>
                <div className="cv">{site.whatsapp}</div>
              </div>
            </a>

            <a className="ct-item" href={`mailto:${site.email}`}>
              <div className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold-pale)" strokeWidth={1.6}>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
              </div>
              <div>
                <div className="cl">Email</div>
                <div className="cv">{site.email}</div>
              </div>
            </a>

            <a className="ct-item" href={site.instagramLink} target="_blank" rel="noopener noreferrer">
              <div className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold-pale)" strokeWidth={1.6}>
                  <rect x="4" y="4" width="16" height="16" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17" cy="7" r="1" fill="var(--gold-pale)" stroke="none" />
                </svg>
              </div>
              <div>
                <div className="cl">Instagram</div>
                <div className="cv">{site.instagram}</div>
              </div>
            </a>

            <a className="ct-item" href={site.facebookLink} target="_blank" rel="noopener noreferrer">
              <div className="ci">
                <svg viewBox="0 0 24 24" fill="var(--gold-pale)" stroke="none">
                  <path d="M14 9h3l.5-3H14V4.5c0-.9.3-1.5 1.6-1.5H17V.3C16.7.2 15.8.1 14.8.1 12.6.1 11 1.4 11 4.1V6H8v3h3v9h3z" />
                </svg>
              </div>
              <div>
                <div className="cl">Facebook</div>
                <div className="cv">{site.facebook}</div>
              </div>
            </a>

            <div className="ct-item">
              <div className="ci">
                <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold-pale)" strokeWidth={1.6}>
                  <path d="M12 21s-7-5.5-7-11a7 7 0 0114 0c0 5.5-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
              </div>
              <div>
                <div className="cl">Localisation</div>
                <div className="cv">{site.location}</div>
              </div>
            </div>
          </div>

          <form className="reveal" action={site.formEndpoint} method="POST">
            <h3>Demander mon estimation</h3>
            <p className="fp">Réponse sous 24h. Aucune obligation.</p>
            <input type="hidden" name="_subject" value="Nouvelle demande d'estimation — Safar Collection" />
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_autoresponse" value="Merci pour votre demande ! L'équipe Safar Collection vous répond sous 24h." />
            {/* Champ anti-spam (honeypot) — laissé vide volontairement */}
            <input type="text" name="_honey" style={{ display: "none" }} tabIndex={-1} autoComplete="off" />
            <div className="frow">
              <div className="fg">
                <label>Nom complet</label>
                <input type="text" name="Nom" required placeholder="Votre nom" />
              </div>
              <div className="fg">
                <label>Téléphone</label>
                <input type="tel" name="Telephone" placeholder="+212 ..." />
              </div>
            </div>
            <div className="fg">
              <label>Email</label>
              <input type="email" name="Email" required placeholder="vous@email.com" />
            </div>
            <div className="fg">
              <label>Votre bien (quartier, type)</label>
              <input type="text" name="Bien" placeholder="Ex : appartement 2 chambres, corniche" />
            </div>
            <div className="fg">
              <label>Message</label>
              <textarea name="Message" placeholder="Parlez-nous de votre appartement..." />
            </div>
            <button type="submit" className="btn btn-gold">
              Recevoir mon estimation gratuite
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
