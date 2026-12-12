import Navbar from "@/components/Navbar";
import PlotHero from "@/components/PlotHero";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import { Faq, Features, Guarantee, Journey, Panel, Testimonials } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <PlotHero />
        <Pricing />
        <Features />
        <Panel />
        <Journey />
        <Testimonials />
        <Guarantee />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
