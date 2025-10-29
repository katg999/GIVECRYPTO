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
      logoSize: "w-10 h-10"
    },
    {
      id: 2,
      logo: PadrePio,
      organization: "Padre Pio Foundation",
      text: "Supporting African NGOs has never been easier. Crypto donations are fast, secure, and transparent.",
      logoSize: "w-12 h-12"
    },
    {
      id: 3,
      logo: HandsForHope,
      organization: "Hands For Hope",
      text: "Crypto funds arrive in real time and convert to local currency effortlessly. It's simple and impactful.",
      logoSize: "w-12 h-12"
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
    <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
      {/* Top Section */}
      <div className="text-center mb-16">
        <h2 
          className="font-[SF_Pro_Rounded] font-semibold mb-8"
          style={{
            fontSize: '34px',
            lineHeight: '60px',
            letterSpacing: '0px',
            color: '#203B28'
          }}
        >
          Join NGOs receiving crypto donations today
        </h2>
        
        {/* Logos Grid */}
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 mb-16">
          {logos.map((logo, index) => (
            <div key={index} className="flex items-center justify-center">
              <img
                src={logo}
                alt={`Logo ${index + 1}`}
                className="h-12 md:h-16 object-contain max-w-[120px] md:max-w-[150px]"
              />
            </div>
          ))}
        </div>

        {/* Voices of Impact Section */}
        <div className="text-center">
          <h3 
            className="font-[SF_Pro_Rounded] font-semibold mb-16"
            style={{
              fontSize: '56px',
              lineHeight: '60px',
              letterSpacing: '0px',
              color: '#203B28'
            }}
          >
            Voices of Impact
          </h3>

          {/* Testimonial Cards - Smaller to fit on single line */}
          <div className="flex flex-col md:flex-row justify-center items-stretch gap-6 md:gap-8 max-w-6xl mx-auto">
            {testimonialCards.map((card) => (
              <div
                key={card.id}
                className="rounded-2xl flex flex-col items-center text-center"
                style={{
                  border: '4px solid #E7F6EB',
                  width: '320px',
                  height: '260px',
                  gap: '10px',
                  backgroundColor: '#F5FBF6',
                  padding: '28px 20px',
                }}
              >
                {/* Logo and Organization Name */}
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={card.logo}
                    alt={card.organization}
                    className={`${card.logoSize} object-contain rounded-full`}
                  />
                  <span 
                    className="font-[SF_Pro_Rounded] font-medium"
                    style={{
                      fontSize: '15px',
                      color: '#2D2D2D'
                    }}
                  >
                    {card.organization}
                  </span>
                </div>

                {/* Testimonial Text */}
                <p 
                  className="font-[SF_Pro_Rounded] font-medium"
                  style={{
                    fontSize: '17px',
                    lineHeight: '22px',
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