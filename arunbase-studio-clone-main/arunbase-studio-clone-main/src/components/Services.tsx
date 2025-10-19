import { Globe, Video, Image, Palette } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Globe,
    title: "Website Design",
    description: "Beautiful, responsive websites that convert visitors into customers. Built with modern technologies for optimal performance.",
    color: "from-orange-500 to-pink-500"
  },
  {
    icon: Video,
    title: "Video Creation",
    description: "Engaging video content that tells your brand story. From promotional videos to social media content.",
    color: "from-pink-500 to-purple-500"
  },
  {
    icon: Image,
    title: "Thumbnail Creation",
    description: "Eye-catching thumbnails that boost click-through rates. Perfect for YouTube, blogs, and social media.",
    color: "from-purple-500 to-indigo-500"
  },
  {
    icon: Palette,
    title: "Logo & Branding",
    description: "Unique brand identities that stand out. From logos to complete brand guidelines and visual systems.",
    color: "from-indigo-500 to-blue-500"
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
            Our Services
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            What We <span className="gradient-text">Offer</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive creative solutions to help your business grow and stand out in the digital world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="group border-none shadow-lg hover:shadow-2xl transition-all duration-300 hover-lift animate-fade-in bg-white"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-8">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
