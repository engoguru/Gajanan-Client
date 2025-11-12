import React from "react";
import { motion } from "framer-motion";
import men from "/amit.png";
import bgImg from "/banner.webp";
import { Link } from "react-router-dom";

const FindJob = () => {
  return (
    <section className="mt-10 md:mt-28 px-3 md:px-0 w-full flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="w-full max-w-6xl h-full md:h-[260px] rounded-2xl shadow-xl flex flex-col md:flex-row items-center md:items-stretch overflow-visible relative"
        style={{
          background: `url(${bgImg}) no-repeat center center`,
          backgroundSize: "cover",
        }}
      >
        {/* Text Content + Button */}
        <div className="flex-1 flex flex-col justify-center p-6 sm:p-8 md:p-8 z-10">
          <h2 className="text-white text-xl sm:text-2xl md:text-3xl font-semibold mb-5">
            Are You Looking For
            <span className="text-cyan-400 font-bold"> A Dream Job?</span>
          </h2>
          <p className="text-white text-base sm:text-lg font-medium mb-6">
            Make it happen through placement oriented training.
          </p>
          <Link to={`/job-lists`} className="bg-cyan-400 cursor-pointer hover:bg-[#05222E] text-white px-7 py-3 rounded-xl text-lg font-semibold transition-all shadow-lg w-40">
            JOIN US
          </Link>
        </div>
        {/* Image */}
        <div className="flex-1 flex justify-around items-end relative">
          <motion.img
            src={men}
            alt="3D Men"
            className="
              object-cover
              h-[350px] drop-shadow-2xl
              z-20
              -bottom-[22px]
              absolute
              pointer-events-none
              "
            style={{
              filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.22))",
              transform: "perspective(800px) rotateY(-8deg) scale(1.02)",
            }}
            initial={{ scale: 0.92, rotateY: 20 }}
            animate={{ scale: 1, rotateY: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default FindJob;
