import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import Group1Logo from "../assets/images/Group1.png";
import GiveWater from "../assets/images/GiveWater.png";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "For NGOs", path: "/for-ngos" },
    { name: "For Donors", path: "/for-donors" },
    { name: "About", path: "/about" },
    { name: "Resources", path: "/resources" },
  ];

  // Close mobile menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
        setActiveDropdown(null);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Add scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  
  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg py-0" : "py-4 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          className={`bg-white rounded-full shadow-md transition-all duration-300 ${
            isScrolled ? "py-2" : "py-3"
          } ${mobileMenuOpen ? "rounded-b-none rounded-t-full" : ""}`}
        >
          <div className="flex justify-between items-center px-4 sm:px-6">
            {/* Brand */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              <img
                src={Group1Logo}
                alt="Give Crypto Logo"
                className="w-8 h-8 sm:w-9 sm:h-9"
              />
              <Link
                to="/"
                className="text-xl sm:text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors"
                style={{
                  fontFamily: "Sora, sans-serif",
                  fontWeight: 700,
                  fontSize: "19.34px",
                  lineHeight: "100%",
                  letterSpacing: "-0.03em",
                }}
                onClick={() => {
                  setActiveDropdown(null);
                  setMobileMenuOpen(false);
                }}
              >
                Give Crypto
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6 xl:space-x-8 bg-[#71879C0F] rounded-full px-4 lg:px-6 py-2">
              {navItems.map((item, index) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-sm lg:text-base font-medium transition-colors duration-200 hover:text-gray-600 ${
                    isActive(item.path) 
                      ? "text-gray-900 font-semibold" 
                      : "text-gray-700"
                  }`}
                >
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden md:flex items-center space-x-2 lg:space-x-3">
              <button className="bg-[#71879C0F] hover:bg-[#71879C1A] text-gray-700 font-medium py-2 px-3 lg:px-5 rounded-full transition-all duration-200 text-sm lg:text-base hover:shadow-sm">
                Login
              </button>

              <Link
                to="/register"
                className="bg-[#187B43] hover:bg-[#156B3A] text-white font-medium py-2 px-3 lg:px-5 rounded-full transition-all duration-200 text-sm lg:text-base hover:shadow-md"
              >
                Accept Donations
              </Link>

              <button className="bg-[#F0B90B] hover:bg-[#D4A309] text-[#2D2D2D] font-medium py-2 px-3 lg:px-5 rounded-full transition-all duration-200 text-sm lg:text-base hover:shadow-md">
                Donate Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors hover:bg-gray-100"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <XMarkIcon className="w-6 h-6 text-gray-800" />
                ) : (
                  <Bars3Icon className="w-6 h-6 text-gray-800" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div
            className={`md:hidden transition-all duration-300 ease-in-out overflow-hidden ${
              mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
            }`}
          >
            <div className="px-4 sm:px-6 py-4 bg-white border-t border-gray-200 rounded-b-3xl shadow-inner">
              {/* Mobile Navigation Items */}
              <div className="space-y-3">
                {navItems.map((item, index) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className={`block py-3 px-4 rounded-xl text-base font-medium transition-all duration-200 ${
                      isActive(item.path)
                        ? "bg-[#71879C0F] text-gray-900 border-l-4 border-[#187B43]"
                        : "text-gray-700 hover:bg-gray-50 hover:pl-5"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </div>

              {/* Mobile Buttons */}
              <div className="mt-6 space-y-3 border-t border-gray-200 pt-4">
                <button className="w-full bg-[#71879C0F] hover:bg-[#71879C1A] text-gray-700 font-medium py-3 px-4 rounded-xl transition-all duration-200 text-base text-center">
                  Login
                </button>

                <Link
                  to="/register"
                  className="block w-full bg-[#187B43] hover:bg-[#156B3A] text-white font-medium py-3 px-4 rounded-xl transition-all duration-200 text-base text-center"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Accept Donations
                </Link>

                <button className="w-full bg-[#F0B90B] hover:bg-[#D4A309] text-[#2D2D2D] font-medium py-3 px-4 rounded-xl transition-all duration-200 text-base text-center">
                  Donate Now
                </button>
              </div>
            </div>
          </div>
        </nav>

        {/* Mobile Menu Backdrop */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </div>
    </div>
  );
};

export default Navbar;