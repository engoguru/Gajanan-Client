import React from 'react'
import { motion } from "framer-motion";
import { FaLock, FaCheckCircle, FaMoneyBillWave } from "react-icons/fa";

const features = [
  {
    icon: <FaLock className="text-teal-500 text-3xl" />,
    title: "Highly Secured",
    desc: "Implementation of Skill Development Projects under DDUGKY, PMKVY & other schemes"
  },
  {
    icon: <FaCheckCircle className="text-teal-500 text-3xl" />,
    title: "Authentic Source",
    desc: "Consultancy for NGOs, PIAs, and Training Institutions executing government skilling projects"
  },
  {
    icon: <FaMoneyBillWave className="text-teal-500 text-3xl" />,
    title: "Cost Effective",
    desc: "Placement Support for Students of colleges and training institutes."
  },
];

// Animation variants
const featureVariants = {
  hidden: { opacity: 0, x: -40 },
  visible: i => ({
    opacity: 1, x: 0,
    transition: { delay: i * 0.16 + 0.15, duration: 0.55, type: "spring" }
  })
};
const imageVariants = {
  hidden: { opacity: 0, scale: 0.94, x: 40 },
  visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.8, type: "spring" } }
};
const overlayVariants = {
  hidden: { opacity: 0, scale: 0.92, x: 80 },
  visible: { opacity: 1, scale: 1, x: 0, transition: { duration: 0.9, type: "spring", delay: 0.18 } }
};
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, delay: 0.35 } }
};

const AboutGsl = () => {
  return (
    <section className='bg-white  w-full py-20'>
      <div className="mx-auto max-w-7xl flex flex-col lg:flex-row px-4  md:px-16 gap-8">
        {/* Left Side: Content */}
        <div className="flex-1 flex flex-col justify-center">
          {/* Title */}
          <motion.h1
            className="text-4xl md:text-4xl font-bold mb-4"
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.7, type: "spring" }}
          >
            To Know <span className="text-teal-500">About</span> GSL
          </motion.h1>
          {/* Subtitle */}
          <motion.p
            className="text-gray-600 mb-8 max-w-xl"
            initial={{ opacity: 0, y: -15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.7 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            To much valuable feed from our trusted users in world-wide.
          </motion.p>
          {/* Features */}
          <div className="space-y-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                className="flex items-start gap-4"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.28 }}
                custom={i}
                variants={featureVariants}
              >
                <span className="mt-1">{f.icon}</span>
                <div>
                  <p className="font-bold text-lg mb-2">{f.title}</p>
                  <p className="text-gray-600 leading-7">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side: Images & Quality Card */}
        <div className="flex-1 flex flex-col items-center justify-center relative min-h-[430px]">
          {/* Images Stack */}
          <div className="w-full flex justify-center items-center relative h-72 md:h-96">
            <motion.img
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              variants={imageVariants}
              className="rounded-xl w-64 md:w-80 h-64 md:h-[450px] object-cover"
              style={{ position: "absolute", left: 0, top: 0, zIndex: 10 }}
              src="https://www.shutterstock.com/image-photo/indian-professional-business-people-standing-600nw-2452491679.jpg"
              alt="People waiting for interview"
            />
            <motion.img
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.25 }}
              variants={overlayVariants}
              className="rounded-xl w-64 md:w-[auto] h-44 md:h-56 object-cover border-4 border-white"
              style={{
                position: "absolute",
                right: 0,
                top: "20px",
                zIndex: 20,
              }}
              src="https://images.pond5.com/indian-female-office-workers-are-087835439_prevstill.jpeg"
              alt="Women working on laptop"
            />
          </div>
          {/* CARD */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.3 }}
            variants={cardVariants}
            className="bg-[#F5F5F5] absolute bottom-4 -right-[32px] shadow-lg flex items-center py-4 px-3 gap-4 w-[270px] max-w-md mt-10 border-l-4 border-[#00A7AC]"
          >
            <div className="bg-teal-100 rounded-full p-3 flex items-center justify-center">
              {/* Replace with svg for quality icon */}
              <svg className="w-8 h-8 text-teal-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M9 12l2 2l4-4" strokeLinecap="round" strokeLinejoin="round"/>
                <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
            <div>
              <span className="font-bold text-[12px] text-teal-500">Best Quality </span>
              <span className="font-bold text-sm">For Jobs Site</span>
              <p className="text-gray-600 text-[12px] mt-1">
                To Make Sure Your Job Opportunity.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AboutGsl;
