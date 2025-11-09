import React from "react";
import FeaturedImage from "../assets/images/FeaturedNGO.png";

const Choose = () => {
  return (
    <section className="w-full min-h-screen py-12 bg-[#FFFAE9]">
      {/* Featured NGO Section */}
      <div className="w-full">
        {/* Heading */}
        <h2 
          className="font-['SF_Pro_Rounded'] font-semibold text-center mx-auto mb-12"
          style={{
            fontSize: '56px',
            lineHeight: '60px',
            letterSpacing: '0px',
            color: '#203B28',
            width: '354px',
            height: '60px'
          }}
        >
          Featured NGO
        </h2>

        {/* Main Container */}
        <div className="border border-[#FFFAE9] rounded-[30px] p-9 max-w-[1258px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-10">
            {/* Left Side - Image */}
            <div className="flex-1">
              <img
                src={FeaturedImage}
                alt="Featured NGO"
                className="w-full max-w-[577px] h-[571px] object-cover rounded-lg"
              />
            </div>

            {/* Right Side - Content */}
            <div className="flex-1">
              {/* Content Card */}
              <div className="border border-[#187B43] rounded-[20px] p-2 bg-[#187B43] h-full">
                <div className="p-6 h-full flex flex-col justify-between">
                  <div>
                    {/* Navbar */}
                    <div className="bg-[#FFFFFF12] border border-[#FFFFFF4D] rounded-full px-4 py-2 inline-flex items-center gap-2 mb-6">
                      <div className="w-[6px] h-[6px] bg-[#FFC501] rounded-full"></div>
                      <span className="font-['SF_Pro_Rounded'] font-medium text-[14px] leading-[36px] text-white">
                        Clean water & environment
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-['SF_Pro_Rounded'] font-bold text-[53px] leading-[80px] text-[#FFC501] mb-4">
                      Hope for Life
                    </h3>

                    {/* Description */}
                    <p className="font-['SF_Pro_Rounded'] font-normal text-[18px] leading-[26px] text-[#FFFFFFCC] max-w-[497px] mb-6">
                      Our mission is to uplift vulnerable communities by improving
                      access to education, healthcare, and sustainable livelihoods. We
                      can receive global crypto donations instantly and transparently,
                      ensuring support reaches those in need without borders.
                    </p>

                    {/* Location */}
                    <div className="flex items-center gap-2 mb-4">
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
                        className="text-white"
                      >
                        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                        <circle cx="12" cy="10" r="3"/>
                      </svg>
                      <span className="font-['SF_Pro_Rounded'] font-normal text-[18px] leading-[24px] text-[#FFFFFFCC]">
                        Kampala, Uganda
                      </span>
                    </div>

                    {/* Divider */}
                    <div className="w-full h-px bg-white mb-4"></div>

                    {/* Stats */}
                    <div className="font-['SF_Pro_Rounded'] font-semibold text-[18px] leading-[36px] text-[#FFFFFFCC] mb-6">
                      $45K raised • 320 donors
                    </div>
                  </div>

                  {/* Donate Button */}
                  <button className="bg-white text-[#203B28] font-['SF_Pro_Rounded'] font-medium text-[18px] leading-[24px] rounded-full px-6 py-5 w-full max-w-[508px] flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors">
                    Donate Now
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
          className="bg-[#F0B90B] text-[#2D2D2D] font-['SF_Pro_Rounded'] font-medium rounded-full transition flex items-center justify-center gap-2 hover:bg-[#e0ae0a] mx-auto mt-12"
          style={{
            width: '159px',
            height: '56px',
            gap: '2px',
            borderRadius: '43px',
            padding: '20px 24px',
            fontSize: '16px',
            lineHeight: '24px',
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