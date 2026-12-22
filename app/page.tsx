import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero from "@/components/Hero";
import Presentation from "@/components/Presentation";
import Services from "@/components/Services";
import Programmes from "@/components/Programmes";
import Temoignages from "@/components/Temoignages";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Presentation />
        <Services />
        <Programmes />
        <Temoignages />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
