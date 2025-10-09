import React from "react";
import WorldImage from "../assets/images/WorldImage.png";
import SendCryptoImage from "../assets/images/SendCryptoImage.png";
import GivePlatform from "../assets/images/GivePlatform.png";

const Display = () => {
  return (
    <div className="w-full min-h-screen flex items-center justify-center px-4 py-16 md:py-24 bg-white">
      <div className="max-w-7xl w-full flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
        {/* Left Content */}
        <div className="flex-1 flex flex-col items-start">
          {/* GivePlatform image at the top */}
          <div className="mb-8 md:mb-12">
            <img
              src={GivePlatform}
              alt="Give Platform"
              className="max-w-xs md:max-w-md object-contain"
            />
          </div>

          {/* Main heading section with WorldImage between words */}
          <div className="mb-6 md:mb-8 w-full">
          <h1 className="font-[SF Pro Rounded] font-semibold text-[60px] md:text-[75px] leading-[70px] md:leading-[96px] tracking-[-0.5px] text-[#203B28] flex flex-col items-start">
              <span>Your Crypto Can</span>
              <div className="flex items-center justify-start mt-2 md:mt-4">
                <span>Change</span>
                <div 
                  className="mx-4 md:mx-6 w-16 h-16 md:w-20 md:h-20 border-4 border-white flex items-center justify-center"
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
                    className="w-10 h-10 md:w-12 md:h-12 object-contain" 
                  />
                </div>
                <span>Lives</span>
              </div>
            </h1>
          </div>

          {/* Body text with updated typography */}
          <p 
            className="mt-4 md:mt-6 max-w-2xl font-[SF Pro Rounded] font-medium mb-8"
            style={{
              fontSize: '20px',
              lineHeight: '28px',
              letterSpacing: '0px',
              color: '#00000073',
              width: '537px',
              height: '78px',
              opacity: 1
            }}
          >
            NGOS across Africa receive crypto donations instantly, securely and transparently so every contribution creates real impact without borders.
          </p>

          {/* Button with Hugeicons Send Icon */}
          <div className="flex gap-4 items-center">
            <button
              className="bg-[#F0B90B] text-[#2D2D2D] font-[SF_Pro_Rounded] font-medium py-3 px-6 lg:px-8 rounded-full transition text-sm lg:text-base flex items-center gap-2 hover:bg-[#e0ae0a]"
              style={{
                fontSize: '16px',
                lineHeight: '24px',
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
                className="w-5 h-5"
              >
                <path d="M22 2L11 13"/>
                <path d="M22 2l-7 20-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Right Content - SendCryptoImage */}
        <div className="flex-1 flex justify-center md:justify-end">
          <img
            src={SendCryptoImage}
            alt="SendCryptoImage"
            className="max-w-md md:max-w-xl object-contain border-[12px] border-[#71879C0F] rounded-3xl"
          />
        </div>
      </div>
    </div>
  );
};

export default Display;