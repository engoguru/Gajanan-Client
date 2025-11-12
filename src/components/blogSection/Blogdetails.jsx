import React from "react";
import { useParams, Link } from "react-router-dom";
import { Articles } from "./Article";

const BlogDetails = () => {
  const { id } = useParams();
  const article = Articles.find((a) => a.id.toString() === id);

  if (!article) {
    return (
      <div className="py-20 text-center text-gray-700">
        <h2 className="text-3xl font-bold mb-4">Article Not Found</h2>
        <Link to="/" className="text-cyan-500 hover:underline">Back to Blog</Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F8F8] min-h-screen py-12 px-4 font-poppins">
      <div className="max-w-4xl mx-auto bg-white rounded-lg overflow-hidden shadow-md">
        <img src={article.image} alt={article.title} className="w-full h-80 object-cover" />
        <div className="p-6 space-y-4">
          <h1 className="text-3xl font-bold text-gray-800">{article.title}</h1>
          <p className="text-gray-600">{article.category}</p>
          <div className="flex items-center gap-4 mt-4">
            <img src={article.authorImg} alt={article.author} className="w-12 h-12 rounded-full" />
            <div>
              <p className="font-semibold text-gray-700">{article.author}</p>
              <p className="text-xs text-gray-400">{article.role}</p>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed pt-6">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            suscipit, velit id convallis commodo, libero purus blandit magna,
            quis lacinia eros orci sed orci. Aenean id vulputate velit. Duis
            quis tellus sed dolor iaculis pharetra.
          </p>
          <Link to="/" className="inline-block mt-8 text-cyan-500 hover:underline">← Back to Blog</Link>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;
