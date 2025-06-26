import React from 'react'
import HeroSection from '../../components/hero/Herosection'
import JobPortalUI from '../../components/Jobportal/Jobportal'
import FAQSection from '../../components/Faq/Faq'
import IndustriesGrid from '../../components/Indeustries/Industries'
import OurValuesTimeline from '../../components/ourvalues/Ourvalues'
import ReasonsAndTestimonials from '../../components/Testimonails/Testimonials'

const Hompage = () => {
  return (
    <div>
      <HeroSection />
      <JobPortalUI />
      <FAQSection />
      <IndustriesGrid />
      <ReasonsAndTestimonials />
    </div>
  )
}

export default Hompage