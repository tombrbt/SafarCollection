import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fbrand">Safar Collection</div>
        <div className="fsub">Conciergerie Haut de Gamme · Mohammedia</div>
        <div className="fsoc">
          <a href={site.whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold-pale)" strokeWidth={1.6}>
              <path d="M21 11.5a8.4 8.4 0 01-12.5 7.3L3 20l1.3-5.3A8.4 8.4 0 1121 11.5z" />
            </svg>
          </a>
          <a href={`mailto:${site.email}`} aria-label="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold-pale)" strokeWidth={1.6}>
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 7l9 6 9-6" />
            </svg>
          </a>
          <a href={site.instagramLink} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="none" stroke="var(--gold-pale)" strokeWidth={1.6}>
              <rect x="4" y="4" width="16" height="16" rx="5" />
              <circle cx="12" cy="12" r="4" />
            </svg>
          </a>
          <a href={site.facebookLink} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="var(--gold-pale)" stroke="none">
              <path d="M14 9h3l.5-3H14V4.5c0-.9.3-1.5 1.6-1.5H17V.3C16.7.2 15.8.1 14.8.1 12.6.1 11 1.4 11 4.1V6H8v3h3v9h3z" />
            </svg>
          </a>
        </div>
        <div className="copy">
          © 2026 Safar Collection — Tous droits réservés · « {site.tagline} »
        </div>
      </div>
    </footer>
  );
}
