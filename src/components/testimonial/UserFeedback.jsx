import React, { useRef, useState } from "react";
import CountUp from "react-countup";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { motion, AnimatePresence } from "framer-motion";
import {
  HiOutlineBriefcase,
  HiOutlineOfficeBuilding,
  HiOutlineUserAdd,
  HiOutlineSparkles,
  HiStar,
  HiOutlineArrowLeft,
  HiOutlineArrowRight,
} from "react-icons/hi";

// Stat cards data
const stats = [
  {
    label: "Live Jobs",
    value: 100,
    suffix: "",
    icon: <HiOutlineBriefcase className="w-8 h-8 text-cyan-500" />,
    color: "from-cyan-400 via-blue-300 to-teal-200",
  },
  {
    label: "Companies",
    value: 30,
    suffix: "+",
    icon: <HiOutlineOfficeBuilding className="w-8 h-8 text-violet-500" />,
    color: "from-violet-400 via-fuchsia-300 to-indigo-200",
  },
  {
    label: "Candidates",
    value: 1000,
    suffix: "+",
    icon: <HiOutlineUserAdd className="w-8 h-8 text-green-500" />,
    color: "from-green-400 via-lime-200 to-emerald-200",
  },
  {
    label: "New Jobs",
    value: 200,
    suffix: "+",
    icon: <HiOutlineSparkles className="w-8 h-8 text-yellow-500" />,
    color: "from-yellow-300 via-orange-200 to-pink-200",
  },
];

// Testimonial data
const testimonials = [
  {
    name: "Samuel Hungary",
    role: "PHP Developer",
    avatar: "https://randomuser.me/api/portraits/men/31.jpg",
    rating: 4.5,
    text:
      'On the other hand, we denounce with righteous indignation and dislike men who are so beguiled and demoralized by the charms of pleasure of the moment, so blinded by desire".',
  },
  {
    name: "Emily Watson",
    role: "UI/UX Designer",
    avatar: "https://randomuser.me/api/portraits/women/32.jpg",
    rating: 5,
    text: "I absolutely love this platform! It has changed my career for the better. The jobs are genuine and the process is super smooth.",
  },
  {
    name: "John Carter",
    role: "Frontend Developer",
    avatar: "https://randomuser.me/api/portraits/men/36.jpg",
    rating: 4,
    text: "Great community and amazing opportunities. I always recommend this to my friends looking for jobs.",
  },
];

// Render stars with half support
function Stars({ rating }) {
  const stars = [];
  let r = rating;
  for (let i = 0; i < 5; i++) {
    if (r >= 1) {
      stars.push(<HiStar key={i} className="inline text-yellow-400 drop-shadow-sm" />);
    } else if (r >= 0.5) {
      stars.push(
        <HiStar
          key={i}
          className="inline text-yellow-400 drop-shadow-sm"
          style={{ clipPath: "inset(0 50% 0 0)" }}
        />
      );
    } else {
      stars.push(<HiStar key={i} className="inline text-gray-300" />);
    }
    r--;
  }
  return <span>{stars}</span>;
}

// Framer Motion Variants
const statVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.18 + 0.2,
      duration: 0.6,
      type: "spring",
      bounce: 0.17,
    },
  }),
};
const headingVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, type: "spring" } },
};
const testimonialVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, type: "spring", bounce: 0.2 } },
  exit: { opacity: 0, y: -40, transition: { duration: 0.35 } },
};

const UserFeedback = () => {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="w-full mt-13 pt-14 bg-gradient-to-br from-[#f5f8fd] via-[#e9f1fa] to-[#fdf6f6] relative overflow-hidden">
      {/* Decorative background gradient */}
      <div className="absolute -top-20 left-0 w-1/2 h-96 bg-gradient-to-r from-cyan-200/40 to-transparent blur-2xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Title and Subtitle */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.6 }}
          variants={headingVariants}
        >
          <h2 className="text-4xl md:text-4xl font-bold mb-3 tracking-tight">
            Our Users{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-violet-500 to-sky-400 drop-shadow-lg">
              Feedback
            </span>
          </h2>
          <p className="text-gray-500 mb-2 text-sm">
            To choose your trending job dream &amp; to make future bright.
          </p>
        </motion.div>
        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Stats Left Side */}
          <div className="grid grid-cols-2 gap-8 mt-4 md:-mt-13 mx-auto max-w-lg">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                className="flex items-center bg-white/60 rounded-3xl shadow-xl p-6 gap-4 hover:scale-[1.03] transition-transform border border-white/70 glassmorphism-card"
                style={{
                  minWidth: 0,
                  backdropFilter: "blur(6px)",
                }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false, amount: 0.3 }}
                custom={i}
                variants={statVariants}
              >
                {/* Animated Diamond icon */}
                <div className={`w-16 h-16 flex items-center justify-center rotate-45 shadow-sm bg-gradient-to-br ${s.color} border-4 border-white/50`}>
                  <span className="-rotate-45">{s.icon}</span>
                </div>
                <div>
                  <div className="text-gray-500 text-xs font-bold uppercase tracking-wide mb-1">
                    {s.label}
                  </div>
                  <div className="text-3xl md:text-2xl font-bold text-gray-900 flex items-end leading-tight">
                    <CountUp
                      end={s.value}
                      duration={2.5}
                      separator=","
                      className="inline"
                    />
                    <span className="ml-1 text-xl md:text-2xl text-cyan-400">
                      {s.suffix}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
          {/* Testimonials */}
          <div className="relative flex justify-center">
            <div className="w-full max-w-xl">
              <Swiper
                modules={[Navigation, Autoplay]}
                spaceBetween={18}
                slidesPerView={1}
                loop={true}
                autoplay={{ delay: 4500, disableOnInteraction: false }}
                navigation={{
                  nextEl: ".testimonial-next",
                  prevEl: ".testimonial-prev",
                }}
                onSwiper={(swiper) => (swiperRef.current = swiper)}
                onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                className="!pb-16"
              >
                {testimonials.map((t, idx) => (
                  <SwiperSlide key={idx}>
                    <AnimatePresence mode="wait">
                      {activeIndex === idx && (
                        <motion.div
                          key={idx}
                          variants={testimonialVariants}
                          initial="hidden"
                          animate="visible"
                          exit="exit"
                          className={`relative bg-white/80 rounded-3xl px-8 py-10 glassmorphism-card border-2 transition-all
                            ${activeIndex === idx ? "border-cyan-400/80 shadow-cyan-100" : "border-transparent"}
                          `}
                        >
                          {/* Avatar */}
                          <div className="flex items-center mb-2 gap-3">
                            <img
                              src={t.avatar}
                              alt={t.name}
                              className="w-16 h-16 rounded-full border-4 border-cyan-200 shadow-lg object-cover"
                            />
                            <div>
                              <div className="font-bold text-gray-900 text-lg">
                                {t.name}
                              </div>
                              <div className="text-xs text-gray-500 font-medium">
                                {t.role}
                              </div>
                            </div>
                            <div className="ml-auto">
                              <Stars rating={t.rating} />
                            </div>
                          </div>
                          {/* Text */}
                          <div className="text-lg text-gray-700 mt-5 leading-relaxed font-medium italic relative z-10">
                            <span className="text-3xl text-cyan-400 absolute -left-6 -top-6 opacity-20 font-serif select-none">
                              &ldquo;
                            </span>
                            {t.text}
                            <span className="text-3xl text-cyan-400 absolute -right-6 -bottom-2 opacity-20 font-serif select-none">
                              &rdquo;
                            </span>
                          </div>
                          {/* Slide index */}
                          <div className="flex items-center mt-8 gap-4">
                            <span className="text-cyan-500 font-semibold border-b-2 border-cyan-400 pb-0.5 text-lg">
                              {activeIndex + 1}
                            </span>
                            <span className="text-gray-400 font-medium">
                              / {testimonials.length}
                            </span>
                          </div>
                          {/* Nav buttons */}
                          <div className="absolute bottom-4 right-6 flex gap-4 z-20">
                            <button
                              className="testimonial-prev w-12 h-12 rounded-full shadow-xl border-2 border-cyan-200 flex items-center justify-center text-cyan-600 hover:bg-cyan-100 hover:scale-110 transition-all bg-white/70"
                              aria-label="Previous"
                              type="button"
                            >
                              <HiOutlineArrowLeft className="w-6 h-6" />
                            </button>
                            <button
                              className="testimonial-next w-12 h-12 rounded-full shadow-xl border-2 border-cyan-200 flex items-center justify-center text-cyan-600 hover:bg-cyan-100 hover:scale-110 transition-all bg-white/70"
                              aria-label="Next"
                              type="button"
                            >
                              <HiOutlineArrowRight className="w-6 h-6" />
                            </button>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Glassmorphism helper (optional if you want extra glass effect)
/*
.glassmorphism-card {
  backdrop-filter: blur(10px) saturate(120%);
  background-color: rgba(255,255,255,0.7);
  box-shadow: 0 4px 24px 0 rgba(38, 174, 228, 0.10);
}
*/

export default UserFeedback;
