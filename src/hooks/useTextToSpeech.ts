
import { useState, useRef } from "react";
import { AnalysisResult } from "@/types/medical-report";

export const useTextToSpeech = () => {
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const speechSynthRef = useRef<SpeechSynthesisUtterance | null>(null);

  const speakAnalysisResult = (analysisResult: AnalysisResult | null) => {
    if (!analysisResult) return;
    
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    
    const textToRead = `
      Analysis of your medical report.
      ${analysisResult.explanation}
      ${analysisResult.summary}
      Findings: ${analysisResult.abnormalValues.map(item => 
        `${item.term} is ${item.value}. ${item.explanation}`
      ).join('. ')}
      Recommendations: ${analysisResult.recommendations.join('. ')}
      Remember, this is for educational purposes only. Always consult your doctor.
    `;
    
    const utterance = new SpeechSynthesisUtterance(textToRead);
    utterance.rate = 0.9;
    utterance.onend = () => setIsSpeaking(false);
    
    speechSynthRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };
  
  return {
    isSpeaking,
    speakAnalysisResult
  };
};
