import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Heart, Shield, TrendingUp, Clock, ArrowRight } from "lucide-react";
import Footer from "../components/Footer";

const ForDonors = () => {
  const benefits = [
    {
      icon: (
        <Heart className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#F0B90B]" />
      ),
      title: "Make a Real Impact",
      description:
        "100% of your donation goes directly to the cause with minimal fees",
    },
    {
      icon: (
        <Shield className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#187B43]" />
      ),
      title: "Secure & Private",
      description:
        "Donate securely with blockchain technology protecting your transactions",
    },
    {
      icon: (
        <TrendingUp className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#F0B90B]" />
      ),
      title: "Tax Benefits",
      description:
        "Receive instant donation receipts for tax deduction purposes",
    },
    {
      icon: (
        <Clock className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 text-[#187B43]" />
      ),
      title: "Instant Delivery",
      description: "Your donations reach NGOs instantly, no banking delays",
    },
  ];

  const steps = [
    {
      number: "1",
      title: "Choose a Cause",
      description:
        "Browse verified NGOs and select the one you want to support",
    },
    {
      number: "2",
      title: "Select Cryptocurrency",
      description:
        "Choose from Bitcoin, Ethereum, or other supported cryptocurrencies",
    },
    {
      number: "3",
      title: "Complete Donation",
      description:
        "Send your donation securely and receive instant confirmation",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-24 md:pt-28 lg:pt-32 pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#F5FBF6] to-[#FFFAE9]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#203B28] mb-4 sm:mb-6">
              Give Smarter with{" "}
              <span className="text-[#F0B90B] block mt-1 sm:mt-2">
                Cryptocurrency
              </span>
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-[#2D2D2D] max-w-3xl mx-auto mb-6 sm:mb-8 px-2 sm:px-0">
              Support the causes you care about with the power of blockchain.
              Make secure, transparent donations that reach NGOs instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <Button
                size="lg"
                className="bg-[#F0B90B] hover:bg-[#e0ae0a] text-[#2D2D2D] font-medium rounded-full px-6 sm:px-8 shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
              >
                Start Donating
                <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full px-6 sm:px-8 border-2 border-[#187B43] text-[#187B43] hover:bg-[#187B43] hover:text-white transition-all duration-300 font-medium text-sm sm:text-base"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#F5FBF6]">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-[#203B28] px-2">
            Why Donate with Crypto?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {benefits.map((benefit, index) => (
              <Card
                key={index}
                className="p-4 sm:p-5 md:p-6 hover:shadow-lg transition-all duration-300 border-2 border-[#E7F6EB] bg-white hover:border-[#187B43] group h-full"
              >
                <div className="mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 flex justify-center sm:justify-start">
                  {benefit.icon}
                </div>
                <h3 className="text-base sm:text-lg font-semibold mb-2 text-[#2D2D2D] group-hover:text-[#187B43] transition-colors duration-300 text-center sm:text-left">
                  {benefit.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#888B8E] text-center sm:text-left">
                  {benefit.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-[#203B28] px-2">
            How It Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-gradient-to-br from-[#187B43] to-[#203B28] rounded-full flex items-center justify-center text-white text-xl sm:text-2xl font-bold mx-auto mb-3 sm:mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  {step.number}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-[#2D2D2D] group-hover:text-[#187B43] transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="text-sm sm:text-base text-[#888B8E] px-2">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Cryptocurrencies */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[#FFFAE9]">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-8 sm:mb-12 text-[#203B28] px-2">
            Supported Cryptocurrencies
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            {["Bitcoin (BTC)", "Ethereum (ETH)", "USDT", "USDC"].map(
              (crypto, index) => (
                <div
                  key={index}
                  className="p-3 sm:p-4 bg-white rounded-lg border-2 border-[#E7F6EB] hover:border-[#F0B90B] transition-colors duration-300 flex items-center justify-center min-h-[80px]"
                >
                  <div className="text-sm sm:text-base md:text-lg font-semibold text-[#2D2D2D]">
                    {crypto}
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-[#187B43] to-[#203B28]">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white px-2">
            Ready to Make a Difference?
          </h2>
          <p className="text-base sm:text-lg mb-6 sm:mb-8 text-white/90 px-2">
            Your crypto donation can change lives. Start supporting verified
            NGOs today.
          </p>
          <Button
            size="lg"
            className="bg-[#F0B90B] hover:bg-[#e0ae0a] text-[#2D2D2D] font-medium rounded-full px-6 sm:px-8 shadow-lg hover:shadow-xl transition-all duration-300 text-sm sm:text-base"
          >
            Donate Now
            <ArrowRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
          </Button>
        </div>
      </section>

      {/* Footer Component */}
      <Footer />
    </div>
  );
};

export default ForDonors;
