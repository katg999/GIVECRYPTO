import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Heart, Shield, TrendingUp, Clock, ArrowRight } from "lucide-react";

const ForDonors = () => {
  const benefits = [
    {
      icon: <Heart className="w-8 h-8 text-accent" />,
      title: "Make a Real Impact",
      description: "100% of your donation goes directly to the cause with minimal fees"
    },
    {
      icon: <Shield className="w-8 h-8 text-accent" />,
      title: "Secure & Private",
      description: "Donate securely with blockchain technology protecting your transactions"
    },
    {
      icon: <TrendingUp className="w-8 h-8 text-accent" />,
      title: "Tax Benefits",
      description: "Receive instant donation receipts for tax deduction purposes"
    },
    {
      icon: <Clock className="w-8 h-8 text-accent" />,
      title: "Instant Delivery",
      description: "Your donations reach NGOs instantly, no banking delays"
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Choose a Cause",
      description: "Browse verified NGOs and select the one you want to support"
    },
    {
      number: "2",
      title: "Select Cryptocurrency",
      description: "Choose from Bitcoin, Ethereum, or other supported cryptocurrencies"
    },
    {
      number: "3",
      title: "Complete Donation",
      description: "Send your donation securely and receive instant confirmation"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Give Smarter with
              <span className="text-accent block mt-2">Cryptocurrency</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Support the causes you care about with the power of blockchain. 
              Make secure, transparent donations that reach NGOs instantly.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground rounded-full px-8">
                Start Donating
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Why Donate with Crypto?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-sm text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-accent-foreground text-2xl font-bold mx-auto mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-white">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg mb-8 text-white/90">
            Your crypto donation can change lives. Start supporting verified NGOs today.
          </p>
          <Button size="lg" variant="secondary" className="rounded-full px-8">
            Donate Now
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ForDonors;
