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

const About = () => {
  const teamMembers = [
    {
      image: BrianImage,
      name: "Katende Brian",
      role: "Founder & CTO"
    },
    {
      image: CharityImage,
      name: "Charity Atuheire Barigye",
      role: "Head of Marketing & Sales"
    },
    {
      image: AgnesImage,
      name: "Nassanya Agnes",
      role: "Marketing Coordinator"
    },
    // Add fourth team member if available, otherwise remove this
    {
      image: AgnesImage, // Replace with actual fourth image
      name: "Team Member",
      role: "Position"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          {/* Text Row */}
          <div className="grid lg:grid-cols-2 gap-12 items-start mb-12">
            {/* Left Column - Main Heading */}
            <div>
              <h1 
                className="font-[SF_Pro_Rounded] font-semibold"
                style={{
                  fontSize: '56px',
                  lineHeight: '54px',
                  letterSpacing: '-0.5px',
                  color: '#203B28'
                }}
              >
                Give Crypto transforms charitable giving across Africa
              </h1>
            </div>

            {/* Right Column - Description Text */}
            <div>
              <p 
                className="font-[SF_Pro_Rounded] font-normal"
                style={{
                  fontSize: '20px',
                  lineHeight: '28px',
                  letterSpacing: '0px',
                  color: '#00000073'
                }}
              >
                With over 14,000 NGOs in Uganda alone, many struggle to access timely and transparent funding. Traditional donations are often slow and cumbersome, despite mobile money platforms like MTN Mobile Money handling over UGX 435 billion daily.
                <br /><br />
                Give Crypto bridges the gap: donors send crypto, and NGOs receive funds instantly as mobile money or bank deposits — fast, secure, and borderless.
              </p>
            </div>
          </div>

          {/* Full Width Image */}
          <div className="w-full">
            <img
              src={AboutImage}
              alt="Give Crypto Impact"
              className="w-full h-auto rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* Purpose & Vision Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#FFFAE9' }}>
        <div className="container mx-auto max-w-6xl">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Left Card - Purpose & Vision */}
            <Card 
              className="p-6"
              style={{
                backgroundColor: '#187B43',
                borderRadius: '20px',
                paddingTop: '16px',
                paddingRight: '35px',
                paddingBottom: '14px',
                paddingLeft: '35px',
                width: '100%',
                minHeight: '387px'
              }}
            >
              <h2 
                className="font-[SF_Pro_Rounded] font-semibold mb-8"
                style={{
                  fontSize: '56px',
                  lineHeight: '72px',
                  letterSpacing: '0px',
                  color: '#FFFFFF'
                }}
              >
                Our Purpose & Vision
              </h2>

              {/* Mission Section */}
              <div 
                className="mb-6 p-4 rounded-lg"
                style={{
                  border: '1px solid #FFFFFF',
                  backgroundColor: '#FFFFFF0D'
                }}
              >
                <div className="flex justify-between items-start">
                  <p 
                    className="font-[SF_Pro_Rounded] flex-1"
                    style={{
                      fontSize: '18px',
                      lineHeight: '26px',
                      letterSpacing: '0%',
                      color: '#FFFFFFF2'
                    }}
                  >
                    <span style={{ fontFamily: 'SF_Pro_Rounded', fontWeight: '700' }}>MISSION: </span>
                    <span style={{ fontFamily: 'SF_Pro_Rounded', fontWeight: '600' }}>
                      To normalize crypto-powered donations across Africa, making them fast, secure, and impactful
                    </span>
                  </p>
                  <img
                    src={Group1Logo}
                    alt="Mission"
                    className="ml-4 flex-shrink-0"
                    style={{
                      width: '22.59px',
                      height: '12.82px',
                      transform: 'rotate(-180deg)',
                      marginTop: '15px'
                    }}
                  />
                </div>
              </div>

              {/* Vision Section */}
              <div 
                className="p-4 rounded-lg"
                style={{
                  border: '1px solid #FFFFFF',
                  backgroundColor: '#FFFFFF0D'
                }}
              >
                <p 
                  className="font-[SF_Pro_Rounded]"
                  style={{
                    fontSize: '18px',
                    lineHeight: '26px',
                    letterSpacing: '0%',
                    color: '#FFFFFFF2'
                  }}
                >
                  <span style={{ fontFamily: 'SF_Pro_Rounded', fontWeight: '700' }}>VISION: </span>
                  <span style={{ fontFamily: 'SF_Pro_Rounded', fontWeight: '500' }}>
                    A future where generosity is instant, transparent, and borderless, with crypto as the new norm for giving
                  </span>
                </p>
              </div>
            </Card>

            {/* Right Card - Image */}
            <div className="flex justify-center items-center">
              <img
                src={GiveWater}
                alt="Give Water Initiative"
                className="max-w-full h-auto rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 
            className="font-[SF_Pro_Rounded] font-semibold text-center mb-16"
            style={{
              fontSize: '56px',
              lineHeight: '60px',
              letterSpacing: '-1px',
              color: '#203B28'
            }}
          >
            Our Impact
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
              <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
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
                  className="rounded-full border-[1.4px] border-white flex items-center justify-center overflow-hidden relative flex-shrink-0"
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
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 
            className="font-[SF_Pro_Rounded] font-semibold text-center mb-16"
            style={{
              fontSize: '56px',
              lineHeight: '60px',
              letterSpacing: '-1px',
              color: '#203B28'
            }}
          >
            Meet the Team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="text-center p-3"
                style={{
                  backgroundColor: '#F5FBF6',
                  borderRadius: '30px',
                  border: '3px solid #E7F6EB',
                  boxShadow: '-5px 4px 8px 0px #FFFFFF2E inset',
                  width: '100%',
                  maxWidth: '294px',
                  margin: '0 auto'
                }}
              >
                <div className="mb-4 overflow-hidden rounded-lg">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-auto"
                    style={{
                      width: '270px',
                      height: '375px',
                      objectFit: 'cover'
                    }}
                  />
                </div>
                <h3 
                  className="font-[SF_Pro_Rounded] font-semibold mb-1"
                  style={{
                    fontSize: '20px',
                    lineHeight: '30px',
                    letterSpacing: '0%',
                    color: '#2D2D2D'
                  }}
                >
                  {member.name}
                </h3>
                <p 
                  className="font-[SF_Pro_Rounded] font-medium"
                  style={{
                    fontSize: '15px',
                    lineHeight: '132%',
                    letterSpacing: '0%',
                    color: '#888B8E'
                  }}
                >
                  {member.role}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Join Us in Making a Difference
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Whether you're an NGO looking to expand your fundraising or a donor 
            wanting to support meaningful causes, we're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="rounded-full px-8">
              For NGOs
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full px-8 bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground/10">
              For Donors
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;