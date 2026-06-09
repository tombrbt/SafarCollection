import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Intro from "@/components/Intro";
import Piliers from "@/components/Piliers";
import Services from "@/components/Services";
import Simulateur from "@/components/Simulateur";
import Tarifs from "@/components/Tarifs";
import About from "@/components/About";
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
        <Stats />
        <Intro />
        <Piliers />
        <Services />
        <Simulateur />
        <Tarifs />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
      <ScrollEffects />
    </>
  );
}
