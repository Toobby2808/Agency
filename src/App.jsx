import CtaSection from "./components/CtaSection";
import Features from "./components/Features";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HeroBottomCards from "./components/HeroBottomCards";
import Portfolio from "./components/Portfolio";
import RevealOnScroll from "./components/RevealOnScroll";
import Services from "./components/Services";
import Testimonial from "./components/Testimonial";
import WhyChooseUs from "./components/WhyChooseUs";

const App = () => {
  return (
    <>
      <Header />
      <Hero />
      <HeroBottomCards />
      <Services />
      <Features />
      <Portfolio />
      <RevealOnScroll>
        <WhyChooseUs />
      </RevealOnScroll>
      <Testimonial />
      <CtaSection />
      <Footer />
    </>
  );
};

export default App;
