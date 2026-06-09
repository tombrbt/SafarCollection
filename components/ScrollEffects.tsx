"use client";

import { useEffect } from "react";

/**
 * Effets clients globaux : header au défilement + apparition des sections (.reveal).
 * Monté une seule fois dans la page.
 */
export default function ScrollEffects() {
  useEffect(() => {
    const hdr = document.getElementById("hdr");
    const onScroll = () => {
      if (hdr) hdr.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return null;
}
