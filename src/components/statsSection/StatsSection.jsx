import React from "react";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { FaBriefcase, FaBuilding, FaUserFriends, FaGift } from "react-icons/fa";

const stats = [
  {
    icon: FaBriefcase,
    label: "Live Jobs",
    value: 100,
    suffix: "+",
  },
  {
    icon: FaBuilding,
    label: "Companies",
    value: 30,
    suffix: " +",
  },
  {
    icon: FaUserFriends,
    label: "Candidates",
    value: 1,
    suffix: " K+",
  },
  {
    icon: FaGift,
    label: "New Jobs",
    value: 200,
    suffix: " +",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.16,
      duration: 0.55,
      type: "spring",
      bounce: 0.18,
    },
  }),
};

const StatsSection = () => (
  <div className="w-full bg-[#EFF3F2] py-14">
    <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          custom={i}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={fadeUp}
          className={`
            group
            flex flex-col md:flex-row items-center md:items-center
            px-4 py-6 bg-transparent w-full relative
            transition-colors
          `}
        >
          {/* Animated Icon Wrapper */}
          <motion.div
            whileHover={{
              scale: 1.13,
              rotate: 8,
              boxShadow: "0 8px 32px 0 rgba(0,167,172,0.18)",
            }}
            transition={{ type: "spring", stiffness: 340, damping: 13 }}
            className="
              bg-white group-hover:bg-[#00A7AC]
              rounded-full shadow-md flex items-center justify-center
              w-16 h-16 mb-3 md:mb-0 md:mr-4
              transition-all duration-300
              cursor-pointer
            "
          >
            {React.createElement(stat.icon, {
              size: 35,
              className: "text-[#00A7AC] group-hover:text-white transition-colors duration-300",
            })}
          </motion.div>
          <div className="text-center md:text-left">
            <div className="font-medium text-[#1c1c1c] text-base mb-1">
              {stat.label}
            </div>
            <div className="text-[#00A7AC] font-bold text-xl md:text-3xl">
              <CountUp end={stat.value} duration={2.5} separator="," />
              <span className="text-[#00A7AC] font-bold text-xl md:text-2xl">
                {stat.suffix}
              </span>
            </div>
          </div>
          {/* Vertical Divider */}
          {i !== stats.length - 1 && (
            <div className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 h-12 border-r border-[#C4CFCE]"></div>
          )}
        </motion.div>
      ))}
    </div>
  </div>
);

export default StatsSection;
