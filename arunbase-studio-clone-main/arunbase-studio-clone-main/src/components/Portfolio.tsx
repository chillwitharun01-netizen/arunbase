import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type FilterType = "all" | "website" | "graphics";

const Portfolio = () => {
  const [filter, setFilter] = useState<FilterType>("all");

  const portfolioItems = [
    {
      id: 1,
      title: "E-Commerce Website",
      category: "website",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    },
    {
      id: 2,
      title: "Brand Identity Design",
      category: "graphics",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
    },
    {
      id: 3,
      title: "Corporate Website",
      category: "website",
      image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&h=400&fit=crop",
    },
    {
      id: 4,
      title: "Social Media Graphics",
      category: "graphics",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
    },
    {
      id: 5,
      title: "Portfolio Website",
      category: "website",
      image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=600&h=400&fit=crop",
    },
    {
      id: 6,
      title: "Marketing Materials",
      category: "graphics",
      image: "https://images.unsplash.com/photo-1558655146-d09347e92766?w=600&h=400&fit=crop",
    },
  ];

  const filteredItems = filter === "all" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === filter);

  return (
    <section id="portfolio" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-slide-up">
          <span className="text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full">
            Our Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-6 mb-4">
            Featured <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore our recent projects and see how we've helped businesses transform their digital presence
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className={filter === "all" 
              ? "bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold rounded-full" 
              : "rounded-full font-semibold hover:border-primary hover:text-primary"
            }
          >
            All Projects
          </Button>
          <Button
            variant={filter === "website" ? "default" : "outline"}
            onClick={() => setFilter("website")}
            className={filter === "website" 
              ? "bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold rounded-full" 
              : "rounded-full font-semibold hover:border-primary hover:text-primary"
            }
          >
            Website Portfolio
          </Button>
          <Button
            variant={filter === "graphics" ? "default" : "outline"}
            onClick={() => setFilter("graphics")}
            className={filter === "graphics" 
              ? "bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold rounded-full" 
              : "rounded-full font-semibold hover:border-primary hover:text-primary"
            }
          >
            Graphics Portfolio
          </Button>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <Card 
              key={item.id}
              className="group overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer hover-lift animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <span className="text-sm capitalize bg-white/20 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
