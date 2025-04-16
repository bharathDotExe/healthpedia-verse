
import { useState, useEffect } from 'react';

const AnimatedDoctor = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    // Start animation cycle
    const interval = setInterval(() => {
      setIsPlaying(prev => !prev);
    }, 3000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className={`relative w-full max-w-md mx-auto h-[400px] transform transition-all duration-1000 ${
      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
    }`}>
      <svg 
        width="300" 
        height="400" 
        viewBox="0 0 300 400" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="mx-auto"
      >
        {/* Doctor's head */}
        <circle cx="150" cy="80" r="60" fill="#FFD8B9" className={isPlaying ? "animate-pulse-soft" : ""} />
        
        {/* Hair */}
        <path d="M110 50C110 50 100 90 130 110C160 130 190 110 190 110C190 110 200 70 180 40C160 10 110 20 110 50Z" fill="#4B4B4B" />
        
        {/* Eyes - blinking animation */}
        <circle cx="130" cy="70" r="5" fill="#333" className={isPlaying ? "animate-blink" : ""} />
        <circle cx="170" cy="70" r="5" fill="#333" className={isPlaying ? "animate-blink" : ""} />
        
        {/* Smile - subtle movement */}
        <path 
          d="M135 90C135 90 145 100 165 90" 
          stroke="#333" 
          strokeWidth="2" 
          strokeLinecap="round"
          className={isPlaying ? "animate-smile" : ""}
        />
        
        {/* Medical coat */}
        <path d="M90 150C90 150 100 120 150 120C200 120 210 150 210 150L200 300H100L90 150Z" fill="#FFFFFF" />
        <path d="M90 150C90 150 100 120 150 120C200 120 210 150 210 150L200 300H100L90 150Z" stroke="#CCCCCC" strokeWidth="1" />
        
        {/* Neck */}
        <rect x="140" y="110" width="20" height="20" fill="#FFD8B9" />
        
        {/* Stethoscope - animated movement */}
        <path 
          d="M120 170C120 170 130 190 150 190C170 190 180 170 180 170" 
          stroke="#333" 
          strokeWidth="4" 
          strokeLinecap="round"
          className={isPlaying ? "animate-stethoscope-move" : ""}
        />
        <path 
          d="M150 190L150 220" 
          stroke="#333" 
          strokeWidth="4" 
          strokeLinecap="round"
          className={isPlaying ? "animate-stethoscope-move" : ""}
        />
        <circle 
          cx="150" 
          cy="230" 
          r="10" 
          fill="#0EA5E9"
          className={isPlaying ? "animate-pulse-soft" : ""}
        />
        
        {/* Coat details */}
        <path d="M130 120L130 200" stroke="#CCCCCC" strokeWidth="2" />
        <path d="M170 120L170 200" stroke="#CCCCCC" strokeWidth="2" />
        <path d="M130 140L170 140" stroke="#CCCCCC" strokeWidth="2" />
        
        {/* Arms - animated movement */}
        <path 
          d="M90 150L60 200L80 210L110 170" 
          fill="#FFFFFF"
          className={isPlaying ? "animate-arm-left" : ""}
        />
        <path 
          d="M90 150L60 200L80 210L110 170" 
          stroke="#CCCCCC" 
          strokeWidth="1"
          className={isPlaying ? "animate-arm-left" : ""}
        />
        <path 
          d="M210 150L240 200L220 210L190 170" 
          fill="#FFFFFF"
          className={isPlaying ? "animate-arm-right" : ""}
        />
        <path 
          d="M210 150L240 200L220 210L190 170" 
          stroke="#CCCCCC" 
          strokeWidth="1"
          className={isPlaying ? "animate-arm-right" : ""}
        />
        
        {/* Hand left */}
        <circle 
          cx="70" 
          cy="210" 
          r="10" 
          fill="#FFD8B9"
          className={isPlaying ? "animate-hand-left" : ""}
        />
        
        {/* Hand right */}
        <circle 
          cx="230" 
          cy="210" 
          r="10" 
          fill="#FFD8B9"
          className={isPlaying ? "animate-hand-right" : ""}
        />
        
        {/* Medical badge */}
        <rect x="140" y="150" width="20" height="30" rx="2" fill="#0EA5E9" />
        <rect x="145" y="160" width="10" height="2" fill="white" />
        <rect x="145" y="165" width="10" height="2" fill="white" />
        <rect x="145" y="170" width="10" height="2" fill="white" />
        
        {/* Pants */}
        <path d="M100 300L90 400H130L140 300" fill="#2C3E50" />
        <path d="M200 300L210 400H170L160 300" fill="#2C3E50" />
        
        {/* Shoes */}
        <ellipse cx="110" cy="400" rx="20" ry="5" fill="#333" />
        <ellipse cx="190" cy="400" rx="20" ry="5" fill="#333" />
      </svg>
      
      {/* Add some decorative elements */}
      <div className="absolute top-20 left-0 w-8 h-8 bg-blue-200 rounded-full opacity-40 animate-float"></div>
      <div className="absolute bottom-32 right-4 w-6 h-6 bg-green-200 rounded-full opacity-40 animate-float" style={{ animationDelay: "1s" }}></div>
      <div className="absolute top-40 right-10 w-10 h-10 bg-red-200 rounded-full opacity-40 animate-float" style={{ animationDelay: "1.5s" }}></div>
      
      {/* Medical icons floating around */}
      <div className="absolute top-10 right-0 text-blue-500 animate-float">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8Z" fill="#3B82F6" fillOpacity=".2" />
          <path d="M12 9V5M10 7h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M20 13v3a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-3" stroke="currentColor" strokeWidth="2" />
          <path d="M12 12v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
      
      <div className="absolute bottom-20 left-4 text-red-500 animate-float" style={{ animationDelay: "0.7s" }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.5 13a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z" fill="#EF4444" fillOpacity=".2" />
          <path d="M12 8v5l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </div>
  );
};

export default AnimatedDoctor;
