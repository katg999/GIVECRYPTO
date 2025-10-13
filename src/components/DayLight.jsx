import React from "react";
import Group1Logo from '../assets/images/Group1.png';
import GiveWater from '../assets/images/GiveWater.png';

const DayLight = () => {
  return (
    <div className="w-full py-8 sm:py-12 md:py-20 px-4 sm:px-6 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Conjoined Buttons */}
        <div className="flex items-center justify-center">
          <div className="relative flex">
            <button className="bg-[#187B43] text-white font-['SF_Pro_Rounded'] font-medium text-[16px] leading-[24px] tracking-[0%] text-center align-middle capitalize py-3 px-8 rounded-full relative z-10 -mr-4 border-2 border-[#187B43]">
              NGOs
            </button>
            <button className="bg-[#E7F6EB] text-[#2D2D2D] font-['SF_Pro_Rounded'] font-medium text-[16px] leading-[24px] tracking-[0%] text-center align-middle capitalize py-3 px-8 rounded-full border-2 border-[#E7F6EB]">
              Donors
            </button>
          </div>
        </div>

        {/* Heading */}
        <h2 className="mt-12 text-[#203B28] font-sfpro font-semibold text-[56px] leading-[60px] tracking-[-1px] text-center align-middle mb-8 sm:mb-12 md:mb-16">
          Receive Crypto in 3 steps
        </h2>

        {/* Three Square Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12">
          {/* Card 1 */}
          <div 
            className="bg-[#FFFAE9] border-[4px] border-[#FFF3C1] rounded-2xl p-6 text-center"
            style={{
              boxShadow: '-5px 4px 8px 0px rgba(255, 255, 255, 0.18) inset'
            }}
          >
            <div className="text-[#F0B90B] font-['SF_Pro_Rounded'] font-bold text-[100px] leading-[100%] tracking-[0%] mb-4">
              1
            </div>
            <h3 className="text-[#2D2D2D] font-['SF_Pro_Rounded'] font-semibold text-[26px] leading-[30px] tracking-[0%] mb-4">
              Register your NGO
            </h3>
            <p className="text-[#888B8E] font-['SF_Pro_Rounded'] font-medium text-[18px] leading-[132%] tracking-[0%]">
              Sign up, verify your organization, and get listed on our platform.
            </p>
          </div>

          {/* Card 2 */}
          <div 
            className="bg-[#FFFAE9] border-[4px] border-[#FFF3C1] rounded-2xl p-6 text-center"
            style={{
              boxShadow: '-5px 4px 8px 0px rgba(255, 255, 255, 0.18) inset'
            }}
          >
            <div className="text-[#F0B90B] font-['SF_Pro_Rounded'] font-bold text-[100px] leading-[100%] tracking-[0%] mb-4">
              2
            </div>
            <h3 className="text-[#2D2D2D] font-['SF_Pro_Rounded'] font-semibold text-[26px] leading-[30px] tracking-[0%] mb-4">
              Share your profile
            </h3>
            <p className="text-[#888B8E] font-['SF_Pro_Rounded'] font-medium text-[18px] leading-[132%] tracking-[0%]">
              Tell your story, showcase your impact, and attract global donors.
            </p>
          </div>

          {/* Card 3 */}
          <div 
            className="bg-[#FFFAE9] border-[4px] border-[#FFF3C1] rounded-2xl p-6 text-center"
            style={{
              boxShadow: '-5px 4px 8px 0px rgba(255, 255, 255, 0.18) inset'
            }}
          >
            <div className="text-[#F0B90B] font-['SF_Pro_Rounded'] font-bold text-[100px] leading-[100%] tracking-[0%] mb-4">
              3
            </div>
            <h3 className="text-[#2D2D2D] font-['SF_Pro_Rounded'] font-semibold text-[26px] leading-[30px] tracking-[0%] mb-4">
              Receive donations instantly
            </h3>
            <p className="text-[#888B8E] font-['SF_Pro_Rounded'] font-medium text-[18px] leading-[132%] tracking-[0%]">
              Receive donations, convert to mobile money or bank. Fast, secure, borderless.
            </p>
          </div>
        </div>

        {/* Full width background container - Fixed to cover entire screen */}
        <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-[#F5FBF6] mt-20 py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
            {/* Bottom Two Square Cards - Reduced size */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12">
              {/* Left Square Card - Reduced size */}
              <div className="bg-[#F0B90B] rounded-3xl p-6 sm:p-8">
                <h3 className="text-[#203B28] font-['SF_Pro_Rounded'] font-semibold text-[40px] leading-[50px] tracking-[0px] align-middle mb-6">
                  Why Give Crypto matters
                </h3>
                
                <div className="space-y-4">
                  {/* Rectangle Card 1 - Icon on right with darker background */}
                  <div className="bg-[#E6A700] rounded-2xl p-4 flex items-start gap-4">
                    <p className="text-[#2D2D2D] font-['SF_Pro_Rounded'] font-semibold text-[16px] leading-[22px] tracking-[0%] align-middle flex-1">
                      Fast, borderless donations reaching NGOs across Africa in minutes
                    </p>
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">
                      <img src={Group1Logo} alt="Icon" className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Rectangle Card 2 - Icon on right with darker background */}
                  <div className="bg-[#E6A700] rounded-2xl p-4 flex items-start gap-4">
                    <p className="text-[#2D2D2D] font-['SF_Pro_Rounded'] font-semibold text-[16px] leading-[22px] tracking-[0%] align-middle flex-1">
                      Lower fees than traditional transfers → more goes to impact
                    </p>
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">
                      <img src={Group1Logo} alt="Icon" className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Rectangle Card 3 - Icon on right with darker background */}
                  <div className="bg-[#E6A700] rounded-2xl p-4 flex items-start gap-4">
                    <p className="text-[#2D2D2D] font-['SF_Pro_Rounded'] font-semibold text-[16px] leading-[22px] tracking-[0%] align-middle flex-1">
                      Transparent and traceable, powered by blockchain
                    </p>
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">
                      <img src={Group1Logo} alt="Icon" className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Rectangle Card 4 - Icon on right with darker background */}
                  <div className="bg-[#E6A700] rounded-2xl p-4 flex items-start gap-4">
                    <p className="text-[#2D2D2D] font-['SF_Pro_Rounded'] font-semibold text-[16px] leading-[22px] tracking-[0%] align-middle flex-1">
                      Empowering African communities through modern digital giving
                    </p>
                    <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center">
                      <img src={Group1Logo} alt="Icon" className="w-6 h-6" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Square Card - Image covering entire card */}
              <div className="bg-[#F0B90B] rounded-3xl p-0 overflow-hidden flex items-center justify-center min-h-[400px]">
                <img 
                  src={GiveWater} 
                  alt="Give Water" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DayLight;