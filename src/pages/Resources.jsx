import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { FileText, Video, BookOpen, ArrowRight } from "lucide-react";
import Footer from "../components/Footer";

const Resources = () => {
  const resources = [
    {
      icon: <FileText className="w-8 h-8 text-[#F0B90B]" />,
      title: "Getting Started Guide",
      description: "Complete guide to setting up crypto donations for your NGO",
      type: "PDF Guide"
    },
    {
      icon: <Video className="w-8 h-8 text-[#187B43]" />,
      title: "Crypto Donations 101",
      description: "Learn how to maximize crypto donations for your cause",
      type: "Video"
    },
    {
      icon: <BookOpen className="w-8 h-8 text-[#F0B90B]" />,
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
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F5FBF6] to-[#FFFAE9]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#203B28] mb-6">
              Resources
            </h1>
            <p className="text-lg sm:text-xl text-[#2D2D2D] max-w-3xl mx-auto">
              Helpful guides and resources to get started with crypto donations.
            </p>
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-[#203B28]">
            Helpful Resources
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {resources.map((resource, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-all duration-300 border-2 border-[#E7F6EB] bg-white hover:border-[#187B43] group">
                <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
                  {resource.icon}
                </div>
                <div className="mb-2">
                  <span className="text-xs font-medium text-[#187B43] bg-[#F5FBF6] px-2 py-1 rounded-full">
                    {resource.type}
                  </span>
                </div>
                <h3 className="text-xl font-semibold mb-3 text-[#2D2D2D] group-hover:text-[#187B43] transition-colors duration-300">
                  {resource.title}
                </h3>
                <p className="text-[#888B8E] mb-6">{resource.description}</p>
                <Button variant="outline" className="w-full border-[#E7F6EB] text-[#187B43] hover:bg-[#187B43] hover:text-white transition-all duration-300">
                  View Resource
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#187B43] to-[#203B28]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
            Need More Help?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Contact our team for personalized assistance with crypto donations.
          </p>
          <Button 
            size="lg" 
            className="bg-[#F0B90B] hover:bg-[#e0ae0a] text-[#2D2D2D] font-medium rounded-full px-8"
            onClick={handleContactSupport}
          >
            Contact Support
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />
    </div>
  );
};

export default Resources;