import React from "react";
import WorldImage from "../assets/images/WorldImage.png";
import SendCryptoImage from "../assets/images/SendCryptoImage.png";
import GivePlatform from "../assets/images/GivePlatform.png";
import MTN from "../assets/images/MTN.png";
import AIRTEL from "../assets/images/AIRTEL.jpg";

const Display = () => {
  return (
    <div className="w-full min-h-screen bg-white">
      {/* Top Section */}
      <div className="w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 md:py-16 lg:py-24">
        <div className="max-w-7xl w-full flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-10 lg:gap-12">
          {/* Left Content */}
          <div className="flex-1 flex flex-col items-start w-full">
            {/* GivePlatform image at the top */}
            <div className="mb-6 md:mb-8 lg:mb-12 lg:mt-20 w-full">
              <img
                src={GivePlatform}
                alt="Give Platform"
                className="max-w-[280px] sm:max-w-xs md:max-w-md w-full object-contain"
              />
            </div>

            {/* Main heading section with WorldImage between words */}
            <div className="mb-6 md:mb-8 w-full">
              <h1 className="font-[SF Pro Rounded] font-semibold text-[clamp(2.5rem,6vw,4.6875rem)] leading-[clamp(3rem,7vw,6rem)] tracking-[-0.5px] text-[#203B28] flex flex-col items-start">
                <span className="text-left">Your Crypto Can</span>
                <div className="flex items-center justify-start mt-2 md:mt-3 lg:mt-4 flex-wrap gap-2 md:gap-4">
                  <span className="text-left">Change</span>
                  <div 
                    className="mx-2 md:mx-4 lg:mx-6 w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 border-2 sm:border-3 md:border-4 border-white flex items-center justify-center flex-shrink-0"
                    style={{
                      background: 'linear-gradient(180deg, #CEFDE2 0%, #23D36E 100%)',
                      boxShadow: `
                        0px 0px 0.76px 0px #B8B8B87A,
                        0px 0.76px 0.76px 0px #B8B8B86B,
                        0px 2.28px 1.52px 0px #B8B8B83D,
                        0px 3.8px 1.52px 0px #B8B8B812,
                        0px 6.08px 1.52px 0px #B8B8B803
                      `
                    }}
                  >
                    <img 
                      src={WorldImage} 
                      alt="World" 
                      className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 object-contain" 
                    />
                  </div>
                  <span className="text-left">Lives</span>
                </div>
              </h1>
            </div>

            {/* Body text with updated typography */}
            <p 
              className="mt-4 md:mt-6 max-w-2xl font-[SF Pro Rounded] font-medium mb-6 md:mb-8 w-full"
              style={{
                fontSize: 'clamp(1rem,2vw,1.25rem)',
                lineHeight: 'clamp(1.5rem,3vw,1.75rem)',
                letterSpacing: '0px',
                color: '#00000073',
                opacity: 1
              }}
            >
              NGOS across Africa receive crypto donations instantly, securely and transparently so every contribution creates real impact without borders.
            </p>

            {/* Button with Hugeicons Send Icon */}
            <div className="flex gap-4 items-center w-full">
              <button
                className="bg-[#F0B90B] text-[#2D2D2D] font-[SF_Pro_Rounded] font-medium py-3 px-6 lg:px-8 rounded-full transition text-sm lg:text-base flex items-center gap-2 hover:bg-[#e0ae0a] w-full sm:w-auto justify-center"
                style={{
                  fontSize: 'clamp(0.875rem,2vw,1rem)',
                  lineHeight: 'clamp(1.25rem,3vw,1.5rem)',
                  letterSpacing: '0%'
                }}
              >
                Start Receiving Crypto
                {/* Hugeicons Send Icon */}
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
                  <path d="M22 2L11 13"/>
                  <path d="M22 2l-7 20-4-9-9-4 20-7z"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Right Content - SendCryptoImage */}
          <div className="flex-1 flex justify-center lg:justify-end w-full mt-8 lg:mt-0">
            <img
              src={SendCryptoImage}
              alt="SendCryptoImage"
              className="max-w-full sm:max-w-md md:max-w-xl w-full object-contain border-8 md:border-[12px] border-[#71879C0F] rounded-2xl md:rounded-3xl"
            />
          </div>
        </div>
      </div>

      {/* Bottom Dark Section */}
      <div className="w-full max-w-6xl mx-auto bg-[#2D2D2D] py-12 md:py-16 px-4 sm:px-6 md:px-8 rounded-2xl md:rounded-3xl mt-8 md:mt-12 lg:mt-5 mx-4 sm:mx-6 lg:mx-auto">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 md:gap-10 lg:gap-12">
          {/* Left Content */}
          <div className="flex-1 w-full">
            <p className="font-['SF_Pro_Rounded'] font-medium text-[clamp(1.75rem,4vw,2.375rem)] leading-[clamp(2.25rem,5vw,3.1875rem)] tracking-[-1px] text-white align-middle text-center lg:text-left">
              When donors send donation in crypto,{" "}
              <span className="text-white">
                NGOs receive it instantly as Ugandan Shillings via Airtel Money, MTN Mobile Money, or bank. No delays. No borders.
              </span>
            </p>
          </div>

          {/* Right Content - Notification Card */}
          <div className="flex-1 flex justify-center lg:justify-end w-full max-w-md mx-auto lg:mx-0">
            <div 
              className="bg-white rounded-xl md:rounded-2xl p-4 sm:p-6 w-full relative"
              style={{
                border: '3px solid rgba(255, 255, 255, 0.9)',
                boxShadow: '-5px 4px 8px 0px rgba(255, 255, 255, 0.18) inset',
              }}
            >
              {/* Blurry border overlay */}
              <div 
                className="absolute inset-0 rounded-xl md:rounded-2xl pointer-events-none"
                style={{
                  border: '3px solid rgba(255, 255, 255, 0.9)',
                  filter: 'blur(2px)',
                  opacity: 0.7
                }}
              ></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Tick Icon with Circular Background */}
                <div className="flex justify-center mb-3 sm:mb-4">
                  <div className="relative">
                    {/* Outer Circle */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full bg-[#43B75D0F] flex items-center justify-center">
                      {/* Inner Circle with Tick */}
                      <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 rounded-full bg-[#43B75D] flex items-center justify-center">
                        <svg 
                          xmlns="http://www.w3.org/2000/svg" 
                          viewBox="0 0 24 24" 
                          fill="white" 
                          className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"
                        >
                          <path 
                            fillRule="evenodd" 
                            d="M19.916 4.626a.75.75 0 0 1 .208 1.04l-9 13.5a.75.75 0 0 1-1.154.114l-6-6a.75.75 0 0 1 1.06-1.06l5.353 5.353 8.493-12.74a.75.75 0 0 1 1.04-.207Z" 
                            clipRule="evenodd" 
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* "YOU HAVE RECEIVED" Text */}
                <p className="text-center font-['SF_Pro_Rounded'] font-normal text-[13px] sm:text-[14px] md:text-[15px] leading-[140%] tracking-[0%] text-[#7E8184] mb-2">
                  YOU HAVE RECEIVED
                </p>

                {/* Amount Text */}
                <p className="text-center font-['SF_Pro_Rounded'] font-semibold text-[clamp(1.5rem,3vw,1.75rem)] leading-[170%] tracking-[-2%] text-[#43B75D] mb-4 sm:mb-6">
                  + UGX 2,000,000
                </p>

                {/* Mobile Money Logos */}
                <div className="flex justify-center gap-3 sm:gap-4">
                  {/* MTN Logo */}
                  <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-[#FFCB05] flex items-center justify-center overflow-hidden">
                    <img 
                      src={MTN} 
                      alt="MTN Mobile Money" 
                      className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 object-contain"
                    />
                  </div>
                  
                  {/* Airtel Logo */}
                  <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 rounded-full bg-[#EF1C23] flex items-center justify-center overflow-hidden">
                    <img 
                      src={AIRTEL} 
                      alt="Airtel Money" 
                      className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Display;