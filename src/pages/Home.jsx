import React from "react";
import ProjectsSection from "../components/Home/ProjectsSection";
import FaqSection from "../components/Home/FaqSection";
import ClientReviewSection from "../components/Home/ClientReviewSection";
import HeroSection from "../components/Home/HeroSection ";
import LegacyHero from "../components/Home/LegacyHero";
import ProjectMapView from "../components/Home/ProjectMapView/ProjectMapView ";
import OurSuccessTimeline from "../components/Home/OurSuccessTimeline";
import LuxuryHeroSection from "../components/Home/LuxuryHeroSection ";
import ProjectsShowcase from "../components/Home/ProjectsShowcase";
import HeroWithCTA from "../components/Home/HeroWithCTA";
import Navbar from "../layout/components/Navbar";

const Home = () => {
  return (
    <>
      {/* HERO WRAPPER */}
      <div className="relative h-screen">
        <Navbar />

        {/* Hero content behind navbar */}
        <LuxuryHeroSection />
      </div>

      {/* Rest of page */}
      <LegacyHero />
      <HeroSection />
      <ProjectMapView />
      <ProjectsSection />
      <OurSuccessTimeline />
      <ProjectsShowcase />
      <HeroWithCTA />
      <ClientReviewSection />
      <FaqSection />
    </>
  );
};

export default Home;
