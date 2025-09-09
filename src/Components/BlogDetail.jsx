import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaUserAlt, FaCalendarAlt, FaComments, FaArrowLeft, FaFacebookF, FaTwitter, FaLinkedinIn } from 'react-icons/fa';
import blogPosts from '../Components/BlogPost';

const containerVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.7, ease: 'easeOut', staggerChildren: 0.15 } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.4, ease: 'easeIn' } },
};

const imageVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

const contentVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

// Utility to format date nicely
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  const dateObj = new Date(dateString);
  return dateObj.toLocaleDateString(undefined, options);
};

const BlogPostPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = blogPosts.find((p) => p.id.toString() === id);

  const [toc, setToc] = useState([]);

  useEffect(() => {
    if (!post?.content) return;

    const parser = new DOMParser();
    const doc = parser.parseFromString(post.content, 'text/html');
    const headings = Array.from(doc.querySelectorAll('h2, h3')).map((heading) => ({
      id: heading.id || heading.textContent.toLowerCase().replace(/\s+/g, '-'),
      text: heading.textContent,
      level: heading.tagName.toLowerCase(),
    }));

    setToc(headings);
  }, [post]);

  if (!post) {
    return (
      <motion.div
        className="max-w-3xl mx-auto p-8 text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
      >
        <h2 className="text-4xl font-extrabold mb-6 text-red-600 tracking-wide">Post not found</h2>
        <button
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-2 mt-6 px-7 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition duration-300 shadow-lg font-semibold focus:outline-none focus:ring-4 focus:ring-green-400"
        >
          <FaArrowLeft /> Back to Blog
        </button>
      </motion.div>
    );
  }

  // Get related posts: same tag, exclude current
  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id && p.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 3);  // Only take the first 3 related posts

  const shareUrl = window.location.href;
  const shareText = encodeURIComponent(post.title);

  const shareLinks = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${shareText}`,
    linkedin: `https://www.linkedin.com/shareArticle?url=${encodeURIComponent(shareUrl)}&title=${shareText}`,
  };

  const handleTocClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.div
      className="max-w-5xl my-[2%] mx-auto p-6 sm:p-10 bg-gradient-to-tr from-white via-green-50 to-white rounded-3xl shadow-2xl"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      <button
        onClick={() => navigate('/blog')}
        className="inline-flex items-center cursor-pointer gap-3 mb-10 px-6 py-3 bg-green-600 text-white rounded-full shadow-md hover:bg-green-700 transition duration-300 font-semibold focus:outline-none focus:ring-4 focus:ring-green-400"
        aria-label="Back to blog list"
      >
        <FaArrowLeft className="text-white" />
        Back to Blog
      </button>

      <motion.div
        className="flex flex-col md:flex-row gap-10"
        initial="hidden"
        animate="visible"
        variants={{ visible: { transition: { staggerChildren: 0.2 } } }}
      >
        <motion.img
          src={post.image}
          alt={post.title}
          className="rounded-xl w-full md:w-1/2 h-72 md:h-auto object-cover shadow-xl hover:shadow-2xl transition-shadow duration-400 cursor-pointer transform hover:-translate-y-1"
          variants={imageVariants}
          loading="lazy"
        />

        <motion.div className="flex flex-col justify-between md:w-1/2" variants={contentVariants}>
          <div>
            <div className="flex flex-wrap gap-3 mb-6">
              {post.tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-block px-4 py-1 rounded-full bg-green-100 text-green-900 font-semibold text-sm cursor-pointer transition transform hover:scale-110 hover:bg-green-200 shadow-sm"
                  aria-label={`Tag: ${tag}`}
                  tabIndex={0}
                >
                  #{tag}
                </span>
              ))}
            </div>

            <h1 className="text-5xl font-extrabold mb-6 leading-tight tracking-tight text-gray-900">{post.title}</h1>

            <p className="text-xl text-gray-700 mb-8 leading-relaxed">{post.excerpt}</p>

            <hr className="border-green-200 mb-8" />
          </div>

          <div className="flex flex-wrap items-center gap-8 text-gray-600 text-sm font-medium mt-auto tracking-wide select-none">
            <div className="flex items-center gap-3">
              <FaUserAlt className="text-green-600" aria-hidden="true" />
              <span>{post.author}</span>
            </div>

            <div className="flex items-center gap-3">
              <FaCalendarAlt className="text-green-600" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </div>

            <div className="flex items-center gap-3">
              <FaComments className="text-green-600" aria-hidden="true" />
              <span>
                {post.comments} Comment{post.comments !== 1 ? 's' : ''}
              </span>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-5">
            <p className="text-green-700 font-semibold">Share this post:</p>
            <a
              href={shareLinks.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Facebook"
              className="text-blue-600 hover:text-blue-800 transition text-2xl"
            >
              <FaFacebookF />
            </a>
            <a
              href={shareLinks.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on Twitter"
              className="text-sky-400 hover:text-sky-600 transition text-2xl"
            >
              <FaTwitter />
            </a>
            <a
              href={shareLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Share on LinkedIn"
              className="text-blue-700 hover:text-blue-900 transition text-2xl"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="mt-20 max-w-5xl mx-auto">
          <h3 className="text-3xl font-extrabold mb-8 text-green-800 border-b border-green-400 pb-2">
            Related Posts
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedPosts.map((relPost) => (
              <motion.div
                key={relPost.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer"
                onClick={() => navigate(`/blog/${relPost.id}`)}
                whileHover={{ scale: 1.03 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(`/blog/${relPost.id}`);
                }}
                aria-label={`Read related post: ${relPost.title}`}
              >
                <img
                  src={relPost.image}
                  alt={relPost.title}
                  className="rounded-t-lg w-full h-48 object-cover"
                  loading="lazy"
                />
                <div className="p-4">
                  <h4 className="text-xl font-semibold mb-2 text-green-900">{relPost.title}</h4>
                  <p className="text-gray-600 text-sm line-clamp-3">{relPost.excerpt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
      )}
    </motion.div>
  );
};

export default BlogPostPage;
