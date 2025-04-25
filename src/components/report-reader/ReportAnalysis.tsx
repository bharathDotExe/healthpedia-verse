
import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Pause, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface AnalysisResult {
  explanation: string;
  abnormalValues: Array<{term: string, value: string, explanation: string}>;
  recommendations: string[];
  summary: string;
}

interface ReportAnalysisProps {
  result: AnalysisResult;
  isSpeaking: boolean;
  onTextToSpeech: () => void;
}

const ReportAnalysis = ({ result, isSpeaking, onTextToSpeech }: ReportAnalysisProps) => {
  return (
    <Card className="bg-white">
      <CardContent className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-medico-800">Report Analysis</h2>
          <Button 
            variant="outline" 
            onClick={onTextToSpeech}
            className="flex items-center gap-2"
          >
            {isSpeaking ? (
              <>
                <Pause size={18} /> Stop Reading
              </>
            ) : (
              <>
                <Play size={18} /> Read Report
              </>
            )}
          </Button>
        </div>
        
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-lg mb-2">Summary</h3>
            <p>{result.summary}</p>
          </div>
          
          <div>
            <h3 className="font-medium text-lg mb-2">About This Report</h3>
            <p>{result.explanation}</p>
          </div>
          
          {result.abnormalValues.length > 0 && (
            <div>
              <h3 className="font-medium text-lg mb-2">Notable Findings</h3>
              <div className="space-y-3">
                {result.abnormalValues.map((item, index) => (
                  <div 
                    key={index} 
                    className="p-3 bg-orange-50 border-l-4 border-orange-400 rounded"
                  >
                    <div className="flex justify-between mb-1">
                      <span className="font-medium">{item.term}</span>
                      <span className="text-orange-700 font-medium">{item.value}</span>
                    </div>
                    <p className="text-sm text-gray-700">{item.explanation}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {result.recommendations.length > 0 && (
            <div>
              <h3 className="font-medium text-lg mb-2">Recommendations</h3>
              <ul className="list-disc pl-5 space-y-1">
                {result.recommendations.map((rec, index) => (
                  <li key={index}>{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
        
        <Alert className="bg-blue-50 border-blue-200">
          <AlertCircle className="h-4 w-4 text-blue-600" />
          <AlertDescription className="text-blue-700">
            This analysis is based on the extracted text and is for educational purposes only. 
            For medical advice, please consult with a healthcare professional.
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  );
};

export default ReportAnalysis;
