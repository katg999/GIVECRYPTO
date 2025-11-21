import React from "react";
import Group1Logo from "../assets/images/Group1.png";

const Footer = () => {
  return (
    <footer className="w-full py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#2D2D2D]">
      <div className="max-w-6xl mx-auto">
        {/* Brand Section - Centered */}
        <div className="flex flex-col items-center text-center gap-6 sm:gap-8 mb-8 sm:mb-12">
          <div className="flex items-center space-x-2 mb-3 sm:mb-4">
            <img src={Group1Logo} alt="Give Crypto Logo" className="w-6 h-6 sm:w-8 sm:h-8" />
            <span
              className="text-white"
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 700,
                fontSize: "clamp(16px, 4vw, 19.34px)",
                lineHeight: "100%",
                letterSpacing: "-0.03em",
              }}
            >
              Give Crypto
            </span>
          </div>
          <p
            className="text-white px-4"
            style={{
              fontFamily: "SF Pro Rounded",
              fontWeight: 600,
              fontSize: "clamp(2rem, 6vw, 3.0625rem)",
              lineHeight: "clamp(2.5rem, 7vw, 3.5rem)",
              letterSpacing: "0%",
            }}
          >
            Your Crypto can change lives
          </p>
        </div>

        {/* Main Divider */}
        <div className="border-t border-[#FFFFFF20] my-6 sm:my-8"></div>

        {/* Footer Links Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-8 sm:gap-10 lg:gap-12">
          {/* Quick Links Column */}
          <div
            className="lg:pr-4 lg:border-r border-[#FFFFFF20] text-center lg:text-left w-full lg:w-auto"
            style={{
              height: "auto",
              gap: "clamp(1.5rem, 3vw, 2rem)",
            }}
          >
            <h4
              className="mb-3 sm:mb-4 uppercase"
              style={{
                fontFamily: "SF Pro Rounded",
                fontWeight: 700,
                fontSize: "clamp(12px, 2vw, 14px)",
                lineHeight: "20px",
                letterSpacing: "3px",
                color: "#FFFFFF66",
              }}
            >
              QUICK LINKS
            </h4>
            <ul className="space-y-2 sm:space-y-3">
              {["Home", "NGOs", "Resources", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-white hover:text-[#F0B90B] block py-1 sm:py-0"
                    style={{
                      fontFamily: "SF Pro Rounded",
                      fontWeight: 400,
                      fontSize: "clamp(14px, 2vw, 16px)",
                      lineHeight: "24px",
                      letterSpacing: "0%",
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Know This Column */}
          <div
            className="lg:pr-4 lg:border-r border-[#FFFFFF20] flex flex-col items-center lg:items-start w-full lg:w-auto mt-6 lg:mt-0"
            style={{
              height: "auto",
              gap: "clamp(1.5rem, 3vw, 2rem)",
            }}
          >
            <h4
              className="mb-3 sm:mb-4 uppercase"
              style={{
                fontFamily: "SF Pro Rounded",
                fontWeight: 700,
                fontSize: "clamp(12px, 2vw, 14px)",
                lineHeight: "20px",
                letterSpacing: "3px",
                color: "#FFFFFF66",
              }}
            >
              Know this
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-center lg:text-left">
              {["Terms of Use", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-white hover:text-[#F0B90B] block py-1 sm:py-0"
                    style={{
                      fontFamily: "SF Pro Rounded",
                      fontWeight: 400,
                      fontSize: "clamp(14px, 2vw, 16px)",
                      lineHeight: "24px",
                      letterSpacing: "0%",
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow Us Column */}
          <div
            className="lg:pr-4 lg:border-r border-[#FFFFFF20] flex flex-col items-center lg:items-start w-full lg:w-auto mt-6 lg:mt-0"
            style={{
              height: "auto",
              gap: "clamp(1.5rem, 3vw, 2rem)",
            }}
          >
            <h4
              className="mb-3 sm:mb-4 uppercase"
              style={{
                fontFamily: "SF Pro Rounded",
                fontWeight: 700,
                fontSize: "clamp(12px, 2vw, 14px)",
                lineHeight: "20px",
                letterSpacing: "3px",
                color: "#FFFFFF66",
              }}
            >
              Follow us
            </h4>
            <ul className="space-y-2 sm:space-y-3 text-center lg:text-left">
              {["LinkedIn", "X (Formerly Twitter)"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-white hover:text-[#F0B90B] block py-1 sm:py-0"
                    style={{
                      fontFamily: "SF Pro Rounded",
                      fontWeight: 400,
                      fontSize: "clamp(14px, 2vw, 16px)",
                      lineHeight: "24px",
                      letterSpacing: "0%",
                    }}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Buttons Column */}
          <div
            className="flex flex-col items-center gap-3 sm:gap-4 w-full lg:w-auto mt-6 lg:mt-0"
            style={{
              height: "auto",
              gap: "clamp(1.5rem, 3vw, 2rem)",
            }}
          >
            <button
              className="bg-[#F0B90B] text-[#2D2D2D] font-medium rounded-full transition flex items-center justify-center gap-2 hover:bg-[#e0ae0a] w-full sm:w-auto"
              style={{
                width: "clamp(140px, 40vw, 153px)",
                height: "clamp(48px, 8vw, 56px)",
                gap: "2px",
                borderRadius: "43px",
                padding: "clamp(16px, 4vw, 20px) clamp(20px, 4vw, 24px)",
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: "24px",
                letterSpacing: "0%",
                fontFamily: "SF Pro Rounded",
              }}
            >
              Start Giving
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 sm:w-5 sm:h-5"
              >
                <path d="M22 2L11 13" />
                <path d="M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>

            <button
              className="border border-[#F0B90B80] text-[#F0B90B] font-medium rounded-full transition flex items-center justify-center gap-2 hover:bg-[#F0B90B10] w-full sm:w-auto"
              style={{
                width: "clamp(140px, 40vw, 153px)",
                height: "clamp(48px, 8vw, 56px)",
                gap: "2px",
                borderRadius: "43px",
                padding: "clamp(16px, 4vw, 20px) clamp(20px, 4vw, 24px)",
                fontSize: "clamp(14px, 2vw, 16px)",
                lineHeight: "24px",
                letterSpacing: "0%",
                fontFamily: "SF Pro Rounded",
                background: "#2D2D2D",
              }}
            >
              Register NGO
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#F0B90B"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 sm:w-5 sm:h-5"
              >
                <path d="M22 2L11 13" />
                <path d="M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Bottom Divider */}
        <div className="border-t border-[#FFFFFF20] my-6 sm:my-8"></div>

        {/* Copyright */}
        <div className="text-center">
          <p
            style={{
              fontFamily: "SF Pro Rounded",
              fontWeight: 400,
              fontSize: "clamp(14px, 2vw, 16px)",
              lineHeight: "16px",
              letterSpacing: "0%",
              color: "#FFFFFF66",
            }}
          >
            ©2025 Give Crypto. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;