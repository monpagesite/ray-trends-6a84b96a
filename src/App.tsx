import React from 'react';
import HeroSection from './components/HeroSection';
import HowItWorksSection from './components/HowItWorksSection';
import FeaturedProductsSection from './components/FeaturedProductsSection';
import AppShowcaseSection from './components/AppShowcaseSection';
import SocialProofSection from './components/SocialProofSection';
import DownloadCTASection from './components/DownloadCTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <HowItWorksSection />
      <FeaturedProductsSection />
      <AppShowcaseSection />
      <SocialProofSection />
      <DownloadCTASection />
      <Footer />
    </div>
  );
}

export default App;
