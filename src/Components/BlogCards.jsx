import React from "react";
import { motion } from "framer-motion";

const BlogCard = ({ title, excerpt, image, tags, author, comments, date, featured }) => {
  return (
    <motion.article
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05, boxShadow: "0 15px 25px rgba(0, 0, 0, 0.2)" }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`rounded-lg overflow-hidden bg-white cursor-pointer border border-gray-200 ${
        featured ? 'sm:col-span-2 lg:col-span-3' : ''
      }`}
    >
      <motion.img
        src={image}
        alt={title}
        className={`w-full ${featured ? 'h-96 object-cover' : 'h-48 object-cover'}`}
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8 }}
      />
      <div className="p-6">
        <div className="flex gap-2 mb-3">
          {tags.map((tag, i) => (
            <motion.span
              key={i}
              whileHover={{ scale: 1.1 }}
              className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-xs font-semibold cursor-default select-none"
            >
              {tag}
            </motion.span>
          ))}
        </div>
        <motion.h3
          className={`font-extrabold leading-tight ${featured ? 'text-3xl' : 'text-xl'}`}
          whileHover={{ color: "#22c55e" }} // Tailwind's green-500 hex approx
          transition={{ duration: 0.3 }}
        >
          {title}
        </motion.h3>
        <p className={`mt-3 ${featured ? 'text-lg text-gray-700' : 'text-sm text-gray-600'}`}>
          {excerpt}
        </p>
        <div className="mt-5 flex justify-between items-center text-gray-500 text-sm font-medium tracking-wide">
          <span>By {author}</span>
          <span>{date}</span>
          <span>{comments} Comment{comments !== 1 ? "s" : ""}</span>
        </div>
      </div>
    </motion.article>
  );
};

export default BlogCard;
