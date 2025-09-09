import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Link } from "react-router-dom";

const AnimatedParagraph = ({ text }) => {
  const words = text.split(" ");

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.5,
      },
    },
  };

  const child = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { ease: "easeOut" } },
  };

  return (
    <motion.p
      className="max-w-3xl mx-auto text-center text-gray-900 tracking-wide leading-relaxed font-semibold text-base sm:text-lg md:text-xl px-2"
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          variants={child}
          className="inline-block mr-1"
          aria-hidden="true"
        >
          {word}
        </motion.span>
      ))}
      <span className="sr-only">{text}</span>
    </motion.p>
  );
};

const HomeSecondPart = () => {
  const [businessPercent, setBusinessPercent] = useState(0);
  const [verbalCommitment, setVerbalCommitment] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = 78;
    const incrementTime = 40;

    const timer1 = setInterval(() => {
      start += 2;
      if (start >= end) {
        start = end;
        clearInterval(timer1);
      }
      setBusinessPercent(start);
    }, incrementTime);

    let start2 = 0;
    const end2 = 45;
    const timer2 = setInterval(() => {
      start2 += 1;
      if (start2 >= end2) {
        start2 = end2;
        clearInterval(timer2);
      }
      setVerbalCommitment(start2);
    }, incrementTime);

    return () => {
      clearInterval(timer1);
      clearInterval(timer2);
    };
  }, []);

  const images = [
    { url: "https://randomuser.me/api/portraits/women/65.jpg" },
    { url: "https://randomuser.me/api/portraits/women/44.jpg" },
    { url: "https://randomuser.me/api/portraits/men/35.jpg" },
    { url: "https://randomuser.me/api/portraits/men/64.jpg" },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16 sm:py-20 bg-[#F4FBE9] rounded-lg shadow-lg space-y-16">
      {/* Top Image */}
      <motion.div
        className="flex justify-center"
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <img
          src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/banner-4.jpg"
          alt="Mortgage Banner"
          className="rounded-3xl max-w-full h-auto object-cover shadow-xl"
          style={{ maxHeight: "460px" }}
        />
      </motion.div>

      {/* Animated Paragraph */}
      <AnimatedParagraph
        text="We truly care about what is best for you! From pre-approval to closing, our goal is to provide you with the best service while saving you money. We provide a completely customized experience, and will find the right loan program and best terms for you. The most important part of our success is our clients and real estate agents who trust us every day to educate and advocate for them in the mortgage process."
      />

      {/* Flex container */}
      <div className="flex flex-col md:flex-row gap-12 max-w-5xl mx-auto items-center md:items-start">
        {/* Left side */}
        <motion.div
          className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-y-10 gap-x-8 text-center md:text-left px-4 md:px-0"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          {/* Business from referrals */}
          <div>
            <h1 className="text-6xl sm:text-7xl font-extrabold text-green-900">
              {businessPercent}%
            </h1>
            <p className="text-gray-700 mt-2 sm:mt-3 tracking-wide font-medium text-lg sm:text-xl">
              Business from Referrals
            </p>
          </div>

          {/* Minute verbal commitment */}
          <div>
            <h1 className="text-6xl sm:text-7xl font-extrabold text-green-900">
              {verbalCommitment}+
            </h1>
            <p className="text-gray-700 mt-2 sm:mt-3 tracking-wide font-medium text-lg sm:text-xl">
              Minute Verbal Commitment
            </p>
          </div>

          <hr className="col-span-full border-t border-green-300 my-6" />

          {/* Avatars + button */}
          <div className="col-span-full flex flex-wrap justify-center md:justify-start items-center space-x-4 md:space-x-6 -mt-3">
            <div className="flex -space-x-4 -mt-5 mb-3 items-center">
              {images.map((item, index) => (
                <motion.img
                  key={index}
                  src={item.url}
                  alt={`Client ${index + 1}`}
                  className="w-12 h-12 rounded-full border-4 border-white shadow-lg cursor-pointer"
                  style={{ zIndex: images.length - index }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
              ))}
              <span className="font-semibold text-gray-900 whitespace-nowrap text-lg ml-6 md:ml-8">
                8665+ Popular Clients
              </span>
            </div>

             <Link to="/about" className="flex justify-center">   
            <motion.button
              type="button"
              className="ml-auto bg-green-700 cursor-pointer hover:bg-green-900 text-white px-5 py-3 rounded-lg font-semibold flex items-center space-x-2 shadow-md transition"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 8px rgba(34,197,94,0.7)",
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span>Know More About Us</span>
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Right side: two images facing each other on mobile */}
        <motion.div
          className="flex flex-1 gap-6 w-full max-w-md md:max-w-none px-4 md:px-0"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <motion.img
            src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/about-1.jpg"
            alt="About 1"
            className="flex-1 object-cover rounded-xl shadow-md scale-x-[-1]"
            style={{
              height: "280px",
              minWidth: "140px",
              transformOrigin: "center",
            }}
          />
          <motion.img
            src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/about-2.jpg"
            alt="About 2"
            className="flex-1 object-cover rounded-xl shadow-md scale-x-[-1]"
            style={{
              height: "280px",
              minWidth: "140px",
              transformOrigin: "center",
            }}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default HomeSecondPart;
