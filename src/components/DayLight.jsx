import React from "react";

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
      </div>
    </div>
  );
};

export default DayLight;