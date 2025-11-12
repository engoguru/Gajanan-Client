import React from "react";
import { motion } from "framer-motion";

// Animation variants
const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.16,
      duration: 0.7,
      type: "spring",
      bounce: 0.22
    }
  }),
};

const arrowVariants = {
  hidden: { opacity: 0, x: 40 },
  visible: i => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: i * 0.16 + 0.13,
      duration: 0.7,
      type: "spring",
      bounce: 0.18
    }
  }),
};

const ProcessSteps = ({ steps, title, description }) => (
  <section className="bg-[#0a171c] py-10 md:py-16">
    <div className="max-w-6xl mx-auto flex flex-col items-center px-4">
      {/* Heading */}
      <motion.h2
        className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white mb-3 tracking-wide text-center"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.18 }}
        viewport={{ once: true, amount: 0.5 }}
      >
        {title}
      </motion.h2>
      <motion.p
        className="text-base sm:text-md text-gray-400 mb-8 md:mb-12 text-center"
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true, amount: 0.4 }}
      >
        {description}
      </motion.p>

      {/* Steps */}
      <div className="w-full flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6 overflow-x-auto md:overflow-x-visible py-2 md:py-0 snap-x snap-mandatory md:snap-none">
        {(steps || []).map((step, idx) => (
          <React.Fragment key={idx}>
            <motion.div
              custom={idx}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.24 }}
              className={`cursor-pointer relative flex flex-col items-center text-center rounded-xl px-6 py-8 min-w-[260px] max-w-[320px] flex-1 shadow-lg transition-all duration-300 snap-center md:min-w-[240px] ${idx === steps.length - 1
                ? "hover:bg-orange-400 bg-teal-500 border-0 text-white"
                : "bg-[#092024] border border-[#1e3642] hover:border-cyan-400"
                }`}
              whileHover={{
                scale: 1.05,
                boxShadow: "0 12px 28px 0 rgba(0,255,255,0.10)",
                transition: { duration: 0.25 }
              }}
            >
              <div className={`mb-5 flex items-center justify-center rounded-full border-2 ${idx === steps.length - 1 ? "border-white bg-white" : "border-cyan-400"
                } w-16 h-16 md:w-20 md:h-20`}>
                {step.icon}
              </div>
              <div className={`font-bold text-lg mb-2 md:mb-3 ${idx === steps.length - 1 ? "text-white drop-shadow" : "text-white"}`}>
                {step.title}
              </div>
              <div className={`text-cyan-100 text-sm md:text-sm ${idx === steps.length - 1 ? "text-white/90" : ""}`}>
                {step.desc}
              </div>
            </motion.div>

            {/* Number & Arrow */}
            {idx < steps.length - 1 && (
              <motion.div
                custom={idx}
                variants={arrowVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.2 }}
                className="flex flex-col items-center justify-center min-w-[42px] md:min-w-[56px] select-none pt-2 md:pt-0"
              >
                <div className="text-cyan-900 font-bold text-lg md:text-2xl mb-1">{`0${idx + 2}`}</div>
                <svg width="32" height="20" viewBox="0 0 56 32" className="mx-2 hidden md:block" fill="none">
                  <path d="M0 16h48m0 0l-7-7m7 7l-7 7" stroke="#1e3642" strokeWidth="2" />
                </svg>
                <svg width="24" height="10" viewBox="0 0 32 10" className="mx-2 md:hidden" fill="none">
                  <path d="M0 5h24m0 0l-4-4m4 4l-4 4" stroke="#1e3642" strokeWidth="1.5" />
                </svg>
              </motion.div>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  </section>
);

export default ProcessSteps;
