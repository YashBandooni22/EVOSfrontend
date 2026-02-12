import React from 'react'
import CSRHero from '../components/CSR/CSRHero'
import LoveInAction from '../components/CSR/LoveInAction'
import DoleriumTrust from '../components/CSR/DoleriumTrust'
// import KeyFocusAreas from '../components/CSR/KeyFocusAreas'
import PartnersSection from '../components/CSR/PartnersSection'
import InitiativesSection from '../components/CSR/InitiativesSection'
import ImpactSection from '../components/CSR/ImpactSection'
// import FuturePlansSection from '../components/CSR/FuturePlansSection'
import GetInvolvedSection from '../components/CSR/GetInvolvedSection '
import Navbar from '../layout/components/Navbar'
import FuturePlans from '../components/CSR/FuturePlans'
import KeyFocusAreas from '../components/CSR/KeyFocusAreas'
// import FuturePlansSection from '../components/CSR/FuturePlansSection'
// import KeyFocusAreas from '../components/CSR/KeyFocusAreas'
// import FuturePlansSection from '../components/CSR/FuturePlansSection'



const CSR = () => {
    return (
        <>
            <div className="relative h-screen">
                <Navbar />
                <CSRHero />
            </div>
            <LoveInAction />
            <DoleriumTrust />
            {/* <KeyFocusAreas/> */}
            <KeyFocusAreas />
            <InitiativesSection />
            <PartnersSection />
            <ImpactSection />
            {/* <FuturePlansSection /> */}
            <FuturePlans />
            <GetInvolvedSection />
        </>
    )
}

export default CSR