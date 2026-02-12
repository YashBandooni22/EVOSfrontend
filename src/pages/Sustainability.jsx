import React from 'react'
import CallToAction from '../components/Sustainability/CallToAction'
import Navbar from '../layout/components/Navbar'
import EthicalBusinessSection from '../components/Sustainability/EthicalBusinessSection'
import CommunityEngagement from '../components/Sustainability/CommunityEngagement'
import SustainabilityPillars from '../components/Sustainability/SustainabilityPillars '
import PartnerHeader from '../components/Sustainability/PartnerHeader'
import OurCommitment from '../components/Sustainability/OurCommitment'
import SustainabilitySection from '../components/Sustainability/SustainabilitySection '


const Sustainability = () => {
    return (
        <>
            <div className="relative h-screen">
                <Navbar />
                <PartnerHeader/>
            </div>
            <SustainabilitySection />
            <OurCommitment/>
            <SustainabilityPillars/>
            <CommunityEngagement />
            <EthicalBusinessSection/>
            <CallToAction />
        </>
    )
}

export default Sustainability