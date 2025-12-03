import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { FileText, Video, BookOpen, ArrowRight } from "lucide-react";
import Footer from "../components/Footer";

const Resources = () => {
  const resources = [
    {
      icon: <FileText className="w-6 h-6 sm:w-8 sm:h-8 text-[#F0B90B]" />,
      title: "Getting Started Guide",
      description: "Complete guide to setting up crypto donations for your NGO",
      type: "PDF Guide"
    },
    {
      icon: <Video className="w-6 h-6 sm:w-8 sm:h-8 text-[#187B43]" />,
      title: "Crypto Donations 101",
      description: "Learn how to maximize crypto donations for your cause",
      type: "Video"
    },
    {
      icon: <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-[#F0B90B]" />,
      title: "Tax Compliance Guide",
      description: "Everything about crypto donation taxes",
      type: "eBook"
    }
  ];

  const handleContactSupport = () => {
    window.location.href = "mailto:info@thegivecrypto.com";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 sm:pt-28 md:pt-32 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F5FBF6] to-[#FFFAE9]">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl xs:text-4xl sm:text-5xl lg:text-6xl font-bold text-[#203B28] mb-4 sm:mb-6">
              Resources
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-[#2D2D2D] max-w-3xl mx-auto px-4 sm:px-0">
              Helpful guides and resources to get started with crypto donations.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-10 md:mb-12 text-[#203B28]">
            Helpful Resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {resources.map((resource, index) => (
              <Card 
                key={index} 
                className="p-4 sm:p-5 md:p-6 hover:shadow-lg transition-all duration-300 border-2 border-[#E7F6EB] bg-white hover:border-[#187B43] group"
              >
                <div className="mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300">
                  {resource.icon}
                </div>
                <div className="mb-2">
                  <span className="text-xs font-medium text-[#187B43] bg-[#F5FBF6] px-2 py-1 rounded-full">
                    {resource.type}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 text-[#2D2D2D] group-hover:text-[#187B43] transition-colors duration-300">
                  {resource.title}
                </h3>
                <p className="text-sm sm:text-base text-[#888B8E] mb-4 sm:mb-6">{resource.description}</p>
                <Button 
                  variant="outline" 
                  className="w-full border-[#E7F6EB] text-[#187B43] hover:bg-[#187B43] hover:text-white transition-all duration-300 text-sm sm:text-base"
                >
                  View Resource
                  <ArrowRight className="ml-2 w-3 h-3 sm:w-4 sm:h-4" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#187B43] to-[#203B28]">
        <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white">
            Need More Help?
          </h2>
          <p className="text-base sm:text-lg md:text-lg mb-6 sm:mb-8 text-white/90 px-4 sm:px-0">
            Contact our team for personalized assistance with crypto donations.
          </p>
          <Button 
            size="lg" 
            className="bg-[#F0B90B] hover:bg-[#e0ae0a] text-[#2D2D2D] font-medium rounded-full px-6 sm:px-8 text-sm sm:text-base"
            onClick={handleContactSupport}
          >
            Contact Support
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />
    </div>
  );
};

export default Resources;