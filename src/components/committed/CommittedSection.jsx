import React from 'react'
import { motion } from 'framer-motion'

const CommittedSection = () => {
  return (
    <section className="px-4 md:px-16 py-12 bg-white text-black">
      <div className="flex flex-col md:flex-row gap-10 items-start max-w-7xl mx-auto">
        {/* Left Side Title */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="md:w-1/2"
        >
          <h2 className="text-4xl md:text-4xl leading-tight tracking-tight">
            Committed to <br />
            Democratizing <br />
            Opportunity
          </h2>
        </motion.div>

        {/* Right Side Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="md:w-1/ text-gray-700 text-sm md:text-base space-y-4"
        >
          <p>
            While studying at MNNIT Allahabad Gajanan SkillTech Limited founders Rahul Veerwal and Sumit Gupta discovered
            the imploding campus placement system for students due to the skills gap present across India.
            Students were unable to secure quality opportunities in a saturated job market.
          </p>
          <p>
            They recognized that the potential of AI/ML technology could bridge this employability gap faced by
            Talent Acquisition and Campus Recruiters and built the foundations of Gajanan SkillTech Limited.
          </p>
          <p>
            College & University Training and Placement Coordinators rapidly took interest in the business model
            and became official partners. Corporates, although harder to crack due to a multitude of options
            available in the market, are quickly seeing the unique value proposition the tech platform has to offer,
            especially with its candidate-matching tech. Gajanan SkillTech Limited was created to ensure that all college students
            have equal access to meaningful careers.
          </p>
          <p>
            Since our 2019 founding in Gurugram, our network of colleges and employer partners has positively
            impacted student career options.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default CommittedSection