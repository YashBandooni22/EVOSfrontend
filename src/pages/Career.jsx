import React from 'react'
import Navbar from '../layout/components/Navbar'
import TeamEvosSection from '../components/Career/TeamEvosSection'
import WhyJoinEvos from '../components/Career/WhyJoinEvos'
import EvosValues from '../components/Career/EvosValues'
import JoinEvosBar from '../components/Career/JoinEvosBar'
import EvosHighlights from '../components/Career/EvosHighlights'
import CareersJobsPage from '../components/Career/CareersJobsPage'

const Career = () => {
    return (
        <>
            <Navbar />

            <div>
                <JoinEvosBar/>
                <TeamEvosSection />
                <WhyJoinEvos />
                <EvosValues/>
                <EvosHighlights/>
                <CareersJobsPage/>
            </div>
        </>
    )
}

export default Career