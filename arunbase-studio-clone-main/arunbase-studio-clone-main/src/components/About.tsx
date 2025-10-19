import { CheckCircle2 } from "lucide-react";

const About = () => {
  const features = [
    "Creative & Professional Designs",
    "Fast Turnaround Time",
    "Affordable Pricing Packages",
    "Unlimited Revisions",
    "24/7 Customer Support"
  ];

  return (
    <section id="about" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image */}
          <div className="animate-fade-in">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-accent rounded-3xl opacity-20 blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop"
                alt="Creative Team"
                className="relative rounded-3xl shadow-2xl w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="space-y-6 animate-slide-up">
            <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full inline-block">
              About Us
            </span>
            
            <h2 className="text-4xl md:text-5xl font-bold leading-tight">
              Creative Design Studio Based in{" "}
              <span className="gradient-text">India</span>
            </h2>

            <p className="text-lg text-muted-foreground leading-relaxed">
              arunbase.in is a creative design studio founded with a passion for visuals and an eye for detail. 
              We help businesses bring their ideas to life through powerful branding, graphics, websites, and 
              video content.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed">
              Our work is rooted in creativity, strategy, and cultural understanding—ensuring that every design 
              connects with the audience and represents your brand's true identity. We believe design is not just 
              how it looks, but how it works and speaks to your audience.
            </p>

            <div className="space-y-4 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 group">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <CheckCircle2 className="w-4 h-4 text-primary" />
                  </div>
                  <span className="text-foreground font-medium">{feature}</span>
                </div>
              ))}
            </div>

            <div className="pt-6">
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <h3 className="text-4xl font-bold gradient-text">500+</h3>
                  <p className="text-sm text-muted-foreground mt-2">Projects Done</p>
                </div>
                <div className="text-center">
                  <h3 className="text-4xl font-bold gradient-text">300+</h3>
                  <p className="text-sm text-muted-foreground mt-2">Happy Clients</p>
                </div>
                <div className="text-center">
                  <h3 className="text-4xl font-bold gradient-text">5+</h3>
                  <p className="text-sm text-muted-foreground mt-2">Years Experience</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
