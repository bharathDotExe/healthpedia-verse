
import { useState, useEffect } from "react";
import SearchBar from "@/components/ui/SearchBar";
import { useNavigate } from "react-router-dom";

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
        <div className="absolute top-10 right-20 w-64 h-64 rounded-full bg-medico-100 opacity-70 blur-3xl"></div>
        <div className="absolute bottom-10 left-20 w-72 h-72 rounded-full bg-blue-100 opacity-60 blur-3xl"></div>
        
        {/* Medical-themed background image behind the text and search bar */}
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?q=80&w=2400&auto=format&fit=crop"
            alt="Medical Background"
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <div 
            className={`transition-all duration-1000 transform ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-medico-800 via-medico-600 to-medico-700">
              Your Health Knowledge Companion
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Reliable information about diseases, medications, and viruses, all in one place. Clear, accessible, and accurate.
            </p>
            
            <div className="transition-all duration-1000 delay-300 transform">
              <SearchBar onSearch={handleSearch} />
            </div>

            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center transition-all duration-1000 delay-500 transform">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-medico-100 flex items-center justify-center mb-2">
                  <span className="text-medico-600 font-bold">500+</span>
                </div>
                <p className="text-sm text-gray-600">Diseases</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-medico-100 flex items-center justify-center mb-2">
                  <span className="text-medico-600 font-bold">1000+</span>
                </div>
                <p className="text-sm text-gray-600">Medications</p>
              </div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-medico-100 flex items-center justify-center mb-2">
                  <span className="text-medico-600 font-bold">100+</span>
                </div>
                <p className="text-sm text-gray-600">Viruses</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
