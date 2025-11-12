import React, { useState } from "react";
import { HiOutlineChevronDown, HiOutlineChevronUp } from "react-icons/hi2";
import faqimg from "../../src/assets/faqimg.webp"
import { motion, AnimatePresence } from "framer-motion";

// FAQ Data
const faqs = [
  {
    question: "What is Gajanan Skill Tech?",
    answer:
      "Gajanan Skill Tech is a modern platform designed to upskill professionals and students in various technical and soft skills, offering high-quality online courses, certifications, and hands-on learning experiences.",
  },
  {
    question: "Are the courses self-paced or instructor-led?",
    answer:
      "We offer both self-paced courses and live instructor-led training. You can choose your preferred learning format based on your schedule and learning style.",
  },
  {
    question: "Do I get a certificate after completing a course?",
    answer:
      "Yes, upon successful completion of any course, you will receive a verified digital certificate from Gajanan Skill Tech which you can share on LinkedIn and your resume.",
  },
  {
    question: "How can I contact support?",
    answer:
      "Our support team is available via email and live chat. You can reach out any time at support@gajananskilltech.com for assistance.",
  },
  {
    question: "Can I access courses on mobile devices?",
    answer:
      "Absolutely! Our platform is fully responsive, so you can learn on the go from your smartphone, tablet, or desktop.",
  },
];

// Animation variants
const leftImgVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, type: "spring", bounce: 0.18 } },
};
const faqBlockVariant = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.13 + 0.2,
      duration: 0.6,
      type: "spring",
      bounce: 0.18,
    },
  }),
};
const timelineDotVariant = {
  hidden: { opacity: 0, scale: 0.7 },
  visible: (i) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.13 + 0.28,
      duration: 0.5,
      type: "spring",
      bounce: 0.25,
    },
  }),
};

// FAQ Section Component
const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleIndex = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="relative w-full min-h-[80vh] flex items-center justify-center py-10 md:py-16 bg-[#f5f5f5] overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute left-[-50px] top-[-70px] w-60 h-60 bg-cyan-200/30 rounded-full blur-3xl z-0" />
      <div className="absolute right-[-30px] bottom-[-60px] w-44 h-44 bg-green-200/20 rounded-full blur-2xl z-0" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10 md:gap-16">
        {/* Left Image */}
        <motion.div
          className="w-full md:w-[46%] flex-shrink-0 flex items-center justify-center mb-6 md:mb-0"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={leftImgVariant}
        >
          <div className="relative w-full aspect-square max-w-xs md:max-w-sm lg:max-w-md ">
            <img
              src={faqimg}
              alt="Gajanan Skill Tech illustration"
              className="w-full h-[500px] object-cover"
            />
            {/* Optional overlay */}
            {/* <div className="absolute inset-0 bg-gradient-to-t from-cyan-100/60 via-transparent to-transparent" /> */}
          </div>
        </motion.div>

        {/* FAQ Right Side */}
        <motion.div
          className="w-full md:w-[54%]"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.08, delayChildren: 0.2 }
            }
          }}
        >
          {/* Title */}
          <motion.div
            className="text-center md:text-left mb-8 md:mb-12"
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-4xl font-extrabold bg-gradient-to-r from-cyan-500 via-blue-500 to-green-400 bg-clip-text text-transparent drop-shadow-xl mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500 text-base md:text-sm max-w-2xl">
              Explore answers to our most common queries about{" "}
              <span className="font-semibold text-cyan-500">
                Gajanan Skill Tech
              </span>
            </p>
          </motion.div>

          {/* Vertical Stepper FAQ */}
          <div className="flex flex-col gap-6 md:gap-8">
            {faqs.map((item, idx) => (
              <motion.div
                key={idx}
                className="flex items-start group"
                custom={idx}
                variants={faqBlockVariant}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.15 }}
              >
                {/* Timeline */}
                <motion.div
                  className="flex flex-col items-center mr-5"
                  custom={idx}
                  variants={timelineDotVariant}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: false, amount: 0.15 }}
                >
                  <span
                    className={`w-4 h-4 rounded-full border-4 
                      ${
                        openIndex === idx
                          ? "border-cyan-500 bg-white shadow-lg scale-110"
                          : "border-gray-200 bg-white"
                      }
                      transition-all duration-300`}
                  />
                  {/* Line except last item */}
                  {idx < faqs.length - 1 && (
                    <span className="w-[2px] flex-1 bg-gradient-to-b from-cyan-100 to-green-100 opacity-50 mt-1" />
                  )}
                </motion.div>
                {/* FAQ */}
                <div
                  className={`flex-1 rounded-2xl bg-white/70 border border-cyan-100 shadow-md hover:shadow-lg transition-all px-5 md:px-6 py-4 md:py-5 
                    ${
                      openIndex === idx
                        ? "ring-2 ring-cyan-400/40 backdrop-blur-xl"
                        : ""
                    }
                  `}
                >
                  <button
                    className="flex cursor-pointer w-full items-center justify-between focus:outline-none"
                    onClick={() => toggleIndex(idx)}
                    aria-expanded={openIndex === idx}
                  >
                    <span className="text-base md:text-lg lg:text-sm font-semibold text-gray-800 text-left">
                      {item.question}
                    </span>
                    <span>
                      {openIndex === idx ? (
                        <HiOutlineChevronUp className="w-4 h-4 text-cyan-500" />
                      ) : (
                        <HiOutlineChevronDown className="w-4 h-4 text-cyan-400" />
                      )}
                    </span>
                  </button>
                  {/* Animated Answer */}
                  <AnimatePresence>
                    {openIndex === idx && (
                      <motion.div
                        key="content"
                        initial={{ opacity: 0, y: -8, height: 0 }}
                        animate={{ opacity: 1, y: 0, height: "auto" }}
                        exit={{ opacity: 0, y: -8, height: 0 }}
                        transition={{ duration: 0.32, ease: [0.4, 0, 0.2, 1] }}
                        className="overflow-hidden text-gray-700 mt-4 text-sm md:text-base lg:text-sm leading-relaxed"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;
