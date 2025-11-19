import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Target, Users, Globe, ArrowRight } from "lucide-react";

const About = () => {
  const stats = [
    { number: "1000+", label: "NGOs Registered" },
    { number: "$50M+", label: "Donations Processed" },
    { number: "150+", label: "Countries Reached" },
    { number: "99.9%", label: "Uptime" }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8 text-primary" />,
      title: "Mission-Driven",
      description: "We're committed to making charitable giving more accessible and transparent through blockchain technology."
    },
    {
      icon: <Users className="w-8 h-8 text-primary" />,
      title: "Community First",
      description: "Building a global community of donors and NGOs working together to create positive change."
    },
    {
      icon: <Globe className="w-8 h-8 text-primary" />,
      title: "Global Impact",
      description: "Connecting donors worldwide with causes that matter, breaking down geographical barriers."
    }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Co-Founder",
      bio: "Former nonprofit leader with 15 years of experience in charitable organizations"
    },
    {
      name: "Michael Chen",
      role: "CTO & Co-Founder",
      bio: "Blockchain expert passionate about using technology for social good"
    },
    {
      name: "Emily Rodriguez",
      role: "Head of Partnerships",
      bio: "Building relationships with NGOs worldwide to maximize impact"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Revolutionizing Charitable Giving
              <span className="text-primary block mt-2">with Blockchain</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto">
              We're on a mission to make charitable donations more transparent, 
              efficient, and accessible to everyone, everywhere.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8">
            Our Story
          </h2>
          <div className="prose prose-lg mx-auto text-muted-foreground">
            <p className="mb-4">
              Give Crypto was founded in 2020 by a team of nonprofit veterans and blockchain 
              enthusiasts who saw an opportunity to transform charitable giving. We witnessed 
              firsthand the challenges NGOs face with traditional fundraising methods—high fees, 
              slow transfers, and geographical limitations.
            </p>
            <p className="mb-4">
              By leveraging blockchain technology, we created a platform that eliminates these 
              barriers, allowing donations to flow freely across borders while maintaining complete 
              transparency. Today, we're proud to serve over 1,000 NGOs and have facilitated more 
              than $50 million in charitable donations.
            </p>
            <p>
              Our vision is a world where anyone can support any cause, anywhere, instantly and 
              securely—making a real difference in the lives of those who need it most.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Our Values
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="mb-4">{value.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-sm text-muted-foreground">{member.bio}</p>
              </Card>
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
