import React from 'react'
import Navbar from '../layout/components/Navbar'
import HeroMakersSection from '../components/About/HeroMakersSection'
import WhoWeAreSection from '../components/About/WhoWeAreSection'
import AboutTheFounder from '../components/About/AboutTheFounder'
import FoundersNoteSection from '../components/About/FoundersNoteSection '
import FaqSection from '../components/Home/FaqSection'
import AboutTheFounder2 from '../components/About/AboutTheFounder2'
import TeamOfEvosBuildcon from '../components/About/TeamOfEvosBuildcon'
import LeadershipCard from '../components/About/LeadershipCard'
import EvosVision2050Section from '../components/About/EvosVision2050Section'

const About = () => {
  return (
    <>
      <div className="relative ">
        <Navbar />
        <HeroMakersSection />
      </div>

      <WhoWeAreSection />
      <AboutTheFounder />
      <FoundersNoteSection />
      <AboutTheFounder2 />
      <TeamOfEvosBuildcon />
      <LeadershipCard />
      <EvosVision2050Section />
      <FaqSection />
    </>
  )
}

export default About