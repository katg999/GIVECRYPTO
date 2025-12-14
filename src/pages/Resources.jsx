import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { FileText, Video, BookOpen, ArrowRight } from "lucide-react";
import Footer from "../components/Footer";

const Resources = () => {
  const resources = [
    {
      icon: <FileText className="w-6 h-6 sm:w-7 md:w-8 text-[#F0B90B]" />,
      title: "Getting Started Guide",
      description: "Complete guide to setting up crypto donations for your NGO",
      type: "PDF Guide",
    },
    {
      icon: <Video className="w-6 h-6 sm:w-7 md:w-8 text-[#187B43]" />,
      title: "Crypto Donations 101",
      description: "Learn how to maximize crypto donations for your cause",
      type: "Video",
    },
    {
      icon: <BookOpen className="w-6 h-6 sm:w-7 md:w-8 text-[#F0B90B]" />,
      title: "Tax Compliance Guide",
      description: "Everything about crypto donation taxes",
      type: "eBook",
    },
  ];

  const handleContactSupport = () => {
    window.location.href = "mailto:info@thegivecrypto.com";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-20 md:pt-24 lg:pt-32 pb-12 md:pb-16 lg:pb-20 px-4 xs:px-6 sm:px-8 bg-gradient-to-br from-[#F5FBF6] to-[#FFFAE9]">
        <div className="mx-auto max-w-7xl px-4 xs:px-6 sm:px-8 lg:px-12">
          <div className="text-center">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#203B28] mb-4 md:mb-6">
              Resources
            </h1>
            <p className="text-sm xs:text-base sm:text-lg md:text-xl text-[#2D2D2D] max-w-3xl mx-auto px-2 xs:px-4 sm:px-6 lg:px-0">
              Helpful guides and resources to get started with crypto donations.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 bg-white">
        <div className="mx-auto max-w-7xl px-4 xs:px-6 sm:px-8 lg:px-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-8 md:mb-12 text-[#203B28]">
            Helpful Resources
          </h2>
          <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-3 gap-4 xs:gap-6 md:gap-8">
            {resources.map((resource, index) => (
              <Card
                key={index}
                className="p-4 xs:p-5 sm:p-6 md:p-7 hover:shadow-xl transition-all duration-300 border-2 border-[#E7F6EB] bg-white hover:border-[#187B43] group hover:-translate-y-1"
              >
                <div className="mb-3 xs:mb-4 group-hover:scale-110 transition-transform duration-300">
                  {resource.icon}
                </div>
                <div className="mb-2 xs:mb-3">
                  <span className="text-xs xs:text-sm font-medium text-[#187B43] bg-[#F5FBF6] px-2 xs:px-3 py-1 xs:py-1.5 rounded-full">
                    {resource.type}
                  </span>
                </div>
                <h3 className="text-base xs:text-lg sm:text-xl md:text-2xl font-semibold mb-2 xs:mb-3 text-[#2D2D2D] group-hover:text-[#187B43] transition-colors duration-300 line-clamp-2">
                  {resource.title}
                </h3>
                <p className="text-sm xs:text-base text-[#888B8E] mb-4 xs:mb-6 line-clamp-2">
                  {resource.description}
                </p>
                <Button
                  variant="outline"
                  className="w-full border-[#E7F6EB] text-[#187B43] hover:bg-[#187B43] hover:text-white transition-all duration-300 text-sm xs:text-base group/btn"
                >
                  <span>View Resource</span>
                  <ArrowRight className="ml-2 w-3 h-3 xs:w-4 xs:h-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 md:py-16 lg:py-20 px-4 xs:px-6 sm:px-8 bg-gradient-to-r from-[#187B43] to-[#203B28]">
        <div className="mx-auto max-w-4xl px-4 xs:px-6 sm:px-8 lg:px-12 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 text-white">
            Need More Help?
          </h2>
          <p className="text-sm xs:text-base sm:text-lg md:text-xl mb-6 md:mb-8 text-white/90 px-2 xs:px-4 md:px-0">
            Contact our team for personalized assistance with crypto donations.
          </p>
          <Button
            size="lg"
            className="bg-[#F0B90B] hover:bg-[#e0ae0a] text-[#2D2D2D] font-medium rounded-full px-4 xs:px-6 sm:px-8 text-sm xs:text-base md:text-lg hover:scale-105 transition-all duration-300 group"
            onClick={handleContactSupport}
          >
            <span>Contact Support</span>
            <ArrowRight className="ml-2 w-4 h-4 xs:w-5 xs:h-5 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />
    </div>
  );
};

export default Resources;
