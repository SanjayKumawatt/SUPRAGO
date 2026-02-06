import React from 'react'
import Hero from '../Components/Hero'
import AboutSection from '../Components/About'
import AboutCompany from '../Components/AboutCompany'
import ServicesSection from '../Components/ServicesSection'
import TrainingSection from '../Components/Training'
import CTASection from '../Components/CTA'

const Home = () => {
  return (
    <div>
        <Hero/>
        <AboutSection/>
        <AboutCompany/>
        <ServicesSection/>
        <TrainingSection/>
        <CTASection/>
    </div>
  )
}

export default Home