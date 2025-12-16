import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { ArrowRight } from "lucide-react";
import AboutImage from "../assets/images/AboutImage.png";
import Group1Logo from "../assets/images/Group1.png";
import GiveWater from "../assets/images/GiveWater.png";
import UgandaImage from "../assets/images/Uganda.png";
import BrianImage from "../assets/images/BRIAN.png";
import CharityImage from "../assets/images/CHARITY.png";
import AgnesImage from "../assets/images/AGNES.png";
import Footer from "../components/Footer";

const About = () => {
  const teamMembers = [
    {
      image: BrianImage,
      name: "Brian Gilbert",
      role: "Software Developer",
    },
    {
      image: CharityImage,
      name: "Charity Atuheire Barigye",
      role: "Head of Marketing & Sales",
    },
    {
      image: AgnesImage,
      name: "Nassanya Agnes",
      role: "Marketing Coordinator",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 md:pt-28 lg:pt-32 pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          {/* Text Row */}
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-12 items-start mb-8 lg:mb-12">
            {/* Left Column - Main Heading */}
            <div className="lg:w-1/2">
              <h1
                className="font-['SF_Pro_Rounded'] font-semibold mb-4 lg:mb-0"
                style={{
                  fontSize: "clamp(2rem, 4.5vw, 3.5rem)",
                  lineHeight: "clamp(2.25rem, 4.5vw, 3.375rem)",
                  letterSpacing: "-0.5px",
                  color: "#203B28",
                }}
              >
                Give Crypto transforms charitable giving across Africa
              </h1>
            </div>

            {/* Right Column - Description Text */}
            <div className="lg:w-1/2">
              <p
                className="font-['SF_Pro_Rounded'] font-normal"
                style={{
                  fontSize: "clamp(0.875rem, 1.8vw, 1.25rem)",
                  lineHeight: "clamp(1.375rem, 2.5vw, 1.75rem)",
                  letterSpacing: "0px",
                  color: "#00000073",
                }}
              >
                With over 14,000 NGOs in Uganda alone, many struggle to access
                timely and transparent funding. Traditional donations are often
                slow and cumbersome, despite mobile money platforms like MTN
                Mobile Money handling over UGX 435 billion daily.
                <br />
                <br />
                Give Crypto bridges the gap: donors send crypto, and NGOs
                receive funds instantly as mobile money or bank deposits — fast,
                secure, and borderless.
              </p>
            </div>
          </div>

          {/* Full Width Image */}
          <div className="w-full mt-4">
            <img
              src={AboutImage}
              alt="Give Crypto Impact"
              className="w-full h-auto rounded-lg object-cover"
            />
          </div>
        </div>
      </section>

      {/* Purpose & Vision Section */}
      <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#FFFAE9]">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Left Card - Purpose & Vision */}
            <Card
              className="lg:w-1/2 p-4 sm:p-5 lg:p-6 flex flex-col"
              style={{
                backgroundColor: "#187B43",
                borderRadius: "20px",
                minHeight: "clamp(280px, 40vw, 387px)",
              }}
            >
              <h2
                className="font-['SF_Pro_Rounded'] font-semibold mb-4 sm:mb-6 lg:mb-8"
                style={{
                  fontSize: "clamp(1.75rem, 4vw, 3.5rem)",
                  lineHeight: "clamp(2rem, 5vw, 4.5rem)",
                  letterSpacing: "0px",
                  color: "#FFFFFF",
                }}
              >
                Our Purpose & Vision
              </h2>

              {/* Mission Section */}
              <div
                className="mb-3 sm:mb-4 lg:mb-6 p-3 sm:p-4 rounded-lg flex-1"
                style={{
                  backgroundColor: "#FFFFFF0D",
                }}
              >
                <div className="flex justify-between items-start h-full">
                  <div className="flex-1 pr-2 sm:pr-3">
                    <p className="font-['SF_Pro_Rounded'] break-words">
                      <span
                        style={{
                          fontWeight: "700",
                          fontSize: "clamp(0.75rem, 1.5vw, 1.125rem)",
                          lineHeight: "clamp(1.125rem, 2.5vw, 1.625rem)",
                          letterSpacing: "0%",
                          color: "#FFFFFFF2",
                        }}
                      >
                        MISSION:{" "}
                      </span>
                      <span
                        style={{
                          fontWeight: "600",
                          fontSize: "clamp(0.75rem, 1.5vw, 1.125rem)",
                          lineHeight: "clamp(1.125rem, 2.5vw, 1.625rem)",
                          letterSpacing: "0%",
                          color: "#FFFFFFF2",
                        }}
                      >
                        To normalize crypto-powered donations across Africa,
                        making them fast, secure, and impactful
                      </span>
                    </p>
                  </div>
                  <div className="ml-2 sm:ml-3 lg:ml-4 flex-shrink-0 mt-1">
                    <img
                      src={Group1Logo}
                      alt="Mission"
                      className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 object-contain"
                      style={{
                        transform: "rotate(-180deg)",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Vision Section */}
              <div
                className="p-3 sm:p-4 rounded-lg flex-1"
                style={{
                  backgroundColor: "#FFFFFF0D",
                }}
              >
                <div className="flex justify-between items-start h-full">
                  <div className="flex-1 pr-2 sm:pr-3">
                    <p className="font-['SF_Pro_Rounded'] break-words">
                      <span
                        style={{
                          fontWeight: "700",
                          fontSize: "clamp(0.75rem, 1.5vw, 1.125rem)",
                          lineHeight: "clamp(1.125rem, 2.5vw, 1.625rem)",
                          letterSpacing: "0%",
                          color: "#FFFFFFF2",
                        }}
                      >
                        VISION:{" "}
                      </span>
                      <span
                        style={{
                          fontWeight: "500",
                          fontSize: "clamp(0.75rem, 1.5vw, 1.125rem)",
                          lineHeight: "clamp(1.125rem, 2.5vw, 1.625rem)",
                          letterSpacing: "0%",
                          color: "#FFFFFFF2",
                        }}
                      >
                        A future where generosity is instant, transparent, and
                        borderless, with crypto as the new norm for giving
                      </span>
                    </p>
                  </div>
                  <div className="ml-2 sm:ml-3 lg:ml-4 flex-shrink-0 mt-1">
                    <img
                      src={Group1Logo}
                      alt="Vision"
                      className="w-6 h-6 sm:w-8 sm:h-8 lg:w-10 lg:h-10 object-contain"
                      style={{
                        transform: "rotate(-180deg)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </Card>

            {/* Right Card - Image */}
            <div className="lg:w-1/2 flex justify-center items-center">
              <div className="w-full h-full flex items-center justify-center">
                <img
                  src={GiveWater}
                  alt="Give Water Initiative"
                  className="w-full h-full max-h-[250px] sm:max-h-[300px] lg:max-h-[387px] object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2
            className="font-['SF_Pro_Rounded'] font-semibold text-center mb-8 md:mb-12 lg:mb-16"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3.5rem)",
              lineHeight: "clamp(2rem, 4.5vw, 3.75rem)",
              letterSpacing: "-0.5px",
              color: "#203B28",
            }}
          >
            Our Impact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            {/* Total Donations */}
            <div className="text-center p-4">
              <div
                className="font-['SF_Pro_Rounded'] font-semibold mb-2"
                style={{
                  fontSize: "clamp(2rem, 5vw, 4rem)",
                  lineHeight: "clamp(2.5rem, 6vw, 3.75rem)",
                  letterSpacing: "-1px",
                  color: "#F0B90B",
                }}
              >
                $1.2M+
              </div>
              <p
                className="font-['SF_Pro_Rounded'] font-medium"
                style={{
                  fontSize: "clamp(0.875rem, 1.8vw, 1.25rem)",
                  lineHeight: "clamp(1.25rem, 2.5vw, 1.75rem)",
                  letterSpacing: "0%",
                  color: "#2D2D2D",
                }}
              >
                Total donations received
              </p>
            </div>

            {/* NGOs Onboarded */}
            <div className="text-center p-4">
              <div
                className="font-['SF_Pro_Rounded'] font-semibold mb-2"
                style={{
                  fontSize: "clamp(2rem, 5vw, 4rem)",
                  lineHeight: "clamp(2.5rem, 6vw, 3.75rem)",
                  letterSpacing: "-1px",
                  color: "#F0B90B",
                }}
              >
                150+
              </div>
              <p
                className="font-['SF_Pro_Rounded'] font-medium"
                style={{
                  fontSize: "clamp(0.875rem, 1.8vw, 1.25rem)",
                  lineHeight: "clamp(1.25rem, 2.5vw, 1.75rem)",
                  letterSpacing: "0%",
                  color: "#2D2D2D",
                }}
              >
                NGOs onboarded
              </p>
            </div>

            {/* Countries Supported */}
            <div className="text-center p-4">
              <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
                <div
                  className="font-['SF_Pro_Rounded'] font-semibold"
                  style={{
                    fontSize: "clamp(2rem, 5vw, 4rem)",
                    lineHeight: "clamp(2.5rem, 6vw, 3.75rem)",
                    letterSpacing: "-1px",
                    color: "#F0B90B",
                  }}
                >
                  1
                </div>
                {/* Uganda Image Container */}
                <div
                  className="rounded-full border-[1.4px] border-white flex items-center justify-center overflow-hidden relative flex-shrink-0"
                  style={{
                    width: "clamp(35px, 7vw, 60px)",
                    height: "clamp(35px, 7vw, 60px)",
                    background:
                      "linear-gradient(180deg, #CEFDE2 0%, #23D36E 100%)",
                    boxShadow: `
                      0px 0px 0.53px 0px #B8B8B87A,
                      0px 0.53px 0.53px 0px #B8B8B86B,
                      0px 1.6px 1.06px 0px #B8B8B83D,
                      0px 2.66px 1.06px 0px #B8B8B812,
                      0px 4.26px 1.06px 0px #B8B8B803
                    `,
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
                className="font-['SF_Pro_Rounded'] font-medium"
                style={{
                  fontSize: "clamp(0.875rem, 1.8vw, 1.25rem)",
                  lineHeight: "clamp(1.25rem, 2.5vw, 1.75rem)",
                  letterSpacing: "0%",
                  color: "#2D2D2D",
                }}
              >
                Countries supported
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 md:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2
            className="font-['SF_Pro_Rounded'] font-semibold text-center mb-8 md:mb-12 lg:mb-16"
            style={{
              fontSize: "clamp(1.75rem, 4vw, 3.5rem)",
              lineHeight: "clamp(2rem, 4.5vw, 3.75rem)",
              letterSpacing: "-0.5px",
              color: "#203B28",
            }}
          >
            Meet the Team
          </h2>

          <div className="flex justify-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 w-full max-w-4xl mx-auto">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="text-center p-3 sm:p-4 flex flex-col items-center mx-auto w-full"
                  style={{
                    backgroundColor: "#F5FBF6",
                    borderRadius: "20px",
                    border: "3px solid #E7F6EB",
                    boxShadow: "-5px 4px 8px 0px #FFFFFF2E inset",
                    maxWidth: "280px",
                    minHeight: "clamp(260px, 35vw, 320px)",
                  }}
                >
                  <div className="mb-3 sm:mb-4 overflow-hidden rounded-lg w-full flex justify-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="object-cover"
                      style={{
                        width: "clamp(120px, 20vw, 160px)",
                        height: "clamp(140px, 25vw, 180px)",
                      }}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center px-2">
                    <h3
                      className="font-['SF_Pro_Rounded'] font-semibold mb-1 break-words"
                      style={{
                        fontSize: "clamp(0.875rem, 1.8vw, 1.125rem)",
                        lineHeight: "clamp(1.125rem, 2.2vw, 1.375rem)",
                        letterSpacing: "0%",
                        color: "#2D2D2D",
                      }}
                    >
                      {member.name}
                    </h3>
                    <p
                      className="font-['SF_Pro_Rounded'] font-medium break-words"
                      style={{
                        fontSize: "clamp(0.75rem, 1.3vw, 0.875rem)",
                        lineHeight: "132%",
                        letterSpacing: "0%",
                        color: "#888B8E",
                      }}
                    >
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />
    </div>
  );
};

export default About;
