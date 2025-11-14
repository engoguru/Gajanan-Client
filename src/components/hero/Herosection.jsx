import React,{useState} from "react";
import { motion } from "framer-motion";
import bannerBg from "/banner.webp";
import banRightImg from "/banRightImg.png";
import { Bookmark } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { useNavigate } from "react-router-dom";
const leftVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } } };
const fadeInUp = { hidden: { opacity: 0, y: 44 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } } };
const rightVariants = { hidden: { opacity: 0, x: 40 }, visible: { opacity: 1, x: 0, transition: { duration: 0.85, type: "spring" } } };

const highlights = [
  "Placement-Driven Skill Training Under DDUGKY, PMKVY & More",
  "Industry-Aligned Paid Courses for Career Success by GSL",
  "Recruitment & Training Support for Corporates Across Sectors",
  "Placement Support to Colleges & Educational Institutions",
  "Free Aptitude Tests & Personalized Career Counselling",
  "Consultancy Services for NGOs & Training Providers by GSL",
  "End-to-End Support: Mobilization, Training, Certification, Placement",
];

const   HeroCarousel = () => {
   const [query, setQuery] = useState("");
  const navigate = useNavigate();

  
  const handleSearch = () => {
    if (query.trim()) {
      navigate(`/all-job?query=${encodeURIComponent(query)}`);
    }
  };
  return (
    <div
      className="relative w-full min-h-[100vh] flex items-center overflow-hidden"
      style={{ background: `url(${bannerBg})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center" }}
    >
      <div className="container mx-auto relative z-10 px-4 flex flex-col lg:flex-row items-center justify-between gap-12 py-10">
        {/* Left Content */}
        <motion.div
          className="w-full lg:w-1/2 lg:text-left"
          variants={leftVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div className="w-full md:max-w-2xl mb-4" variants={fadeInUp}>
            <Swiper
              modules={[Autoplay]}
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              loop
              slidesPerView={1}
              className="w-full text-white text-xl sm:text-2xl md:text-4xl lg:text:5xl font-bold"
            >
              {highlights.map((text, idx) => {
                const words = text.split(" ");
                const lastWord = words.pop();
                const rest = words.join(" ");
                return (
                  <SwiperSlide key={idx}>
                    <p className="md:leading-15 font-sans  ">
                      {rest} <span className="text-teal-400">{lastWord}</span>
                    </p>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </motion.div>

          {/* Search Bar */}
          <motion.div className="w-full  xl:mt-10 flex justify-center lg:justify-start" variants={fadeInUp}>
            <div className="w-full max-w-lg">
              <div className="bg-white rounded-2xl shadow-lg flex items-center px-2 py-2 md:px-4 md:py-3">
                <span className="pl-2 pr-1 text-teal-500 hidden sm:flex">
                  <svg width="22" height="22" fill="none" stroke="currentColor" aria-label="Job search icon">
                    <rect x="3" y="8" width="16" height="10" rx="2" />
                    <path d="M7 12v4M11 12v4M15 12v4" />
                  </svg>
                </span>
                <input
                  type="text"
                  className="flex-1 outline-none border-none text-base bg-transparent px-2 py-2 md:py-3 focus:ring-2 focus:ring-teal-400 rounded-xl transition"
                  placeholder="What jobs are you looking for?"
                  aria-label="Job Search"
                  value={query}
        onChange={(e) => setQuery(e.target.value)}
                />
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  className="flex-shrink-0 bg-teal-500 text-white font-semibold px-4 md:px-6 py-2 md:py-2.5 rounded-xl ml-2 hover:bg-teal-600 transition focus:outline-none focus:ring-2 focus:ring-teal-400"
                  aria-label="Search"
                >
                  <span className="inline-flex items-center">
                    <svg className="mr-2 hidden sm:block" width="18" height="18" fill="none" stroke="currentColor" aria-hidden="true">
                      <circle cx="8" cy="8" r="7" />
                      <path d="M14 14l-3-3" />
                    </svg>
                    <span className="text-sm md:text-base"  onClick={handleSearch}>Search</span>
                  </span>
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Suggested Tags */}
          <motion.div className="flex flex-wrap mt-4 gap-2 items-center justify-center lg:justify-start" variants={fadeInUp}>
            <span className="font-semibold text-teal-700 text-sm flex"><Bookmark className="mr-1" /> Suggested Tag :</span>
            <span className="text-gray-500 text-sm">Engineering,</span>
            <span className="text-gray-500 text-sm">Marketing,</span>
            <span className="text-gray-500 text-sm">UI/UX Design,</span>
            <span className="text-gray-500 text-sm">Data Analyst,</span>
            <span className="text-gray-500 text-sm">Programming</span>
          </motion.div>

          {/* Users Row */}
          <motion.div className="ml-4 mt-9 flex items-center gap-3" variants={fadeInUp}>
            {[...Array(5)].map((_, i) => (
              <motion.img
                key={i}
                src={`https://randomuser.me/api/portraits/men/${i + 20}.jpg`}
                alt="User"
                className="w-10 h-10 rounded-full border-2 border-white -ml-5"
                animate={{ y: [0, -6, 0] }}
                transition={{
                  duration: 2.2 + i * 0.3,
                  repeat: Infinity,
                  repeatType: "loop",
                  ease: "easeInOut",
                  delay: 0.3 * i,
                }}
              />
            ))}
            <motion.span
              className="bg-white shadow px-3 py-1 text-teal-600 font-semibold rounded-xl ml-2 text-xs"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 2 }}
            >
              21k Users
            </motion.span>
          </motion.div>
          <motion.p className="text-white text-sm mt-4 mb-4" variants={fadeInUp}>
            Too Many People Have Connected With Us!
          </motion.p>
        </motion.div>

        {/* Right Side Image */}
        <motion.div
          className="w-full lg:w-1/2 flex justify-center relative"
          variants={rightVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <div className="relative w-full max-w-xs sm:max-w-sm md:max-w-md xl:max-w-lg">
            <img
              src={banRightImg}
              alt="Businessmen with laptop"
              className="w-full h-52 xs:h-64 sm:h-72 md:h-[320px] lg:h-[420px] xl:h-[530px] rounded-2xl sm:rounded-3xl object-contain sm:object-cover transition-all duration-300"
            />
            <motion.div
              className="absolute top-10 -left-10 w-20 h-20 rounded-full border-8 border-teal-100 opacity-50"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 3, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-0 right-0 w-20 h-20 bg-teal-100 rounded-full opacity-60"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, repeatType: "loop", ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroCarousel;
