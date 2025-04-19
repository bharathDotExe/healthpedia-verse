import { useState, useEffect } from "react";
import SearchBar from "@/components/ui/SearchBar";
import { useNavigate } from "react-router-dom";
import { Stethoscope } from "lucide-react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSearch = (query: string) => {
    navigate(`/diseases?search=${encodeURIComponent(query)}`);
  };

  return (
    <section className="relative pt-32 pb-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        {/* Updated Background Image with Medical Theme */}
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=2400&auto=format&fit=crop" 
            alt="Medical Technology Background"
            className="object-cover w-full h-full filter brightness-50"
          />
        </div>
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-medico-900/70 to-medico-700/70"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div 
            className={`transition-all duration-1000 transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <div className="relative inline-block mb-6">
              <Stethoscope className="absolute -left-12 top-1/2 -translate-y-1/2 w-8 h-8 text-purple-400 animate-bounce" />
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 animate-pulse-soft drop-shadow-lg">
                Your Health Knowledge Companion
              </h1>
              <Stethoscope className="absolute -right-12 top-1/2 -translate-y-1/2 w-8 h-8 text-pink-400 animate-bounce" />
            </div>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
              Empowering your health journey with expert insights, comprehensive resources, and personalized guidance.
            </p>
            
            <div className="transition-all duration-1000 delay-300 transform">
              <SearchBar onSearch={handleSearch} />
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center transition-all duration-1000 delay-500 transform">
              {[
                { count: "500+", label: "Diseases" },
                { count: "1000+", label: "Medications" },
                { count: "100+", label: "Viruses" }
              ].map(({ count, label }, index) => (
                <div key={label} className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-2">
                    <span className="text-white font-bold">{count}</span>
                  </div>
                  <p className="text-sm text-white/80">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
