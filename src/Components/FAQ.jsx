import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const faqData = [
  {
    question: 'Renovation Mortgage',
    answer:
      'A renovation mortgage lets you finance the purchase and renovation of your home with a single loan.',
  },
  {
    question: 'Private Mortgage Home Loans',
    answer:
      'Private mortgage loans are offered by private lenders and can be a flexible option for borrowers.',
  },
  {
    question: 'Apartment & Commercial',
    answer:
      'We offer financing solutions for apartment buildings and commercial real estate investments.',
  },
  {
    question: 'Conventional Mortgage',
    answer:
      'A conventional mortgage is a home loan not insured or guaranteed by the federal government.',
  },
];

// Animated Heading Component
const AnimatedHeading = ({ animate }) => {
  const text = "Buying a home can be overwhelming. There are so many financing options";
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      className="text-3xl md:text-4xl font-extrabold max-w-3xl mx-auto md:mx-0 tracking-wide leading-tight text-white drop-shadow-lg"
      variants={container}
      initial="hidden"
      animate={animate ? "visible" : "hidden"}
    >
      {words.map((word, index) => (
        <motion.span
          key={index}
          variants={child}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </motion.h1>
  );
};

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [typedAnswer, setTypedAnswer] = useState('');
  const typingIntervalRef = useRef(null);

  // Ref to FAQ container to observe
  const faqRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Intersection Observer to detect if FAQ section is in viewport
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.2, // 20% of element visible triggers animation
      }
    );

    if (faqRef.current) {
      observer.observe(faqRef.current);
    }

    return () => {
      if (faqRef.current) {
        observer.unobserve(faqRef.current);
      }
    };
  }, []);

  // Clear interval on unmount
  useEffect(() => {
    return () => clearInterval(typingIntervalRef.current);
  }, []);

  useEffect(() => {
    if (openIndex === null) {
      setTypedAnswer('');
      clearInterval(typingIntervalRef.current);
      return;
    }

    const fullText = faqData[openIndex].answer;
    let currentIndex = 0;
    setTypedAnswer('');
    clearInterval(typingIntervalRef.current);

    typingIntervalRef.current = setInterval(() => {
      currentIndex++;
      setTypedAnswer(fullText.slice(0, currentIndex));
      if (currentIndex === fullText.length) {
        clearInterval(typingIntervalRef.current);
      }
    }, 25);

    return () => clearInterval(typingIntervalRef.current);
  }, [openIndex]);

  // Check if any answer is open
  const anyOpen = openIndex !== null;

  return (
    <div
      ref={faqRef}
      className="min-h-screen bg-gradient-to-b from-black via-green-900 to-black px-6 py-20 max-w-7xl mx-auto rounded-xl"
    >
      <div className="mb-16 text-center md:text-left px-4 md:px-0">
        <AnimatedHeading animate={inView} />
      </div>

      <div className="flex flex-col md:flex-row items-center md:items-start gap-10 md:gap-16 px-4 md:px-0">
        {/* Images */}
        <div className="flex gap-6 md:w-1/2 w-full">
          <motion.img
            src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/03/financing-1.jpg"
            alt="Happy woman"
            className="rounded-tl-[150px] rounded-br-[150px] w-1/2 max-h-[400px] object-cover shadow-2xl"
            loading="lazy"
            animate={
              inView
                ? { scale: anyOpen ? 1.1 : 1, rotate: anyOpen ? 2 : 0 }
                : { scale: 1, rotate: 0 }
            }
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            whileHover={{ scale: 1.12, rotate: 3 }}
          />
          <motion.img
            src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/03/financing-2.jpg"
            alt="Business man"
            className="rounded-bl-[150px] rounded-tr-[150px] w-1/2 max-h-[400px] object-cover shadow-2xl"
            loading="lazy"
            animate={
              inView
                ? { scale: anyOpen ? 1.1 : 1, rotate: anyOpen ? -2 : 0 }
                : { scale: 1, rotate: 0 }
            }
            transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            whileHover={{ scale: 1.12, rotate: -3 }}
          />
        </div>

        {/* FAQ */}
        <div className="md:w-1/2 w-full space-y-8">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ scale: 1 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="bg-green-900 bg-opacity-50 rounded-3xl p-6 shadow-xl select-none cursor-default"
              >
                {/* Question row */}
                <div className="flex justify-between items-center">
                  <h3 className="text-xl md:text-2xl font-semibold text-white select-none">
                    {item.question}
                  </h3>

                  <motion.button
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="text-4xl font-extrabold text-green-400 cursor-pointer select-none"
                    aria-expanded={isOpen}
                    aria-label={isOpen ? 'Collapse answer' : 'Expand answer'}
                    initial={false}
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    →
                  </motion.button>
                </div>

                {/* Answer with AnimatePresence */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ opacity: 0, height: 0, y: 10 }}
                      animate={{ opacity: 1, height: 'auto', y: 0 }}
                      exit={{ opacity: 0, height: 0, y: 10 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="mt-5 overflow-hidden text-green-200 text-base md:text-lg leading-relaxed"
                    >
                      <p className="whitespace-pre-wrap">
                        {typedAnswer}
                        <motion.span
                          className="inline-block w-[10px] h-[24px] bg-green-400 ml-1 rounded-sm"
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ repeat: Infinity, duration: 1 }}
                        />
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
