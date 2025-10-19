import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src={logo} 
              alt="arunbase.in" 
              className="h-10 w-auto cursor-pointer"
              onClick={() => scrollToSection("home")}
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection("home")} className="text-foreground hover:text-primary transition-colors font-medium">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-colors font-medium">
              About
            </button>
            <button onClick={() => scrollToSection("portfolio")} className="text-foreground hover:text-primary transition-colors font-medium">
              Portfolio
            </button>
            <button onClick={() => scrollToSection("services")} className="text-foreground hover:text-primary transition-colors font-medium">
              Services
            </button>
            <button onClick={() => scrollToSection("packages")} className="text-foreground hover:text-primary transition-colors font-medium">
              Packages
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-foreground hover:text-primary transition-colors font-medium">
              Contact
            </button>
          </nav>

          {/* View Brochure Button */}
          <div className="hidden lg:block">
            <Button 
              variant="default"
              className="bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold px-6 rounded-full hover:shadow-lg transition-all"
              onClick={() => window.open("#", "_blank")}
            >
              View Brochure
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-foreground hover:text-primary transition-colors"
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 animate-fade-in">
            <nav className="flex flex-col space-y-4">
              <button onClick={() => scrollToSection("home")} className="text-foreground hover:text-primary transition-colors font-medium text-left">
                Home
              </button>
              <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-colors font-medium text-left">
                About
              </button>
              <button onClick={() => scrollToSection("portfolio")} className="text-foreground hover:text-primary transition-colors font-medium text-left">
                Portfolio
              </button>
              <button onClick={() => scrollToSection("services")} className="text-foreground hover:text-primary transition-colors font-medium text-left">
                Services
              </button>
              <button onClick={() => scrollToSection("packages")} className="text-foreground hover:text-primary transition-colors font-medium text-left">
                Packages
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-foreground hover:text-primary transition-colors font-medium text-left">
                Contact
              </button>
              <Button 
                variant="default"
                className="bg-gradient-to-r from-primary via-secondary to-accent text-white font-semibold rounded-full"
                onClick={() => window.open("#", "_blank")}
              >
                View Brochure
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
