import { useEffect } from 'react';
import HeroSection from '../components/sections/home/HeroSection';
import IntroSection from '../components/sections/home/IntroSection';
import SolutionPacksSection from '../components/sections/home/SolutionPacksSection';
import FeaturesSection from '../components/sections/home/FeaturesSection';
import BuildingTypesSection from '../components/sections/home/BuildingTypesSection';
// import TestimonialSection from '../components/sections/home/TestimonialSection';
// import CtaSection from '../components/sections/home/CtaSection';

const HomePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'RE-DI | Resilience & ESG-Digital Intelligence';
  }, []);

  return (
    <>
      <HeroSection />
      <IntroSection />
      <SolutionPacksSection />
      <FeaturesSection />
      <BuildingTypesSection />
      {/* <TestimonialSection /> */}
      {/* <CtaSection /> */}
    </>
  );
};

export default HomePage;
