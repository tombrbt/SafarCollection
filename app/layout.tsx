import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Safar Collection — Conciergerie Haut de Gamme à Mohammedia",
  description:
    "Safar Collection transforme votre appartement à Mohammedia en expérience hôtelière 5 étoiles, et gère tout à votre place. Vous ne faites rien, vous percevez vos revenus.",
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "Safar Collection — Conciergerie Haut de Gamme à Mohammedia",
    description:
      "Votre bien. Notre expertise. Vos revenus. Gestion premium d'appartements en location courte durée à Mohammedia.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
