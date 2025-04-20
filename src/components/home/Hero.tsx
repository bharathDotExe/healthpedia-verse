import { useState, useEffect } from "react";
import SearchBar from "@/components/ui/SearchBar";
import { useNavigate } from "react-router-dom";
import { Stethoscope, Hospital, Ambulance } from "lucide-react";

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
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=2400&auto=format&fit=crop" 
            alt="Medical Technology Background"
            className="object-cover w-full h-full filter brightness-50"
          />
        </div>
        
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
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg flex items-center justify-center gap-2">
                <span className="relative">
                  <span>Y</span>
                  <Stethoscope className="absolute -top-6 -left-4 w-8 h-8 text-white/80 animate-stethoscope-move" />
                </span>
                <span>our</span>
                <span className="relative">
                  <span>H</span>
                  <Hospital className="absolute -top-6 -left-2 w-8 h-8 text-white/80 animate-bounce" />
                </span>
                <span>ealth</span>
                <span>Knowledge</span>
                <span>Companion</span>
              </h1>
            </div>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
              Empowering your health journey with expert insights, comprehensive resources, and personalized guidance.
            </p>
            
            <div className="transition-all duration-1000 delay-300 transform relative">
              <div className="relative">
                <SearchBar onSearch={handleSearch} />
                <div className="absolute -left-6 bottom-2">
                  <div className="w-4 h-4 rounded-full border-2 border-medico-500 animate-spin" />
                </div>
                <div className="absolute -right-6 bottom-2">
                  <div className="w-4 h-4 rounded-full border-2 border-medico-500 animate-spin" />
                </div>
                <Ambulance className="absolute left-3 top-1/2 -translate-y-1/2 w-6 h-6 text-medico-500" />
              </div>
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
