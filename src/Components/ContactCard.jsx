import React from "react";
import { FiMail, FiMapPin, FiPhone } from "react-icons/fi";
import { motion } from "framer-motion";

const ContactCard = ({
  title = "New York, USA",
  email = "hello@ralo.com",
  address = [
    "USA Address - 254 Chapman Rd,",
    "Ste 208 #13379 Newark,",
    "Delaware 19702",
  ],
  phone = "+202-9393-9393 99",
  className = "",
}) => {
  return (
    <motion.div
      className={`max-w-sm w-full bg-[#F4FBE9] rounded-lg p-6 sm:p-8 shadow-md border border-green-200 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <h2 className="text-2xl sm:text-3xl font-extrabold text-green-900 mb-6 sm:mb-8">
        {title}
      </h2>
      <hr className="border-green-200 mb-6" />

      <div className="flex items-center mb-6 text-green-700">
        <FiMail className="w-6 h-6 mr-4 sm:mr-6 flex-shrink-0" />
        <a
          href={`mailto:${email}`}
          className="hover:underline text-gray-800 text-sm sm:text-base break-all"
        >
          {email}
        </a>
      </div>

      <div className="flex items-start mb-6 text-green-700">
        <FiMapPin className="w-6 h-6 mt-1 mr-4 sm:mr-6 flex-shrink-0" />
        <address className="not-italic text-gray-800 leading-relaxed text-sm sm:text-base">
          {address.map((line, idx) => (
            <span key={idx}>
              {line}
              <br />
            </span>
          ))}
        </address>
      </div>

      <div className="flex items-center text-green-700">
        <FiPhone className="w-6 h-6 mr-4 sm:mr-6 flex-shrink-0" />
        <a
          href={`tel:${phone.replace(/\s/g, "")}`}
          className="hover:underline text-gray-800 text-sm sm:text-base"
        >
          {phone}
        </a>
      </div>
    </motion.div>
  );
};

export default ContactCard;
