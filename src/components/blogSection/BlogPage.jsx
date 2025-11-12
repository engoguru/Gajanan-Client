import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Articles } from "./Article";

const categoryColors = {
  Marketing: "bg-cyan-600",
  Design: "bg-purple-700",
  Technology: "bg-teal-600",
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      type: "spring",
      bounce: 0.2,
    },
  }),
};

const BlogPage = () => {
  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      {/* Hero section */}
      <section className="w-full bg-gradient-to-r from-[#0a171c] to-[#0e242f] text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
          <p className="text-gray-300 text-lg">
            Insights, stories, and valuable tips from our team and experts.
          </p>
        </div>
      </section>

      {/* Blog grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true, amount: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        >
          {Articles.map((article, i) => (
            <motion.div
              key={article.id}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{
                scale: 1.035,
                y: -6,
                boxShadow: "0 12px 32px rgba(0,0,0,0.10)",
              }}
              className="bg-white rounded-lg overflow-hidden shadow flex flex-col"
            >
              <div className="relative">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-52 object-cover"
                />
                <span
                  className={`absolute bottom-[-18px] left-1/2 -translate-x-1/2 px-5 py-1 text-white text-sm font-semibold rounded-full shadow-md ${categoryColors[article.category]}`}
                  style={{ zIndex: 10 }}
                >
                  {article.category}
                </span>
              </div>
              <div className="flex-1 flex flex-col pt-8 pb-6 px-5">
                <h3 className="text-lg font-semibold mb-4 text-gray-800 leading-snug">
                  {article.title}
                </h3>
                <div className="flex items-center mt-auto pt-3 border-t border-gray-100">
                  <img
                    src={article.authorImg}
                    alt={article.author}
                    className="w-10 h-10 rounded-full border-2 border-white shadow-md mr-3"
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-gray-700">
                      {article.author}
                    </div>
                    <div className="text-xs text-gray-400">{article.role}</div>
                  </div>
                  <Link
                    to={`/blog/${article.id}`}
                    className="flex items-center text-cyan-500 hover:underline ml-2 text-sm"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 mr-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    Read More
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default BlogPage;
