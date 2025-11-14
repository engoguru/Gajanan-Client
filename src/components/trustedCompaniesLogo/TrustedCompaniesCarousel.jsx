import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/autoplay';

const companies = [
  {
    logo: '/ngoiguru.webp',
  },
  {
    logo: '/Bokketo.png',
  },
  {
    logo: '/iccs.webp',
  },

  {
    logo: '/mjs.png',
  },
  {
    logo: '/pcpl.png',
  },
  {
    logo: '/iccs.webp',
  },
  {
    logo: '/riya.png',
  },
  {
    logo: '/sfpl.png',
  },


];

const TrustedCompaniesCarousel = () => {
  return (
    <section className='bg-[#F8F8F8] py-24'>
      <div className="mx-auto max-w-6xl flex flex-col">
        <div className="flex flex-col mb-10">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center"
          >
            <span className="text-lg md:text-xl font-medium text-gray-800 mr-4 px-2">
              Our Trusted Partners
            </span>
            <span className="h-0.5 w-24 bg-cyan-200 rounded"></span>
          </motion.div>
        </div>

        <Swiper
          slidesPerView={2}
          spaceBetween={44}
          loop={true}
          autoplay={{
            delay: 2200,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: {
              slidesPerView: 4,
            },
            1024: {
              slidesPerView: 5,
            },
            1280: {
              slidesPerView: 7,
            },
          }}
          modules={[Autoplay]}
          className="w-full max-w-7xl px-2"
        >
          {companies.map((company, i) => (
            <SwiperSlide key={company.name}>
              <motion.div
                className="flex flex-col  items-center"
              >
                <img
                  src={company.logo}
                  className="h-13 md:h-20 sm:h-15 w-auto object-contain transition-transform duration-300"
                  draggable="false"
                />
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}


export default TrustedCompaniesCarousel;