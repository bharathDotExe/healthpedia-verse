
import React from "react";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface ExtractedTextSectionProps {
  extractedText: string;
  isAnalyzing: boolean;
  onAnalyze: () => void;
}

const ExtractedTextSection = ({ 
  extractedText,
  isAnalyzing,
  onAnalyze
}: ExtractedTextSectionProps) => {
  if (!extractedText) return null;

  return (
    <div className="mt-6 space-y-4">
      <div className="p-4 max-h-[200px] overflow-auto border rounded-md bg-gray-50">
        <h4 className="font-medium mb-2">Extracted Text:</h4>
        <p className="text-sm whitespace-pre-line">{extractedText}</p>
      </div>
      
      {isAnalyzing && (
        <div className="space-y-2">
          <Progress value={75} className="h-2 transition-all" />
          <p className="text-xs text-center text-gray-500">
            Analyzing your report with AI. This may take a moment...
          </p>
        </div>
      )}
      
      <Button 
        onClick={onAnalyze} 
        disabled={isAnalyzing} 
        className="w-full bg-medico-600 hover:bg-medico-700"
      >
        {isAnalyzing ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 
            Analyzing with AI...
          </>
        ) : (
          "Explain My Report with AI"
        )}
      </Button>
    </div>
  );
};

export default ExtractedTextSection;
