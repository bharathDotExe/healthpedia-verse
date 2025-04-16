
import { useEffect, useState } from 'react';

const MedicalIllustration = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className={`relative w-full max-w-2xl mx-auto h-[400px] md:h-[500px] transform transition-all duration-1000 ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    }`}>
      {/* Doctor figure */}
      <div className="absolute left-0 bottom-0 w-1/3 z-30 animate-fade-in" style={{ animationDelay: "0.3s" }}>
        <img 
          src="/doctor.svg" 
          alt="Doctor" 
          className="w-full h-auto object-contain"
        />
      </div>
      
      {/* Medical icons floating around */}
      <div className="absolute top-[20%] left-[15%] w-16 h-16 bg-red-100 rounded-full flex items-center justify-center z-10 animate-pulse-soft">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
        </svg>
      </div>
      
      <div className="absolute top-[10%] right-[20%] w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center z-10 animate-pulse-soft" style={{ animationDelay: "1s" }}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 text-blue-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 17l3-2.94a2.94 2.94.0 13.19-.06L12 13"></path>
          <path d="M11.7 5.3 16.7 10.3"></path>
          <path d="M8.2 13.8 7 15"></path>
          <path d="M18 11A8 8 0 108 21 8 8 0 0018 11z"></path>
        </svg>
      </div>
      
      <div className="absolute bottom-[30%] right-[10%] w-12 h-12 bg-green-100 rounded-full flex items-center justify-center z-10 animate-pulse-soft" style={{ animationDelay: "1.5s" }}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
      </div>
      
      {/* Medical screen/device */}
      <div className="absolute right-0 bottom-0 w-2/3 z-20 animate-fade-in" style={{ animationDelay: "0.6s" }}>
        <div className="relative">
          <div className="bg-white rounded-lg shadow-xl p-4 border border-gray-200">
            <div className="w-full h-[250px] rounded-md bg-gradient-to-br from-medico-50 to-blue-50 p-4 flex flex-col">
              <div className="flex items-center justify-between mb-4">
                <div className="flex space-x-1">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="text-xs text-gray-500">Medico Health Analyzer</div>
              </div>
              
              <div className="flex-1 flex items-center justify-center">
                <div className="relative w-full h-32">
                  {/* Heart rate animation */}
                  <svg viewBox="0 0 400 100" className="w-full h-full">
                    <path
                      d="M0,50 C30,50 40,30 70,30 C80,30 100,50 100,50 C100,50 120,70 130,70 C160,70 170,50 200,50 C230,50 240,30 270,30 C280,30 300,50 300,50 C300,50 320,70 330,70 C360,70 370,50 400,50"
                      fill="none"
                      stroke="#38bdf8"
                      strokeWidth="2"
                      className="animate-pulse"
                    />
                  </svg>
                  
                  {/* Health data points */}
                  <div className="absolute top-0 left-1/4 text-xs text-medico-700">
                    <div className="animate-pulse-soft">98 bpm</div>
                  </div>
                  <div className="absolute bottom-0 right-1/4 text-xs text-medico-700">
                    <div className="animate-pulse-soft" style={{ animationDelay: "0.5s" }}>120/80</div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between text-xs text-gray-600 mt-4">
                <div>Healthscan v2.0</div>
                <div className="animate-pulse-soft">Status: Analyzing...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative circles */}
      <div className="absolute top-[40%] left-[40%] w-40 h-40 bg-purple-200 rounded-full opacity-20 animate-pulse-soft" style={{ animationDelay: "0.8s" }}></div>
      <div className="absolute top-[60%] right-[30%] w-28 h-28 bg-blue-200 rounded-full opacity-20 animate-pulse-soft" style={{ animationDelay: "1.2s" }}></div>
      <div className="absolute bottom-[20%] left-[20%] w-24 h-24 bg-green-200 rounded-full opacity-20 animate-pulse-soft" style={{ animationDelay: "1.6s" }}></div>
    </div>
  );
};

export default MedicalIllustration;
