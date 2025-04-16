
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Search, Calculator, Newspaper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { title: "Home", path: "/" },
    { title: "Diseases", path: "/diseases" },
    { title: "Medications", path: "/medications" },
    { title: "Viruses", path: "/viruses" },
    { title: "Health Tools", path: "/health-tools" },
    { title: "News & Tips", path: "/health-news" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300",
        scrolled ? "glass-effect" : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="text-2xl font-bold text-medico-700 flex items-center"
          >
            <div className="w-8 h-8 rounded-lg bg-medico-500 text-white flex items-center justify-center mr-2">
              <span className="font-bold">M</span>
            </div>
            <span className="animate-fade-in">Medico</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors duration-300 hover:text-medico-600",
                  isActive(link.path)
                    ? "text-medico-600 font-semibold"
                    : "text-gray-700"
                )}
              >
                {link.title}
              </Link>
            ))}
            <Button 
              size="sm" 
              variant="outline" 
              className="flex items-center gap-2 rounded-full bg-white/70 hover:bg-white"
              onClick={() => location.pathname !== "/diseases" && window.location.assign("/diseases")}
            >
              <Search size={16} />
              <span>Search</span>
            </Button>
          </div>

          {/* Mobile Navigation Toggle */}
          <button className="md:hidden" onClick={toggleMenu}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={cn(
            "md:hidden fixed inset-0 z-50 bg-white flex flex-col pt-20 px-6 transition-transform duration-300 ease-in-out transform",
            isOpen ? "translate-x-0" : "translate-x-full"
          )}
        >
          <div className="flex flex-col space-y-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-lg font-medium py-2 border-b border-gray-100",
                  isActive(link.path)
                    ? "text-medico-600 font-semibold"
                    : "text-gray-700"
                )}
              >
                {link.title}
              </Link>
            ))}
            <div className="relative mt-4">
              <input
                type="text"
                placeholder="Search Medico..."
                className="w-full py-2 px-4 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-medico-300"
              />
              <Search className="absolute right-3 top-2.5 text-gray-400" size={18} />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
