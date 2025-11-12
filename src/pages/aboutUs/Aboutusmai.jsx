import React from "react";
import { motion } from "framer-motion";
import aboutImage from "/faqImg.webp"; 
import Founder from "/carajeshverma.png"; 

const Aboutusmain = () => (
    <section className="bg-[#0a171c] text-white py-16 px-4 font-poppins">
        <div className="max-w-6xl mx-auto space-y-16">

            {/* Split About Intro */}
            <motion.div
                className="flex flex-col md:flex-row items-center gap-10"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <div className="flex-1">
                    <img
                        src={aboutImage}
                        alt="About Us"
                        className="w-full h-full rounded-2xl object-cover shadow-xl"
                    />
                </div>
                <div className="flex-1 space-y-6 text-center md:text-left">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-teal-400">
                        About Us
                    </h2>
                    <p className="text-gray-300 text-lg leading-relaxed">
                        Gajanan Skilltech Limited is dedicated to empowering youth and transforming lives through skill development, employability enhancement, and industry-relevant training.
                    </p>
                    <p className="text-gray-400 text-base">
                        Founded to bridge the gap between education and employment, we actively implement schemes like <span className="text-orange-400 font-semibold">DDUGKY</span> & <span className="text-orange-400 font-semibold">PMKVY</span>, and offer consultancy and support to partner institutions and training providers.
                    </p>
                </div>
            </motion.div>

            {/* Philosophy */}
            <motion.div
                className="space-y-4 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
            >
                <h3 className="text-2xl font-semibold text-orange-400">
                    Our Philosophy
                </h3>
                <p className="text-gray-400 max-w-3xl mx-auto">
                    We believe skilling is the first step to nation-building. Our comprehensive ecosystem not only trains youth but ensures their placement across industries, working closely with NGOs, colleges, and corporates to match real-world demands.
                </p>
            </motion.div>
            {/* Founder Section */}
            <motion.div
                className="flex flex-col md:flex-row items-center gap-8 bg-[#092024] border border-[#1e3642] p-8 rounded-xl max-w-5xl mx-auto mt-8"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.8 }}
                viewport={{ once: true }}
            >
                <img
                    src={Founder}
                    alt="Founder"
                    className="w-40 h-40 rounded-full object-cover border-4 border-teal-400 shadow-lg"
                />
                <div className="space-y-3 text-center md:text-left">
                    <h4 className="text-2xl font-bold text-teal-400">Our Founder</h4>
                    <p className="text-gray-300">
                        CA Rajesh Kumar Verma founded GSL with a vision to empower India's youth. His mission is to equip individuals with practical skills and help them build sustainable, rewarding careers across industries.
                    </p>
                    <p className="text-gray-400 text-sm italic">
                        “Empowering youth is the key to a stronger, self-reliant India.”
                    </p>
                </div>
            </motion.div>

            {/* Core Services */}
            <motion.div
                className="space-y-6 text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
            >
                <h3 className="text-2xl font-semibold text-teal-400">
                    Our Core Services
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-gray-300 max-w-5xl mx-auto text-left">
                    {[
                        "Implementation of Skill Development Projects under DDUGKY, PMKVY & other schemes",
                        "Consultancy for NGOs, PIAs, and Training Institutions",
                        "Placement Support for Students of colleges and institutes",
                        "Recruitment & Training Support for Corporates across sectors",
                        "Career Counseling & Aptitude Testing for career paths",
                        "Paid Industry-Oriented Courses ensuring job-readiness",
                    ].map((item, idx) => (
                        <li
                            key={idx}
                            className="bg-[#092024] border border-[#1e3642] rounded-xl p-4 hover:border-teal-400 transition-all"
                        >
                            <span className="text-orange-400 font-bold text-lg mr-2">✔</span>{item}
                        </li>
                    ))}
                </ul>
                <p className="text-gray-400 max-w-4xl mx-auto">
                    We're also developing a digital platform to connect candidates, employers, training partners, and institutions — bringing the entire skill ecosystem together.
                </p>
            </motion.div>

            {/* Vision & Mission Cards */}
            <motion.div
                className="flex flex-col md:flex-row justify-center gap-8 items-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
            >
                <div className="bg-teal-400 text-[#0a171c] p-6 rounded-xl w-full md:w-1/2 shadow-lg hover:scale-105 transition-transform">
                    <h4 className="text-2xl font-bold mb-2">Our Vision</h4>
                    <p className="text-base leading-relaxed">
                        To become a trusted national partner transforming the skill development landscape through innovation, collaboration, and youth empowerment.
                    </p>
                </div>
                <div className="bg-orange-400 text-[#0a171c] p-6 rounded-xl w-full md:w-1/2 shadow-lg hover:scale-105 transition-transform">
                    <h4 className="text-2xl font-bold mb-2">Our Mission</h4>
                    <p className="text-base leading-relaxed">
                        To skill, certify, and place 1 lakh+ youth in 5 years by bridging the gap between potential and opportunity.
                    </p>
                </div>
            </motion.div>


        </div>
    </section>
);

export default Aboutusmain;
