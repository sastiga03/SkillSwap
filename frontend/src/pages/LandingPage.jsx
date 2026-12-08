import React from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ScrollToTopButton from '../components/common/ScrollToTopButton';
import HeroSection from '../components/landing/HeroSection';
import SocialProofSection from '../components/landing/SocialProofSection';
import HowItWorksSection from '../components/landing/HowItWorksSection';
import CategoriesSection from '../components/landing/CategoriesSection';
import FeaturesSection from '../components/landing/FeaturesSection';
import MatchingDemoSection from '../components/landing/MatchingDemoSection';
import CommunityPreviewSection from '../components/landing/CommunityPreviewSection';
import FinalCtaSection from '../components/landing/FinalCtaSection';

const LandingPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0E1117] text-[#F1F3F7]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SocialProofSection />
        <HowItWorksSection />
        <CategoriesSection />
        <FeaturesSection />
        <MatchingDemoSection />
        <CommunityPreviewSection />
        <FinalCtaSection />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default LandingPage;
