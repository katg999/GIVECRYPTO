import React from "react";
import Group1Logo from "../assets/images/Group1.png";

const Footer = () => {
  return (
    <footer className="w-full py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-[#2D2D2D]">
      <div className="max-w-6xl mx-auto">
        {/* Brand Section - Centered */}
        <div className="flex flex-col items-center text-center gap-8 mb-12">
          <div className="flex items-center space-x-2 mb-4">
            <img src={Group1Logo} alt="Give Crypto Logo" className="w-8 h-8" />
            <span
              className="text-white"
              style={{
                fontFamily: "Sora, sans-serif",
                fontWeight: 700,
                fontSize: "19.34px",
                lineHeight: "100%",
                letterSpacing: "-0.03em",
              }}
            >
              Give Crypto
            </span>
          </div>
          <p
            className="text-white"
            style={{
              fontFamily: "SF Pro Rounded",
              fontWeight: 600,
              fontSize: "49px",
              lineHeight: "100%",
              letterSpacing: "0%",
            }}
          >
            Your Crypto can change lives
          </p>
        </div>

        {/* Main Divider */}
        <div className="border-t border-[#FFFFFF20] my-6 sm:my-8"></div>

        {/* Footer Links Section */}
        <div className="flex flex-col lg:flex-row justify-between gap-8 sm:gap-12">
          {/* Quick Links Column */}
          <div
            className="pr-4 border-r border-[#FFFFFF20] text-center"
            style={{ width: "200px", height: "316px", gap: "32px" }}
          >
            <h4
              className="mb-4 uppercase"
              style={{
                fontFamily: "SF Pro Rounded",
                fontWeight: 700,
                fontSize: "14px",
                lineHeight: "20px",
                letterSpacing: "3px",
                color: "#FFFFFF66",
              }}
            >
              QUICK LINKS
            </h4>
            <ul className="space-y-3">
              {["Home", "NGOs", "Resources", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-white"
                    style={{
                      fontFamily: "SF Pro Rounded",
                      fontWeight: 400,
                      fontSize: "16px",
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
            className="pr-4 border-r border-[#FFFFFF20] flex flex-col items-start ml-8"
            style={{ width: "200px", height: "316px", gap: "32px" }}
          >
            <h4
              className="mb-4 uppercase"
              style={{
                fontFamily: "SF Pro Rounded",
                fontWeight: 700,
                fontSize: "14px",
                lineHeight: "20px",
                letterSpacing: "3px",
                color: "#FFFFFF66",
              }}
            >
              Know this
            </h4>
            <ul className="space-y-3">
              {["Terms of Use", "Privacy Policy"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-white"
                    style={{
                      fontFamily: "SF Pro Rounded",
                      fontWeight: 400,
                      fontSize: "16px",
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
            className="pr-4 border-r border-[#FFFFFF20] flex flex-col items-start ml-8"
            style={{ width: "200px", height: "316px", gap: "32px" }}
          >
            <h4
              className="mb-4 uppercase"
              style={{
                fontFamily: "SF Pro Rounded",
                fontWeight: 700,
                fontSize: "14px",
                lineHeight: "20px",
                letterSpacing: "3px",
                color: "#FFFFFF66",
              }}
            >
              Follow us
            </h4>
            <ul className="space-y-3">
              {["LinkedIn", "X (Formerly Twitter)"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="transition-colors text-white"
                    style={{
                      fontFamily: "SF Pro Rounded",
                      fontWeight: 400,
                      fontSize: "16px",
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
            className="flex flex-col items-center gap-4"
            style={{ width: "200px", height: "316px", gap: "32px" }}
          >
            <button
              className="bg-[#F0B90B] text-[#2D2D2D] font-medium rounded-full transition flex items-center justify-center gap-2 hover:bg-[#e0ae0a]"
              style={{
                width: "153.11270141601562px",
                height: "56px",
                gap: "2px",
                borderRadius: "43px",
                padding: "20px 24px",
                fontSize: "16px",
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
                className="w-5 h-5"
              >
                <path d="M22 2L11 13" />
                <path d="M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>

            <button
              className="border border-[#F0B90B80] text-[#F0B90B] font-medium rounded-full transition flex items-center justify-center gap-2 hover:bg-[#F0B90B10]"
              style={{
                width: "153.11270141601562px",
                height: "56px",
                gap: "2px",
                borderRadius: "43px",
                padding: "20px 24px",
                fontSize: "16px",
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
                className="w-5 h-5"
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
              fontSize: "16px",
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
