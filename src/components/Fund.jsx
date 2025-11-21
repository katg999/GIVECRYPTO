import React from "react";
import SaveStreetChildren from "../assets/images/looogo.webp";
import PadrePio from "../assets/images/PAPIRUDE.png";
import HandsForHope from "../assets/images/HandsForHope.jpg";
import LoveUgandaFoundation from "../assets/images/LoveUganda.png";
import WellsOfLife from "../assets/images/WLLSOFLIFE.avif";

const Funded = () => {
  const testimonialCards = [
    {
      id: 1,
      logo: SaveStreetChildren,
      organization: "Save Street Children",
      text: "We receive donations instantly. We can fund programs immediately & reach donors worldwide.",
      logoSize: "w-8 h-8 sm:w-10 sm:h-10"
    },
    {
      id: 2,
      logo: PadrePio,
      organization: "Padre Pio Foundation",
      text: "Supporting African NGOs has never been easier. Crypto donations are fast, secure, and transparent.",
      logoSize: "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
    },
    {
      id: 3,
      logo: HandsForHope,
      organization: "Hands For Hope",
      text: "Crypto funds arrive in real time and convert to local currency effortlessly. It's simple and impactful.",
      logoSize: "w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12"
    },
  ];

  const logos = [
    SaveStreetChildren,
    PadrePio,
    HandsForHope,
    LoveUgandaFoundation,
    WellsOfLife,
  ];

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Top Section */}
      <div className="text-center mb-12 sm:mb-16">
        <h2 
          className="font-[SF_Pro_Rounded] font-semibold mb-6 sm:mb-8 px-4"
          style={{
            fontSize: 'clamp(1.75rem, 4vw, 2.125rem)',
            lineHeight: 'clamp(2.25rem, 5vw, 3.75rem)',
            letterSpacing: '0px',
            color: '#203B28'
          }}
        >
          Join NGOs receiving crypto donations today
        </h2>
        
        {/* Logos Grid */}
        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 lg:gap-12 mb-12 sm:mb-16 px-4">
          {logos.map((logo, index) => (
            <div key={index} className="flex items-center justify-center flex-1 min-w-[100px] sm:min-w-[120px] md:min-w-[150px]">
              <img
                src={logo}
                alt={`Logo ${index + 1}`}
                className="h-8 sm:h-10 md:h-12 lg:h-16 object-contain max-w-[80px] sm:max-w-[100px] md:max-w-[120px] lg:max-w-[150px]"
              />
            </div>
          ))}
        </div>

        {/* Voices of Impact Section */}
        <div className="text-center">
          <h3 
            className="font-[SF_Pro_Rounded] font-semibold mb-8 sm:mb-12 md:mb-16 px-4"
            style={{
              fontSize: 'clamp(2rem, 6vw, 3.5rem)',
              lineHeight: 'clamp(2.5rem, 7vw, 3.75rem)',
              letterSpacing: '0px',
              color: '#203B28'
            }}
          >
            Voices of Impact
          </h3>

          {/* Testimonial Cards */}
          <div className="flex flex-col lg:flex-row justify-center items-center gap-4 sm:gap-6 md:gap-8 max-w-6xl mx-auto px-4">
            {testimonialCards.map((card) => (
              <div
                key={card.id}
                className="rounded-xl sm:rounded-2xl flex flex-col items-center text-center w-full max-w-sm lg:max-w-xs xl:max-w-[320px]"
                style={{
                  border: '3px solid #E7F6EB',
                  height: 'clamp(220px, 40vw, 260px)',
                  gap: 'clamp(8px, 2vw, 10px)',
                  backgroundColor: '#F5FBF6',
                  padding: 'clamp(20px, 4vw, 28px) clamp(16px, 3vw, 20px)',
                }}
              >
                {/* Logo and Organization Name */}
                <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                  <img
                    src={card.logo}
                    alt={card.organization}
                    className={`${card.logoSize} object-contain rounded-full flex-shrink-0`}
                  />
                  <span 
                    className="font-[SF_Pro_Rounded] font-medium text-center"
                    style={{
                      fontSize: 'clamp(13px, 2vw, 15px)',
                      color: '#2D2D2D'
                    }}
                  >
                    {card.organization}
                  </span>
                </div>

                {/* Testimonial Text */}
                <p 
                  className="font-[SF_Pro_Rounded] font-medium flex-1 flex items-center"
                  style={{
                    fontSize: 'clamp(14px, 2vw, 17px)',
                    lineHeight: 'clamp(18px, 3vw, 22px)',
                    letterSpacing: '0%',
                    color: '#2D2D2DE5'
                  }}
                >
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Funded;