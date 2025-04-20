import { useState, useEffect, useRef } from "react";
import SearchBar from "@/components/ui/SearchBar";
import { useNavigate } from "react-router-dom";
import { Mic } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [feedbackText, setFeedbackText] = useState("");
  const micRef = useRef<HTMLButtonElement>(null);
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleSearch = (query: string) => {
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
    setFeedbackText("Listening...");
    
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = true;
      recognition.lang = 'en-US';
      
      recognition.onstart = () => {
        setFeedbackText("Listening...");
        console.log('Voice recognition started');
      };
      
      recognition.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map(result => result[0])
          .map(result => result.transcript)
          .join('');
        
        setSearchQuery(transcript);
        setFeedbackText(`Command: ${transcript}`);
        console.log('Transcript:', transcript);
        
        processVoiceCommand(transcript);
      };
      
      recognition.onerror = (event) => {
        console.error('Voice recognition error:', event.error);
        setIsListening(false);
        setFeedbackText("Sorry, I didn't catch that. Please try again.");
        toast({
          variant: "destructive",
          title: "Voice Recognition Error",
          description: "Please try again or use text input instead.",
        });
      };
      
      recognition.onend = () => {
        console.log('Voice recognition ended');
        setIsListening(false);
        setFeedbackText("");
      };
      
      recognition.start();
    } else {
      console.error('Speech recognition not supported in this browser');
      setIsListening(false);
      toast({
        variant: "destructive",
        title: "Browser Not Supported",
        description: "Voice recognition is only supported in Chrome and similar browsers.",
      });
    }
  };
  
  const stopVoiceRecognition = () => {
    setIsListening(false);
    setFeedbackText("");
  };
  
  const processVoiceCommand = (command: string) => {
    const lowerCommand = command.toLowerCase();
    
    // Navigation commands
    if (lowerCommand.includes('go to home')) {
      navigate('/');
    }
    else if (lowerCommand.includes('open medications') || lowerCommand.includes('show medications')) {
      navigate('/medications');
    }
    else if (lowerCommand.includes('show diseases') || lowerCommand.includes('open diseases')) {
      navigate('/diseases');
    }
    else if (lowerCommand.includes('track period') || lowerCommand.includes('period tracker')) {
      navigate('/health-tools?tab=period');
    }
    else if (lowerCommand.includes('open chat')) {
      navigate('/chat-assistant');
    }
    else if (lowerCommand.includes('health tools')) {
      navigate('/health-tools');
    }
    else if (lowerCommand.includes('pregnancy') || lowerCommand.includes('track pregnancy')) {
      navigate('/health-tools?tab=pregnancy');
    }
    else if (lowerCommand.includes('heart rate')) {
      navigate('/health-tools?tab=heartrate');
    }
    // Search commands
    else if (lowerCommand.includes('search for')) {
      const searchTerm = lowerCommand.replace('search for', '').trim();
      setSearchQuery(searchTerm);
      handleSearch(searchTerm);
    }
    // Default search behavior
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
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="stethoscope-left animate-bounce-left">
                <img 
                  src="/lovable-uploads/ea5e5e27-20f3-4fab-ab40-4184a9301977.png" 
                  alt="Stethoscope"
                  className="w-12 h-12 object-contain"
                />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white drop-shadow-lg">
                Your Health Knowledge Companion
              </h1>
              <div className="stethoscope-right animate-bounce-right">
                <img 
                  src="/lovable-uploads/ea5e5e27-20f3-4fab-ab40-4184a9301977.png" 
                  alt="Stethoscope"
                  className="w-12 h-12 object-contain"
                />
              </div>
            </div>
            
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
              Empowering your health journey with expert insights, comprehensive resources, and personalized guidance.
            </p>
            
            <div className="relative mb-8">
              <SearchBar 
                onSearch={handleSearch} 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              
              {/* Voice command button */}
              <button 
                ref={micRef}
                onClick={handleVoiceActivation}
                className={`absolute right-16 top-1/2 -translate-y-1/2 p-2.5 rounded-full transition-all ${
                  isListening ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
                aria-label="Voice search"
              >
                <Mic className="h-5 w-5" />
                {isListening && (
                  <div className="voice-waveform">
                    <span></span><span></span><span></span><span></span>
                  </div>
                )}
              </button>
            </div>

            {/* Voice feedback text */}
            {feedbackText && (
              <div className="text-white text-sm mb-4 animate-fade-in">
                {feedbackText}
              </div>
            )}

            {/* Stats section */}
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg mx-auto text-center">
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
                <p className="mb-1 font-semibold">Try saying:</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>"Search for dengue symptoms"</div>
                  <div>"Open medications"</div>
                  <div>"Show diseases"</div>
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
