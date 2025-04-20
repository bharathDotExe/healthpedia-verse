
import { useState, useEffect, useRef } from "react";
import SearchBar from "@/components/ui/SearchBar";
import { useNavigate } from "react-router-dom";
import { Stethoscope, Hospital, Ambulance, Mic, Volume2 } from "lucide-react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSiren, setShowSiren] = useState(false);
  const micRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSearch = (query: string) => {
    // Flash siren when search executed
    setShowSiren(true);
    setTimeout(() => setShowSiren(false), 2000);
    
    navigate(`/diseases?search=${encodeURIComponent(query)}`);
  };

  const handleVoiceActivation = () => {
    if (!isListening) {
      startVoiceRecognition();
    } else {
      stopVoiceRecognition();
    }
  };
  
  const startVoiceRecognition = () => {
    setIsListening(true);
    
    // Check if the browser supports speech recognition
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => {
        console.log('Voice recognition started');
      };
      
      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        
        setSearchQuery(transcript);
        console.log('Transcript:', transcript);
        
        // Process voice commands
        processVoiceCommand(transcript);
      };
      
      recognition.onerror = (event) => {
        console.error('Voice recognition error:', event.error);
        setIsListening(false);
      };
      
      recognition.onend = () => {
        console.log('Voice recognition ended');
        setIsListening(false);
      };
      
      recognition.start();
    } else {
      console.error('Speech recognition not supported in this browser');
      setIsListening(false);
    }
  };
  
  const stopVoiceRecognition = () => {
    setIsListening(false);
    // The onend handler will clean up
  };
  
  const processVoiceCommand = (command: string) => {
    const lowerCommand = command.toLowerCase();
    
    // Handle search commands
    if (lowerCommand.includes('search for')) {
      const searchTerm = lowerCommand.replace('search for', '').trim();
      setSearchQuery(searchTerm);
      handleSearch(searchTerm);
    } 
    // Handle "what is" questions
    else if (lowerCommand.includes('what is') && lowerCommand.includes('used for')) {
      const medication = lowerCommand.replace('what is', '').replace('used for', '').trim();
      navigate(`/medications?search=${encodeURIComponent(medication)}`);
    }
    // Handle direct navigation commands
    else if (lowerCommand.includes('open heart rate')) {
      navigate('/health-tools?tab=heartrate');
    }
    else if (lowerCommand.includes('track my period')) {
      navigate('/health-tools?tab=period');
    }
    else if (lowerCommand.includes('start pregnancy')) {
      navigate('/health-tools?tab=pregnancy');
    }
    else if (lowerCommand.includes('translate')) {
      navigate('/health-tools?tab=translator');
    }
    else if (lowerCommand.includes('health news')) {
      navigate('/health-news');
    }
    // Default - just search the term
    else {
      handleSearch(command);
    }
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
                {/* Stethoscope "Y" */}
                <div className="relative w-14 flex items-center justify-center">
                  <div className="stethoscope-y relative">
                    <div className="stethoscope-earpiece left-earpiece"></div>
                    <div className="stethoscope-earpiece right-earpiece"></div>
                    <div className="stethoscope-tube"></div>
                    <div className="stethoscope-chest-piece"></div>
                  </div>
                </div>
                <span>our</span>
                
                {/* Hospital "H" */}
                <div className="relative w-14 flex items-center justify-center">
                  <div className="hospital-h">
                    <div className="hospital-roof"></div>
                    <div className="hospital-body">
                      <div className="hospital-cross"></div>
                      <div className="hospital-windows"></div>
                    </div>
                    <div className="hospital-helipad"></div>
                  </div>
                </div>
                <span>ealth</span>
                <span>Knowledge</span>
                <span>Companion</span>
              </h1>
            </div>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
              Empowering your health journey with expert insights, comprehensive resources, and personalized guidance.
            </p>
            
            <div className="transition-all duration-1000 delay-300 transform relative">
              <div className="relative ambulance-search-container">
                {/* Ambulance Siren */}
                <div className={`ambulance-siren ${showSiren ? 'active' : ''}`}>
                  <div className="siren-light"></div>
                </div>
                
                <div className="ambulance-body relative">
                  {/* SearchBar is the main ambulance body */}
                  <SearchBar 
                    onSearch={handleSearch} 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  
                  {/* Voice command button */}
                  <button 
                    ref={micRef}
                    onClick={handleVoiceActivation}
                    className={`ambulance-mic-button ${isListening ? 'listening' : ''}`}
                    aria-label="Voice search"
                  >
                    <Mic className="h-5 w-5" />
                    {isListening && (
                      <div className="voice-waveform">
                        <span></span><span></span><span></span><span></span>
                      </div>
                    )}
                  </button>
                  
                  {/* Ambulance wheels */}
                  <div className="ambulance-wheel front-wheel"></div>
                  <div className="ambulance-wheel rear-wheel"></div>
                </div>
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

            {/* Voice commands help */}
            {isListening && (
              <div className="voice-commands-hint mt-4 p-3 bg-white/10 backdrop-blur-sm rounded-lg text-white text-sm">
                <p className="mb-1 font-semibold flex items-center gap-1">
                  <Volume2 className="h-4 w-4" /> Try saying:
                </p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>"Search for dengue symptoms"</div>
                  <div>"What is paracetamol used for?"</div>
                  <div>"Open heart rate tracker"</div>
                  <div>"Track my period"</div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
