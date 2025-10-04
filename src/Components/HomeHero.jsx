import React from 'react';
import { ArrowRightIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Animation Variants
const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const letterVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: [20, -5, 0], // small bounce effect
    transition: {
      duration: 0.5,
      ease: 'easeOut',
    },
  },
};

// Helper to split text into characters
const splitText = (text) =>
  text.split('').map((char, i) => (
    <motion.span key={i} variants={letterVariant}>
      {char === ' ' ? '\u00A0' : char}
    </motion.span>
  ));

const floatVariant = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

const HomeHero = () => {
  return (
    <motion.div
      className="max-w-7xl mx-auto px-6 md:px-10 lg:px-20 py-16 md:py-24 flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-green-50 via-white to-green-50 rounded-3xl shadow-2xl overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      {/* Left Side: Text & Buttons */}
      <motion.div
        className="max-w-xl space-y-6 text-center md:text-left"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        {/* Heading with animation */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-gray-900 space-y-1"
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={containerVariant}>
            {splitText('Great Rate on')}
          </motion.div>

          <motion.div
            variants={containerVariant}
            transition={{ delayChildren: 1 }}
            className="block"
          >
            {splitText('a Real Estate Mortgage')}
          </motion.div>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          className="text-gray-700 text-base sm:text-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          Ralo Lending’s customer-first approach to mortgages is what separates us from the rest.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center md:justify-start items-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 2 }}
        >
          {/* BUY A HOME Button */}
          <motion.button
            type="button"
            onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}
            className="relative overflow-hidden cursor-pointer bg-black text-white px-6 py-3 flex items-center gap-3 rounded-lg shadow-lg group focus:outline-none focus:ring-4 focus:ring-green-600 focus:ring-opacity-50 transition-transform"
            whileHover={{ scale: 1.05, boxShadow: '0 8px 20px rgba(0,0,0,0.3)' }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <span className="relative z-10 font-semibold tracking-wide">BUY A HOME</span>
            <img
              src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/cart.svg"
              alt="Cart Icon"
              className="w-5 h-5 relative z-10"
            />
            {/* Sliding background */}
            <span className="absolute top-0 left-0 w-full h-full bg-green-800 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-in-out rounded-lg"></span>
          </motion.button>

          {/* REFINANCE Button */}
          <Link to="/contact">
          <motion.button
            type="button"
            className="flex items-center cursor-pointer gap-2 text-[#1E2939] font-semibold text-base sm:text-lg px-5 py-2.5 border-2 border-transparent rounded-lg transition-all duration-300
            hover:bg-[#1E2939] hover:text-white hover:border-[#1E2939]
            hover:scale-105 focus:outline-none focus:ring-4 focus:ring-green-600 focus:ring-opacity-50"
            whileHover={{ scale: 1.05 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <span>REFINANCE</span>
            <ArrowRightIcon className="w-5 h-5" />
          </motion.button>
          </Link>
        </motion.div>

        {/* Decorative Shape */}
        <motion.img
  src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/03/shape-5.png"
  alt="Decorative Shape"
  className="hidden md:block mt-10 w-28 sm:w-36 md:w-48 mx-auto md:mx-0"
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  variants={floatVariant}
  transition={{ delay: 2.2 }}
/>
      </motion.div>

      {/* Right Side: Hero Image */}
    <motion.div
  className="mt-12 md:mt-0 flex-shrink-0 relative rounded-3xl overflow-hidden cursor-pointer"
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1, delay: 1.2 }}
  whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgb(244,251,233)' }}
>
  <motion.img
    src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/03/shape-4.png"
    alt="Home Hero"
    className="w-64 sm:w-80 md:w-[400px] max-w-full scale-x-[-1] drop-shadow-2xl rounded-3xl"
    initial={{ opacity: 1, scale: 1, clipPath: 'circle(100% at 50% 50%)' }}
    whileHover={{
      clipPath: [
        'circle(100% at 50% 50%)',
        'circle(75% at 50% 50%)',
        'circle(100% at 50% 50%)',
      ],
      transition: { duration: 1.5, ease: 'easeInOut' },
    }}
  />

  {/* Animated gradient overlay */}
  <motion.div
    pointerEvents="none"
    className="absolute inset-0 rounded-3xl mix-blend-screen"
    initial={{ backgroundColor: 'rgba(244, 251, 233, 0.2)' }} // starting softer version of #F4FBE9
    whileHover={{
      backgroundColor: 'rgba(244, 251, 233, 0.6)', // stronger on hover
      transition: { duration: 1.5, ease: 'easeInOut' },
    }}
  />
</motion.div>

    </motion.div>
  );
};

export default HomeHero;
