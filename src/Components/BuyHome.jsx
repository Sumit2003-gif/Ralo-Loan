import React, { useState } from "react";
import { motion } from "framer-motion";
import GetInTouch from "./Form"; // Assuming this is the form you want to show

const BuyHome = () => {
  const [isFormVisible, setIsFormVisible] = useState(false);  // State to manage form visibility
  
  const steps = [
    {
      number: "01",
      title: "Calculate Your Payments",
      description:
        "Estimate your monthly mortgage payment using our calculator. Adjust price, down payment, term, and interest to match your plans.",
    },
    {
      number: "02",
      title: "See If You Pre-Qualify",
      description:
        "Start the home loan journey with our fast pre-qualification. Keep your docs ready for smooth processing when you're set to buy.",
    },
    {
      number: "03",
      title: "Buy Your Dream Home",
      description:
        "Once pre-qualified, we’ll tailor the perfect loan amount to suit you. Our team ensures the process is easy, clear, and hassle-free.",
    },
  ];

  const cardVariants = {
    offscreen: { y: 50, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        bounce: 0.2,
        duration: 0.8,
      },
    },
  };

  // Toggle the form visibility
  const handleApplyClick = () => {
    setIsFormVisible(true);  // Show the form when button is clicked
  };

  return (
    <section
      id="buy-home"
      className="bg-gradient-to-b from-[#F7F9EF] to-[#E9F4E3] py-24 px-6 md:px-16 max-w-7xl mx-auto"
    >
      {/* Header & CTA */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-10"
      >
        <h2 className="text-3xl md:text-4xl font-extrabold leading-snug text-gray-900 max-w-2xl">
          Ralo’s simple online process makes{" "}
          <span className="text-green-700">home loan applications</span> stress-free.
        </h2>
        <div className="text-left max-w-sm">
          <p className="mb-6 text-gray-600 text-base md:text-lg">
            Mortgage financing doesn’t have to be confusing. We’re here to guide you every step of the way.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-green-700 cursor-pointer hover:bg-green-900 text-white px-6 py-3 rounded-lg font-semibold shadow-lg transition-all duration-300"
            aria-label="Apply Now"
            onClick={handleApplyClick}  // Show the form on button click
          >
            Apply Now &rarr;
          </motion.button>
        </div>
      </motion.div>

      {/* Steps */}
      <div className="relative flex flex-col md:flex-row gap-12 md:gap-20">
        {steps.map(({ number, title, description }, idx) => (
          <motion.div
            key={number}
            className="group relative bg-white rounded-xl p-6 pt-10 md:pt-14 flex-1 shadow-md"
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
            whileHover={{
              y: -8,
              boxShadow: "0 16px 32px rgba(0,0,0,0.1)",
              transition: { type: "spring", stiffness: 300 },
            }}
          >
            {/* Connector line */}
            {idx < steps.length - 1 && (
              <div className="hidden md:block absolute top-16 right-[-40px] w-8 h-1 bg-green-300">
                <svg
                  className="absolute -right-4 top-[-6px] w-5 h-5 text-green-300"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
            )}

            {/* Number badge */}
            <div className="absolute -top-6 left-6 md:static md:mb-6 bg-green-700 text-white rounded-full w-14 h-14 flex items-center justify-center font-bold shadow-md group-hover:bg-green-900 transition">
              {number}
            </div>

            {/* Content */}
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-900 transition">
              {title}
            </h3>
            <p className="text-gray-600 text-base leading-relaxed">{description}</p>
          </motion.div>
        ))}
      </div>

      {/* Form (GetInTouch Component) */}
      {isFormVisible && (
        <div className="fixed inset-0 bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full relative">
            {/* Close Button */}
            <button
              className="absolute top-2 cursor-pointer right-2 text-gray-500 hover:text-gray-700"
              onClick={() => setIsFormVisible(false)}  // Close the form
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* GetInTouch Form */}
            <GetInTouch />
          </div>
        </div>
      )}
    </section>
  );
};

export default BuyHome;
