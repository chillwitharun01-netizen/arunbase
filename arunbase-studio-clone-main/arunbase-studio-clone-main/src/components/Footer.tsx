import { Instagram, Youtube, Facebook } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <img src={logo} alt="arunbase.in" className="h-10 w-auto mb-4" />
            <p className="text-background/80 mb-4">
              Creative design studio helping businesses build their brand identity through powerful design.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/arunbase.in?igsh=NHEydndkdTEyNHps"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-all hover:scale-110"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com/@arunbase?si=7KvZZsdvZRWbzQ0l"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-all hover:scale-110"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-background/10 hover:bg-primary flex items-center justify-center transition-all hover:scale-110"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection("home")} className="text-background/80 hover:text-primary transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("about")} className="text-background/80 hover:text-primary transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("portfolio")} className="text-background/80 hover:text-primary transition-colors">
                  Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection("services")} className="text-background/80 hover:text-primary transition-colors">
                  Services
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-background/80">Website Design</li>
              <li className="text-background/80">Video Creation</li>
              <li className="text-background/80">Thumbnail Design</li>
              <li className="text-background/80">Logo & Branding</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact</h3>
            <ul className="space-y-2">
              <li>
                <a href="tel:9238016236" className="text-background/80 hover:text-primary transition-colors">
                  +91 9238016236
                </a>
              </li>
              <li>
                <a href="mailto:arunbase.in@gmail.com" className="text-background/80 hover:text-primary transition-colors break-all">
                  arunbase.in@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-background/20 pt-8 text-center">
          <p className="text-background/80">
            © 2025 All Rights Reserved | <span className="font-semibold">arunbase.in</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
