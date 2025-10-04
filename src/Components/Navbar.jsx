import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';  // Import useLocation hook
import GetInTouch from './Form'; // Import your GetInTouch form component

const Navbar = () => {
  const menu = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isFormVisible, setIsFormVisible] = useState(false); // State for Get in Touch form visibility

  const location = useLocation(); // Get the current URL path

  // Toggle mobile menu visibility
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  // Toggle the visibility of the Get in Touch form
  const toggleFormVisibility = () => {
    setIsFormVisible(!isFormVisible);
  };

  useEffect(() => {
    // Close mobile menu when navigating to a new page
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      {/* Sticky Navbar */}
      <nav className="bg-[#F4FBE9] text-[#0C1300] shadow-md fixed top-0 w-full z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
          {/* Logo */}
          <div>
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <img
                src="https://themes.envytheme.com/ralo/wp-content/uploads/2024/02/ralo-black.png"
                alt="Ralo Logo"
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-10 font-bold text-gray-800">
            {menu.map((item, index) => (
              <Link key={index} to={item.path}>
                <li
                  className={`relative cursor-pointer capitalize hover:underline p-[5px] hover:text-[#547718] ${
                    location.pathname === item.path
                      ? 'text-[#547718] uppercase italic' // Apply active styles if current path matches
                      : ''
                  }`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                </li>
              </Link>
            ))}
          </ul>

          {/* Apply Now & Get in Touch Buttons (hidden on mobile) */}
          <div className="hidden md:flex space-x-4">
            <button
              onClick={toggleFormVisibility}
              className="border cursor-pointer border-green-700 text-green-700 px-5 py-2 rounded hover:bg-green-700 hover:text-white transition"
            >
              APPLY NOW !
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col space-y-1.5 focus:outline-none"
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 bg-gray-800 transition-transform duration-300 ${
                mobileMenuOpen ? 'rotate-45 translate-y-2' : ''
              }`}
            ></span>
            <span
              className={`block h-0.5 w-6 bg-gray-800 transition-opacity duration-300 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            ></span>
            <span
              className={`block h-0.5 w-6 bg-gray-800 transition-transform duration-300 ${
                mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
              }`}
            ></span>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white shadow-md border-t border-gray-200">
            <ul className="flex flex-col space-y-4 px-6 py-6 font-medium text-gray-800">
              {menu.map((item, index) => (
                <Link key={index} to={item.path}>
                  <li
                    className={`cursor-pointer capitalize hover:text-[#547718] ${
                      location.pathname === item.path
                        ? 'text-[#547718] uppercase' // Apply active styles for mobile menu
                        : ''
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </li>
                </Link>
              ))}
              <li>
                <button
                  onClick={toggleFormVisibility}
                  className="w-full border border-green-700 text-green-700 py-2 rounded hover:bg-green-700 hover:text-white transition"
                >
                  APPLY NOW
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Get In Touch Form */}
      {isFormVisible && (
        <div className="fixed inset-0 bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="bg-white rounded-lg p-6 max-w-lg w-full relative">
            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-gray-500 cursor-pointer hover:text-gray-700"
              onClick={toggleFormVisibility} // Close the form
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

      {/* Spacer div to prevent content from hiding behind fixed navbar */}
      <div className="pt-16"></div>
    </>
  );
};

export default Navbar;
