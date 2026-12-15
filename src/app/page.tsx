import StructuredData from "@/components/seo/StructuredData";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import BuildSelector from "@/components/sections/BuildSelector";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import WhyKreepyCode from "@/components/sections/WhyKreepyCode";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import Pricing from "@/components/sections/Pricing";
import Contact from "@/components/sections/Contact";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <BuildSelector />
        <About />
        <Services />
        <WhyKreepyCode />
        <Projects />
        <Process />
        <Pricing />
        <Contact />
        <FAQ />
        <FinalCTA />
      </main>

      <Footer />
    </>
  );
}
