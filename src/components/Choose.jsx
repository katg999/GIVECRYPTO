import React from "react";
import FeaturedImage from "../assets/images/FeaturedNGO.png";

const Choose = () => {
  return (
    <section className="w-full min-h-screen py-8 md:py-12 bg-[#FFFAE9] px-4 sm:px-6 lg:px-8">
      {/* Featured NGO Section */}
      <div className="w-full">
        {/* Heading */}
        <h2 
          className="font-['SF_Pro_Rounded'] font-semibold text-center mx-auto mb-8 md:mb-12"
          style={{
            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
            lineHeight: 'clamp(2.75rem, 5.5vw, 3.75rem)',
            letterSpacing: '0px',
            color: '#203B28',
            width: 'auto',
            height: 'auto',
            maxWidth: '354px'
          }}
        >
          Featured NGO
        </h2>

        {/* Main Container */}
        <div className="border border-[#FFFAE9] rounded-[20px] md:rounded-[30px] p-4 sm:p-6 lg:p-9 max-w-[1258px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-6 md:gap-8 lg:gap-10">
            {/* Left Side - Image */}
            <div className="flex-1">
              <img
                src={FeaturedImage}
                alt="Featured NGO"
                className="w-full h-auto max-w-full object-cover rounded-lg aspect-[4/3] md:aspect-auto md:h-[400px] lg:h-[571px]"
              />
            </div>

            {/* Right Side - Content */}
            <div className="flex-1">
              {/* Content Card */}
              <div className="border border-[#187B43] rounded-[16px] md:rounded-[20px] p-2 bg-[#187B43] h-full">
                <div className="p-4 sm:p-6 h-full flex flex-col justify-between">
                  <div>
                    {/* Navbar */}
                    <div className="bg-[#FFFFFF12] border border-[#FFFFFF4D] rounded-full px-3 py-2 sm:px-4 sm:py-2 inline-flex items-center gap-2 mb-4 sm:mb-6">
                      <div className="w-[6px] h-[6px] bg-[#FFC501] rounded-full"></div>
                      <span className="font-['SF_Pro_Rounded'] font-medium text-[12px] sm:text-[14px] leading-[20px] sm:leading-[36px] text-white">
                        Clean water & environment
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['SF_Pro_Rounded'] font-bold text-[clamp(2rem,4vw,3.3125rem)] leading-[clamp(2.5rem,5vw,5rem)] text-[#FFC501] mb-3 sm:mb-4">
                      Hope for Life
                    </h3>

                    {/* Description */}
                    <p className="font-['SF_Pro_Rounded'] font-normal text-[16px] sm:text-[18px] leading-[22px] sm:leading-[26px] text-[#FFFFFFCC] max-w-full mb-4 sm:mb-6">
                      Our mission is to uplift vulnerable communities by improving
                      access to education, healthcare, and sustainable livelihoods. We
                      can receive global crypto donations instantly and transparently,
                      ensuring support reaches those in need without borders.
                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-2 mb-3 sm:mb-4">
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="18" 
                        height="18" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round"
                        className="text-white"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      <span className="font-['SF_Pro_Rounded'] font-normal text-[16px] sm:text-[18px] leading-[20px] sm:leading-[24px] text-[#FFFFFFCC]">
                        Kampala, Uganda
                      </span>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-px bg-white mb-3 sm:mb-4"></div>

                    {/* Stats */}
                    <div className="font-['SF_Pro_Rounded'] font-semibold text-[16px] sm:text-[18px] leading-[24px] sm:leading-[36px] text-[#FFFFFFCC] mb-4 sm:mb-6">
                      $45K raised • 320 donors
                    </div>
                  </div>

                  {/* Donate Button */}
                  <button className="bg-white text-[#203B28] font-['SF_Pro_Rounded'] font-medium text-[16px] sm:text-[18px] leading-[20px] sm:leading-[24px] rounded-full px-4 py-3 sm:px-6 sm:py-5 w-full flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors mt-4 sm:mt-0">
                    Donate Now
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      width="20" 
                      height="20" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                      className="w-4 h-4 sm:w-5 sm:h-5"
                    >
                      <path d="M22 2L11 13"/>
                      <path d="M22 2l-7 20-4-9-9-4 20-7z"/>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* See More NGOs Button */}
        <button
          className="bg-[#F0B90B] text-[#2D2D2D] font-['SF_Pro_Rounded'] font-medium rounded-full transition flex items-center justify-center gap-2 hover:bg-[#e0ae0a] mx-auto mt-8 md:mt-12"
          style={{
            width: 'clamp(140px, 40vw, 159px)',
            height: 'clamp(48px, 8vw, 56px)',
            gap: '2px',
            borderRadius: '43px',
            padding: 'clamp(16px, 4vw, 20px) clamp(20px, 4vw, 24px)',
            fontSize: 'clamp(14px, 2vw, 16px)',
            lineHeight: 'clamp(20px, 3vw, 24px)',
            letterSpacing: '0%'
          }}
        >
          See More NGOs
        </button>
      </div>
    </section>
  );
};

export default Choose;