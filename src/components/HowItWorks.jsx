import React from "react";
import AfricaImage from "../assets/images/Africa.png";
import UgandaImage from "../assets/images/Uganda.png";

const HowItWorks = () => {
  return (
    <div className="w-full min-h-screen relative overflow-hidden" style={{ backgroundColor: '#FFFAE9' }}>
      {/* Africa background image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${AfricaImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          opacity: 0.3
        }}
      >
      </div>

      <div className="relative z-10 w-full py-8 sm:py-12 md:py-16 px-4 sm:px-6 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          {/* Main Modal Section */}
          <div className="w-full flex justify-center mb-16 md:mb-24">
            <div 
              className="bg-[#187B43] rounded-3xl flex flex-col items-center justify-center text-center relative overflow-hidden"
              style={{
                maxWidth: '1258px',
                width: '100%',
                height: '181px',
                gap: '10px',
                borderRadius: '30px',
                padding: '27px 20px',
              }}
            >
              {/* Main Title */}
              <h2 
                className="text-white font-[SF_Pro_Rounded] font-semibold mb-4"
                style={{
                  fontSize: '56px',
                  lineHeight: '120%',
                  letterSpacing: '0%',
                }}
              >
                Our Giving footprint
              </h2>
              
              {/* Subtitle */}
              <p 
                className="text-white font-[SF_Pro_Rounded] font-normal max-w-4xl px-4"
                style={{
                  fontSize: '18px',
                  lineHeight: '120%',
                  letterSpacing: '0%',
                }}
              >
                Give Crypto is connecting donors worldwide with African NGOs, making crypto giving fast, secure, and borderless.
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="text-center mb-12 md:mb-16">
            <h3 
              className="font-[SF_Pro_Rounded] font-semibold mb-16"
              style={{
                fontSize: '34px',
                lineHeight: '60px',
                letterSpacing: '0px',
                color: '#203B28'
              }}
            >
              See our numbers
            </h3>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 max-w-4xl mx-auto">
              {/* Total Donations */}
              <div className="text-center">
                <div 
                  className="font-[SF_Pro_Rounded] font-semibold mb-2"
                  style={{
                    fontSize: '64px',
                    lineHeight: '60px',
                    letterSpacing: '-1px',
                    color: '#F0B90B'
                  }}
                >
                  $1.2M+
                </div>
                <p 
                  className="font-[SF_Pro_Rounded] font-medium"
                  style={{
                    fontSize: '20px',
                    lineHeight: '28px',
                    letterSpacing: '0%',
                    color: '#2D2D2D'
                  }}
                >
                  Total donations received
                </p>
              </div>

              {/* NGOs Onboarded */}
              <div className="text-center">
                <div 
                  className="font-[SF_Pro_Rounded] font-semibold mb-2"
                  style={{
                    fontSize: '64px',
                    lineHeight: '60px',
                    letterSpacing: '-1px',
                    color: '#F0B90B'
                  }}
                >
                  150+
                </div>
                <p 
                  className="font-[SF_Pro_Rounded] font-medium"
                  style={{
                    fontSize: '20px',
                    lineHeight: '28px',
                    letterSpacing: '0%',
                    color: '#2D2D2D'
                  }}
                >
                  NGOs onboarded
                </p>
              </div>

              {/* Countries Supported */}
              <div className="text-center">
                <div className="flex items-center justify-center gap-3 mb-2">
                  <div 
                    className="font-[SF_Pro_Rounded] font-semibold"
                    style={{
                      fontSize: '64px',
                      lineHeight: '60px',
                      letterSpacing: '-1px',
                      color: '#F0B90B'
                    }}
                  >
                    1
                  </div>
                  {/* Uganda Image Container */}
                  <div 
                    className="rounded-full border-[1.4px] border-white flex items-center justify-center overflow-hidden relative"
                    style={{
                      width: '60px',
                      height: '60px',
                      background: 'linear-gradient(180deg, #CEFDE2 0%, #23D36E 100%)',
                      boxShadow: `
                        0px 0px 0.53px 0px #B8B8B87A,
                        0px 0.53px 0.53px 0px #B8B8B86B,
                        0px 1.6px 1.06px 0px #B8B8B83D,
                        0px 2.66px 1.06px 0px #B8B8B812,
                        0px 4.26px 1.06px 0px #B8B8B803
                      `
                    }}
                  >
                    <img
                      src={UgandaImage}
                      alt="Uganda"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <p 
                  className="font-[SF_Pro_Rounded] font-medium"
                  style={{
                    fontSize: '20px',
                    lineHeight: '28px',
                    letterSpacing: '0%',
                    color: '#2D2D2D'
                  }}
                >
                  Countries supported
                </p>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="text-center mt-12 md:mt-16">
            <button
              className="bg-[#F0B90B] text-[#2D2D2D] font-[SF_Pro_Rounded] font-medium rounded-full transition flex items-center gap-2 hover:bg-[#e0ae0a] mx-auto"
              style={{
                width: '153.11270141601562px',
                height: '56px',
                gap: '2px',
                borderRadius: '43px',
                padding: '20px 24px',
                fontSize: '16px',
                lineHeight: '24px',
                letterSpacing: '0%'
              }}
            >
              See Demo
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
      </div>
    </div>
  );
};

export default HowItWorks;