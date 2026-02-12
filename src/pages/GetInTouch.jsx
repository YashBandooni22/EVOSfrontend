import React from 'react'
import ContactSection from '../components/GetInTouch/ContactSection'
import Navbar from '../layout/components/Navbar'
import ProjectHeader from '../components/ProjectList/ProjectHeader'

const GetInTouch = () => {
  return (
    <>
    <div className='h-screen'>
    <Navbar/>
    <ProjectHeader/>
    </div>
    <ContactSection/>
    </>
  )
}

export default GetInTouch