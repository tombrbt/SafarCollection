import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Tarifs from "@/components/Tarifs";
import Simulateur from "@/components/Simulateur";
import Piliers from "@/components/Piliers";
import Services from "@/components/Services";
import Partenaires from "@/components/Partenaires";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Temoignages from "@/components/Temoignages";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollEffects from "@/components/ScrollEffects";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Tarifs />
        <Simulateur />
        <Piliers />
        <Services />
        <Partenaires />
        <About />
        <FAQ />
        <Temoignages />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollEffects />
    </>
  );
}
