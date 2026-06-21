"use client";

import { useState } from "react";
import Image from "next/image";

const links = [
  { href: "#tarifs", label: "Tarifs" },
  { href: "#simulateur", label: "Vos revenus" },
  { href: "#services", label: "Services" },
  { href: "#partenaires", label: "Partenaires" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header id="hdr">
      <div className="wrap nav">
        <a href="#hero" className="brand" onClick={() => setOpen(false)}>
          <Image src="/logo.svg" alt="Safar Collection" width={46} height={46} priority />
          <div>
            <div className="bn">Safar Collection</div>
            <div className="bs">Conciergerie · Mohammedia</div>
          </div>
        </a>

        <nav className={`nav-links${open ? " open" : ""}`}>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="nav-cta" onClick={() => setOpen(false)}>
            Estimation gratuite
          </a>
        </nav>

        <button
          className="burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
