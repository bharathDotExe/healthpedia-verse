
import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import ReportAnalysis from "./ReportAnalysis";
import CameraCapture from "./CameraCapture";
import ReportInputSection from "./ReportInputSection";
import ExtractedTextSection from "./ExtractedTextSection";
import { useOcrExtraction } from "@/hooks/useOcrExtraction";
import { useTextToSpeech } from "@/hooks/useTextToSpeech";
import { analyzeReportWithGemini } from "@/services/geminiService";
import { AnalysisResult } from "@/types/medical-report";

const MedicalReportTool = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showCamera, setShowCamera] = useState<boolean>(false);
  const { toast } = useToast();
  
  // Custom hooks
  const { extractText, isProcessing, extractedText, setExtractedText } = useOcrExtraction();
  const { isSpeaking, speakAnalysisResult } = useTextToSpeech();

  const handleFileUpload = (uploadedFile: File) => {
    const fileUrl = URL.createObjectURL(uploadedFile);
    setFile(uploadedFile);
    setPreviewUrl(fileUrl);
    setExtractedText("");
    setAnalysisResult(null);
  };

  const handleCameraCapture = (imageBlob: Blob) => {
    const capturedFile = new File([imageBlob], "captured-image.jpg", { type: "image/jpeg" });
    const fileUrl = URL.createObjectURL(capturedFile);
    setFile(capturedFile);
    setPreviewUrl(fileUrl);
    setExtractedText("");
    setAnalysisResult(null);
    setShowCamera(false);
  };

  const handleExtractText = async () => {
    await extractText(file);
  };

  const analyzeReport = async () => {
    if (!extractedText) {
      toast({
        title: "No text extracted",
        description: "Please extract text from your report first.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsAnalyzing(true);
      const analysisData = await analyzeReportWithGemini(extractedText);
      setAnalysisResult(analysisData);
    } catch (error) {
      console.error("Analysis Error:", error);
      toast({
        title: "Error analyzing report",
        description: "There was an error analyzing your medical report. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleTextToSpeech = () => {
    speakAnalysisResult(analysisResult);
  };

  return (
    <div className="space-y-6">
      {/* Disclaimer */}
      <Alert className="bg-yellow-50 border-yellow-200">
        <AlertCircle className="h-4 w-4 text-yellow-600" />
        <AlertTitle className="text-yellow-700">Important Disclaimer</AlertTitle>
        <AlertDescription className="text-yellow-600">
          This tool is for educational purposes only. Always consult a healthcare professional for medical advice.
        </AlertDescription>
      </Alert>
      
      {/* Upload Section */}
      <Card className="overflow-hidden">
        <CardContent className="p-6">
          <ReportInputSection
            onFileSelected={handleFileUpload}
            onShowCamera={() => setShowCamera(true)}
            previewUrl={previewUrl}
            isProcessing={isProcessing}
            onExtractText={handleExtractText}
          />
          
          <ExtractedTextSection
            extractedText={extractedText}
            isAnalyzing={isAnalyzing}
            onAnalyze={analyzeReport}
          />
        </CardContent>
      </Card>
      
      {/* Analysis Results */}
      {analysisResult && (
        <ReportAnalysis 
          result={analysisResult} 
          isSpeaking={isSpeaking} 
          onTextToSpeech={handleTextToSpeech} 
        />
      )}
      
      {/* Camera Dialog */}
      <Dialog open={showCamera} onOpenChange={setShowCamera}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Capture Medical Report</DialogTitle>
          </DialogHeader>
          <CameraCapture onCapture={handleCameraCapture} onCancel={() => setShowCamera(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MedicalReportTool;
