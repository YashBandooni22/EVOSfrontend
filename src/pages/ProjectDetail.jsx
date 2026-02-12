import React from 'react'
import AmenitiesSection from '../components/ProjectDetail/AmenitiesSection '
import ProjectOverviewSection from '../components/ProjectDetail/ProjectOverviewSection'
import GallerySection from '../components/ProjectDetail/GallerySection'
import ConstructionGallery from '../components/ProjectDetail/ConstructionGallery '
import ConfigurationSection from '../components/ProjectDetail/ConfigurationSection'
import FaqsFinalSection from '../components/ProjectDetail/FaqsFinalSection'
import ProjectHeroSection from '../components/ProjectDetail/ProjectHeroSection'
import Navbar from '../layout/components/Navbar'

const ProjectDetail = () => {
    return (
        <>
      <div className="relative h-screen">
                <Navbar />
                <ProjectHeroSection />
            </div>
            <ProjectOverviewSection />
            <AmenitiesSection />
            <GallerySection />
            <ConstructionGallery />
            <ConfigurationSection />
            <FaqsFinalSection />
        </>
    )
}

export default ProjectDetail