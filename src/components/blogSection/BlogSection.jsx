import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Articles } from "./Article";


const categoryColors = {
  Marketing: "bg-cyan-600",
  Design: "bg-purple-700",
  Technology: "bg-teal-600",
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: i => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12 + 0.1, duration: 0.7, type: "spring", bounce: 0.22 },
  }),
};

const BlogSection = () => (
  <section className="w-full py-12 bg-[#F8F8F8]">
    <div className="max-w-7xl mx-auto px-4">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.6 }}
        className="text-3xl md:text-4xl font-bold text-center mb-3"
      >
        Our Recent <span className="text-cyan-500">Articles</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: -10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15 }}
        viewport={{ once: true, amount: 0.5 }}
        className="text-gray-500 text-center mb-8"
      >
        Valuable insights from our experts.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {Articles.map((article, i) => (
          <motion.div
            key={article.id}
            className="rounded-lg overflow-hidden flex flex-col h-full bg-white shadow"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.2 }}
            custom={i}
            variants={cardVariants}
            whileHover={{ scale: 1.035, y: -6, boxShadow: "0 12px 32px rgba(0,0,0,0.10)" }}
            transition={{ type: "spring", stiffness: 250, damping: 16 }}
          >
            <div className="relative">
              <img src={article.image} alt={article.title} className="w-full h-48 object-cover" />
              <span
                className={`absolute bottom-[-18px] left-1/2 -translate-x-1/2 px-5 py-1 text-white text-sm font-semibold rounded-full shadow-md ${categoryColors[article.category]}`}
                style={{ zIndex: 10 }}
              >
                {article.category}
              </span>
            </div>
            <div className="flex-1 flex flex-col pt-8 pb-6 px-5">
              <h3 className="text-lg font-semibold mb-4 text-gray-800 leading-snug">{article.title}</h3>
              <div className="flex items-center mt-auto pt-3 border-t border-gray-100">
                <img src={article.authorImg} alt={article.author} className="w-10 h-10 rounded-full border-2 border-white shadow-md mr-3" />
                <div className="flex-1">
                  <div className="font-semibold text-gray-700">{article.author}</div>
                  <div className="text-xs text-gray-400">{article.role}</div>
                </div>
                <Link to={`/blog/${article.id}`} className="flex items-center text-cyan-500 hover:underline ml-2 text-sm">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                  View Details
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BlogSection;
