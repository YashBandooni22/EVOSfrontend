import React from 'react'
import AwardsGrid from '../components/Award/AwardsGrid'
import HeroAward from '../components/Award/HeroAward'
import Navbar from '../layout/components/Navbar'

const Award = () => {
    return (
        <>
            <div className="relative h-screen">
                <Navbar />
                <HeroAward />
            </div>
            <AwardsGrid />
        </>
    )
}

export default Award