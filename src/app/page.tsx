import Hero from "./components/Hero";
import Timeline from "./components/TimeLine";
import FeatureCarousel from "./components/FeatureCarousel";
import PortfolioGrid from "./components/PortfolioGrid";
import CertificationsSection from "./components/CertificationsSection";
import Contacto from "./components/Contact";

export default function Home() {
  return (
    <div>
      <Hero />
      <FeatureCarousel />
      <Timeline />
      <PortfolioGrid />
      <hr />
      <CertificationsSection />
      <hr />
      <Contacto />
    </div>
  );
}
