import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import FeatureCards from "./components/FeatureCards";
import Performance from "./components/Performance";
import Catalog from "./components/Catalog";
import Overview from "./components/Overview";
import Gallery from "./components/Gallery";
import Reviews from "./components/Reviews";
import ProcessSteps from "./components/ProcessSteps";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <FeatureCards />
        <Performance />
        <Catalog />
        <Overview />
        <Gallery />
        <ProcessSteps />
        <Reviews />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
