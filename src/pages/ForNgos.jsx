import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { CheckCircle2, Globe, Shield, Zap, ArrowRight } from "lucide-react";

const ForNgos = () => {
  const benefits = [
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Global Reach",
      description: "Accept donations from anywhere in the world with cryptocurrency"
    },
    {
      icon: <Shield className="w-8 h-8 text-primary" />,
      title: "Secure & Transparent",
      description: "Blockchain technology ensures every transaction is secure and traceable"
    },
    {
      icon: <Zap className="w-8 h-8 text-primary" />,
      title: "Instant Transfers",
      description: "Receive funds instantly without traditional banking delays"
    }
  ];

  const features = [
    "Zero setup fees - Start accepting donations immediately",
    "Real-time transaction tracking and reporting",
    "Automatic cryptocurrency to fiat conversion",
    "Dedicated support team for NGOs",
    "Tax-compliant donation receipts",
    "Multi-currency support (Bitcoin, Ethereum, and more)"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Empower Your NGO with
              <span className="text-primary block mt-2">Crypto Donations</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Join thousands of NGOs worldwide accepting cryptocurrency donations. 
              Expand your donor base and receive funds faster with blockchain technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8">
                Get Started Free
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8">
                Schedule a Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Why NGOs Choose Crypto Donations
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground">{benefit.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Everything You Need to Accept Crypto
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <p className="text-foreground">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to Transform Your Fundraising?
          </h2>
          <p className="text-lg mb-8 opacity-90">
            Join the future of charitable giving. Set up your crypto donation page in minutes.
          </p>
          <Button size="lg" variant="secondary" className="rounded-full px-8">
            Start Accepting Donations
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

export default ForNgos;
