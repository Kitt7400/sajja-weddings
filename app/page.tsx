import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import WhyChoose from "./components/WhyChoose";
import Services from "./components/Services";
import About from "./components/About";
import FAQ from "./components/FAQ";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Gallery />
      <WhyChoose />
      <Services />
      <About />
      <FAQ />
      <Testimonials />
      <Contact />
      <Footer />
    </>
  );
}