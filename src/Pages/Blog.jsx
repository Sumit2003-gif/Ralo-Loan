import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa';
import { PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/solid';

import blogPosts from '../Components/BlogPost';
import BlogCard from '../Components/BlogCards';
import AboutHero from '../Components/AboutHero';

const POSTS_PER_PAGE = 6;
const MAX_SIDEBAR_POSTS = 5;

const Blog = () => {
  const sortedPosts = [...blogPosts].sort((a, b) => new Date(b.date) - new Date(a.date));
  const [selectedPost, setSelectedPost] = useState(sortedPosts[0]);
  const [currentPage, setCurrentPage] = useState(1);

  const navigate = useNavigate();

  const recentPosts = sortedPosts.filter(post => post.id !== selectedPost.id);
  const totalPages = Math.ceil(recentPosts.length / POSTS_PER_PAGE);
  const paginatedRecentPosts = recentPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const sidebarPosts =
    selectedPost.id === sortedPosts[0].id
      ? sortedPosts.slice(0, MAX_SIDEBAR_POSTS)
      : [sortedPosts[0], ...recentPosts.filter(post => post.id !== selectedPost.id)].slice(
          0,
          MAX_SIDEBAR_POSTS
        );

  useEffect(() => {
    setCurrentPage(1); // Reset to page 1 when selected post changes
  }, [selectedPost]);

  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
  };

  const handlePostClick = (post) => {
    navigate(`/blog/${post.id}`);
  };

  return (
    <>
      {/* Hero Section */}
      <AboutHero
        breadcrumb={[
          { label: 'Home', isActive: true },
          { label: 'Blog' },
        ]}
        heading={
          <>
            Redefining Homeownership:<br /> Real Estate Mortgages<br /> Tailored to Your Ambitions
          </>
        }
        paragraph="We truly care about what is best for you! From pre-approval to closing, our goal is to provide you with the best service while saving you money. We provide a completely customized experience, and will find the right loan program and best terms for you."
        ctaText="Explore More"
        ctaOnClick={() => alert('CTA Clicked!')}
        mainImageSrc="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/banner-img-5.jpg"
        topLeftShapeSrc="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/shape-7.png"
        bottomRightShapeSrc="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/shape-8.png"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar: Latest Posts */}
          <aside className="lg:col-span-1 bg-white rounded-lg shadow-lg p-6 border border-green-100 lg:sticky lg:top-24 h-fit">
            <h2 className="text-2xl font-extrabold mb-6 border-b-2 border-green-600 pb-2">
              Latest & Recent Posts
            </h2>

            <div className="space-y-4">
              {sidebarPosts.map((post, index) => (
                <div
                  key={post.id}
                  onClick={() => handlePostClick(post)}
                  className={`flex cursor-pointer p-3 rounded-lg items-center border-l-4 ${
                    selectedPost.id === post.id
                      ? 'border-green-900 bg-[#F4FBE9] shadow-inner'
                      : 'border-transparent hover:border-green-900 hover:bg-green-100 transition'
                  }`}
                >
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-16 h-16 rounded object-cover mr-4 flex-shrink-0"
                  />
                  <div>
                    {index === 0 && (
                      <p className="text-green-700 font-semibold mb-1 text-sm uppercase tracking-wide">
                        Latest
                      </p>
                    )}
                    <p
                      className={`text-base font-semibold leading-tight ${
                        selectedPost.id === post.id ? 'text-green-900' : 'text-gray-900'
                      }`}
                    >
                      {post.title}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(post.date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3 space-y-10 mt-10 lg:mt-0">
            {/* Featured Post */}
            <div
              className="bg-white rounded-xl shadow-xl p-6 hover:shadow-2xl transition-shadow duration-500 cursor-pointer"
              onClick={() => handlePostClick(selectedPost)}
            >
              <BlogCard
                title={selectedPost.title}
                excerpt={selectedPost.excerpt}
                image={selectedPost.image}
                tags={selectedPost.tags}
                author={selectedPost.author}
                comments={selectedPost.comments}
                date={selectedPost.date}
                featured={true}
              />
              <div className="flex gap-4 mt-6 text-green-600">
                <button aria-label="Share on Facebook" className="hover:text-green-800 transition">
                  <i className="fab fa-facebook-f" />
                </button>
                <button aria-label="Share on Twitter" className="hover:text-green-800 transition">
                  <i className="fab fa-twitter" />
                </button>
                <button aria-label="Share on LinkedIn" className="hover:text-green-800 transition">
                  <i className="fab fa-linkedin-in" />
                </button>
              </div>
            </div>

            {/* Recent Posts */}
            <section className="bg-green-50 rounded-lg p-6 shadow-inner">
              <h3 className="text-xl font-semibold mb-6 border-b border-green-400 pb-1">
                Recent Posts
              </h3>

              {/* Tag Filters (static for now) */}
              <div className="flex flex-wrap gap-3 mb-8">
                {[...new Set(recentPosts.flatMap(post => post.tags))].map((tag) => (
                  <button
                    key={tag}
                    className="px-4 py-1 rounded-full bg-green-200 text-green-900 font-semibold text-sm hover:bg-green-300 transition"
                    onClick={() => alert(`Filter by #${tag} coming soon!`)}
                  >
                    #{tag}
                  </button>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {paginatedRecentPosts.map((post) => (
                  <motion.div
                    key={post.id}
                    onClick={() => handlePostClick(post)}
                    className="cursor-pointer bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                  >
                    <BlogCard
                      title={post.title}
                      excerpt={post.excerpt}
                      image={post.image}
                      tags={post.tags}
                      author={post.author}
                      comments={post.comments}
                      date={post.date}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Pagination Controls */}
              <div className="flex justify-center items-center mt-8 space-x-4 flex-wrap">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-5 py-2 rounded-full flex items-center gap-2 ${
                    currentPage === 1
                      ? 'bg-gray-300 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  <FaArrowLeft /> Previous
                </button>

                {[...Array(totalPages)].map((_, idx) => {
                  const pageNum = idx + 1;
                  return (
                    <button
                      key={pageNum}
                      onClick={() => handlePageChange(pageNum)}
                      className={`px-5 py-2 rounded-full ${
                        currentPage === pageNum
                          ? 'bg-green-700 text-white'
                          : 'bg-gray-200 hover:bg-gray-300'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-5 py-2 rounded-full flex items-center gap-2 ${
                    currentPage === totalPages
                      ? 'bg-gray-300 cursor-not-allowed'
                      : 'bg-green-600 text-white hover:bg-green-700'
                  }`}
                >
                  Next <FaArrowRight />
                </button>
              </div>
            </section>
          </main>
        </div>
      </div>

      {/* Call to Action Section */}
      <section className="relative z-10 mx-2 sm:mx-[5%] mt-20 mb-[-20px] bg-gradient-to-r from-lime-600 to-green-700 text-white rounded-xl p-10 md:p-14 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8 shadow-lg">
        <div className="max-w-xl">
          <h2 className="text-3xl md:text-4xl font-extrabold leading-snug mb-4">
            A team of industry pros to guide <br /> you each step of the way
          </h2>
          <p className="text-white text-opacity-90 leading-relaxed text-sm md:text-base">
            Most people find that mortgage financing is complicated and confusing. We help you buy your dream home by simplifying the mortgage financing process with personalized loan options that save you time and money.
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end space-y-5 min-w-[220px]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <PhoneIcon className="w-5 h-5 text-white" />
              <span className="font-semibold text-lg">+1 3324 55 533</span>
            </div>
            <div className="flex items-center gap-3">
              <EnvelopeIcon className="w-5 h-5 text-white" />
              <span className="font-semibold text-lg">hellolakssupport@ralo.com</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
