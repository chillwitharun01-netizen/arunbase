import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const packages = [
  {
    name: "Starter",
    price: "₹2,000",
    period: "per project",
    description: "Perfect for small businesses and startups",
    features: [
      "1 Logo Design",
      "Basic Website (5 Pages)",
      "Mobile Responsive",
      "2 Revisions",
      "1 Month Support"
    ],
    popular: false
  },
  {
    name: "Professional",
    price: "₹5,000",
    period: "per project",
    description: "Ideal for growing businesses",
    features: [
      "Complete Brand Identity",
      "Advanced Website (10 Pages)",
      "AI Agent",
      "5 Social Media Posts",
      "Unlimited Revisions",
      "3 Months Support"
    ],
    popular: true
  },
  {
    name: "Enterprise",
    price: "₹14,999",
    period: "per project",
    description: "Complete solution for large businesses",
    features: [
      "Full Branding Package",
      "E-Commerce Website",
      "Advanced Analytics",
      "10 Video Edits",
      "20 Thumbnails",
      "Unlimited Revisions",
      "6 Months Support"
    ],
    popular: false
  }
];

const Packages = () => {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="packages" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            Affordable <span className="gradient-text">Packages</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the perfect package for your business needs. All packages include our premium quality guarantee
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {packages.map((pkg, index) => (
            <Card 
              key={index}
              className={`relative border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in ${
                pkg.popular ? "ring-2 ring-primary" : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-primary via-secondary to-accent text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}
              
              <CardHeader className="text-center pb-8 pt-12">
                <h3 className="text-2xl font-bold mb-2">{pkg.name}</h3>
                <p className="text-muted-foreground mb-4">{pkg.description}</p>
                <div className="mb-2">
                  <span className="text-5xl font-bold gradient-text">{pkg.price}</span>
                </div>
                <span className="text-muted-foreground text-sm">{pkg.period}</span>
              </CardHeader>

              <CardContent>
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  className={`w-full font-semibold rounded-full ${
                    pkg.popular
                      ? "bg-gradient-to-r from-primary via-secondary to-accent text-white hover:shadow-lg"
                      : "bg-primary text-white hover:bg-primary/90"
                  }`}
                  onClick={scrollToContact}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <p className="text-center mt-12 text-muted-foreground">
          Need a custom package? <button onClick={scrollToContact} className="text-primary font-semibold hover:underline">Contact us</button> for personalized pricing
        </p>
      </div>
    </section>
  );
};

export default Packages;
