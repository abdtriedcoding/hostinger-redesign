import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import DomainSearch from "@/components/DomainSearch";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import { AllInOne, ControlPanel, Faq, FeatureRows, Features, Guarantee, IncludedList, Testimonials } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <AllInOne />
        <DomainSearch />
        <Pricing />
        <Features />
        <ControlPanel />
        <FeatureRows />
        <IncludedList />
        <Testimonials />
        <Guarantee />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
