import React, { useState } from 'react';
import { FaStar } from 'react-icons/fa';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const testimonials = [
  {
    text: `Ralo helped my wife and I refinance our house and purchase an investment property. 
      Anyone could have done that but what I really liked about her is that she was extremely ethical. 
     `,
    name: 'John Dew',
    date: '03 days ago',
    image: 'https://images.pexels.com/photos/8377494/pexels-photo-8377494.jpeg',
  },
  {
    text: `Excellent service! They made my first-time home buying process smooth and stress-free. 
      I was guided at every step with transparency and professionalism. Thank you Ralo team!`,
    name: 'Emily Stone',
    date: '05 days ago',
    image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
  },
  {
    text: `Very satisfied with how they helped us get approved for a mortgage even with a tricky credit situation. 
      Super responsive and helpful team. Highly recommend them!`,
    name: 'Michael Lane',
    date: '07 days ago',
    image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg',
  },
];

const AnimatedHeading = () => {
  const lines = [
    'We help people to find their',
    'best and dream house',
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const lineVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 100 } },
  };

  return (
    <motion.h2
      className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 text-white"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {lines.map((line, i) => (
        <motion.div key={i} variants={lineVariants}>
          {line}
        </motion.div>
      ))}
    </motion.h2>
  );
};

const testimonialVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

const profileVariants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0, transition: { duration: 0.5, delay: 0.1 } },
  exit: { opacity: 0, x: 20, transition: { duration: 0.3 } },
};

const TestimonialSection = () => {
  const [index, setIndex] = useState(0);

  const handlePrev = () => {
    setIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const { text, name, date, image } = testimonials[index];

  return (
    <section className="relative py-16 bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Background */}
      <div
        className="relative h-[450px] bg-cover bg-center rounded-b-3xl overflow-hidden shadow-xl"
        style={{
          backgroundImage: `url('https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/review-on-bg.jpg')`,
        }}
      >
        {/* Enhanced Overlay with Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>

        {/* Text & Ratings */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-10">
          <div className="text-white max-w-xl">
            <AnimatedHeading />
            <p className="text-gray-200 max-w-md text-base md:text-lg mt-4">
              Most people find that mortgage financing is complicated and confusing.
              We help you buy your dream home by simplifying the mortgage.
            </p>
          </div>

          {/* Enhanced Review Badge */}
          <div className="bg-white/10 backdrop-blur-md text-white px-8 py-6 rounded-2xl flex flex-col sm:flex-row items-center gap-6 shadow-xl w-full sm:w-auto border border-white/20">
            {/* Trustpilot */}
            <div className="flex items-center gap-3">
              <div className="text-sm">
                <p className="text-gray-300 font-medium mb-1">Review On</p>
                <img
                  src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/trast.svg"
                  alt="Trustpilot Stars"
                  className="h-4"
                />
              </div>
              <div className="text-sm text-gray-300">
                <img
                  src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/stars-4.5.svg"
                  alt="Stars"
                  className="h-4 mb-1"
                />
                <p>544+ Reviews</p>
              </div>
            </div>

            <div className="hidden sm:block w-px h-10 bg-white/20"></div>

            {/* Google */}
            <div className="flex items-center gap-3">
              <img
                src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/google.svg"
                alt="Google Logo"
                className="h-8"
              />
              <div>
                <div className="flex gap-1 text-yellow-400 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FaStar key={i} className="text-lg" />
                  ))}
                </div>
                <p className="text-sm text-gray-300">Review 4.9/5.0</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonial Box */}
      <div className="relative max-w-4xl mx-auto -mt-32 z-20 px-4">
        <motion.div
          key={index} // important for AnimatePresence to detect change
          initial="initial"
          animate="animate"
          exit="exit"
          variants={testimonialVariants}
          className="bg-white p-8 sm:p-10 rounded-3xl shadow-2xl text-center relative border border-gray-100"
        >
          {/* Enhanced Quote Icon */}
          <div className="absolute top-6 left-6 text-gray-200">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
          </div>

          {/* Stars */}
          <div className="flex justify-center mb-6 text-yellow-400">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar key={i} className="text-xl" />
            ))}
          </div>

          {/* Text and Profile with AnimatePresence for smooth transitions */}
          <AnimatePresence mode="wait">
            <motion.div
              key={text}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.3 } }}
              className="mb-8 leading-relaxed text-lg md:text-xl text-gray-700 font-light italic"
            >
              {text}
            </motion.div>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={name + date}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={profileVariants}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <motion.img
                src={image}
                alt={name}
                className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-lg"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1, transition: { duration: 0.5, delay: 0.15 } }}
                exit={{ scale: 0.8, opacity: 0, transition: { duration: 0.3 } }}
              />
              <div className="text-center sm:text-left">
                <h4 className="font-semibold text-gray-800 text-lg">{name}</h4>
                <p className="text-sm text-gray-500">{date}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Testimonial Indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setIndex(idx)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  idx === index ? 'bg-green-600 w-8' : 'bg-gray-300'
                }`}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          {/* Enhanced Arrows */}
          <div className="absolute left-[-20px] sm:left-[-40px] top-1/2 transform -translate-y-1/2">
            <button
              onClick={handlePrev}
              className="bg-white p-3 cursor-pointer rounded-full shadow-lg hover:bg-green-600 hover:text-white transition-all duration-300 border border-gray-200"
              aria-label="Previous testimonial"
            >
              <FiArrowLeft className="text-lg" />
            </button>
          </div>
          <div className="absolute right-[-20px] sm:right-[-40px] top-1/2 transform -translate-y-1/2">
            <button
              onClick={handleNext}
              className="bg-white p-3 rounded-full shadow-lg cursor-pointer hover:bg-green-600 hover:text-white transition-all duration-300 border border-gray-200"
              aria-label="Next testimonial"
            >
              <FiArrowRight className="text-lg" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialSection;