import React from "react";
import { Carousel } from "react-responsive-carousel";
import { motion } from "framer-motion";
import "react-responsive-carousel/lib/styles/carousel.min.css"; // Default styles
import banImg from "../../assets/banner.jpg"

const slides = [
  {
    img: banImg,
    heading: "Gajanan SkillTech Ltd.",
    text: "is not just a platform. It is an ecosystem that encircles career paths for millions of students.",
  },
  // Add more slides if needed
];

const HeroCarousel = () => {
  return (
    <div className="relative w-full h-[75vh] bg-gray-100">
      <Carousel
        showThumbs={false}
        showIndicators={false} 
        infiniteLoop
        autoPlay
        interval={5000}
        showStatus={false}
        showArrows={false}
      >
        {slides.map((slide, index) => (
          <div key={index} className="relative h-[75vh] w-full">
            <img
              src={slide.img}
              alt="slide"
              className="object-cover w-full h-screen"
            />
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="absolute bottom-5 left-1/2 transform -translate-x-1/2 bg-white/70 backdrop-blur-md px-6 py-4 rounded-2xl max-w-7xl text-center"
            >
              <h2 className="text-md sm:text-md font-bold text-black leading-8">
                {slide.heading}{" "}
                <span className="font-medium text-gray-800">{slide.text}</span>
              </h2>
            </motion.div>
          </div>
        ))}
      </Carousel>
    </div>
  );
};

export default HeroCarousel;
