
import React, { useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Upload, Camera, FileType, Play, Pause, Loader2, AlertCircle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import { createWorker } from "tesseract.js";
import ReportAnalysis from "./ReportAnalysis";
import ReportUploader from "./ReportUploader";
import CameraCapture from "./CameraCapture";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface AnalysisResult {
  explanation: string;
  abnormalValues: Array<{term: string, value: string, explanation: string}>;
  recommendations: string[];
  summary: string;
}

// Gemini API key
const GEMINI_API_KEY = "AIzaSyBFADTPspo4jInrCn-5tzsbrS_HzxDZHvI";

const MedicalReportTool = () => {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [extractedText, setExtractedText] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [showCamera, setShowCamera] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const { toast } = useToast();
  const speechSynthRef = useRef<SpeechSynthesisUtterance | null>(null);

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

  const extractText = async () => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please upload an image or capture one with your camera first.",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsProcessing(true);
      
      // Initialize Tesseract.js worker
      const worker = await createWorker();
      await worker.loadLanguage('eng');
      await worker.initialize('eng');
      
      // Process the image
      const { data: { text } } = await worker.recognize(file);
      setExtractedText(text);
      
      // Terminate worker
      await worker.terminate();
      
      toast({
        title: "Text extracted successfully",
        description: "Your medical report has been processed.",
      });
    } catch (error) {
      console.error("OCR Error:", error);
      toast({
        title: "Error processing image",
        description: "There was an error extracting text from the image. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  // Function to analyze report using Gemini API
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
      
      // Prepare the prompt for Gemini
      const prompt = `
        You are a medical expert analyzing a medical report. Please analyze the following medical report text and provide:
        1. A simple explanation of what this report is about
        2. Identify any abnormal values and explain what they mean in simple language
        3. Provide recommendations based on the report
        4. A brief summary of the report's findings
        
        Format your response as JSON with the following structure:
        {
          "explanation": "string",
          "abnormalValues": [{"term": "string", "value": "string", "explanation": "string"}],
          "recommendations": ["string"],
          "summary": "string"
        }
        
        Here is the medical report text:
        ${extractedText}
      `;

      // Call the Gemini API
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 2048
          }
        })
      });

      if (!response.ok) {
        throw new Error(`API call failed: ${response.status}`);
      }

      const data = await response.json();
      
      // Extract and parse the JSON response from Gemini
      const geminiResponseText = data.candidates[0].content.parts[0].text;
      const jsonMatch = geminiResponseText.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        const analysisData = JSON.parse(jsonMatch[0]);
        setAnalysisResult(analysisData);
      } else {
        // Fallback in case the API doesn't return valid JSON
        throw new Error("Could not parse API response");
      }
      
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
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-xl font-semibold">Upload Medical Report</h3>
              
              <div className="flex flex-wrap gap-2">
                <Button 
                  variant="outline"
                  onClick={() => setShowCamera(true)}
                  className="flex items-center gap-2"
                >
                  <Camera size={18} /> Use Camera
                </Button>
                
                <ReportUploader onFileSelected={handleFileUpload} />
              </div>
              
              <div className="pt-4">
                <h4 className="font-medium mb-2">Or drag and drop</h4>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50">
                  <FileType className="mx-auto text-gray-400 mb-2" size={32} />
                  <p className="text-sm text-gray-500">
                    Supported formats: JPG, PNG, PDF
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              {previewUrl ? (
                <div className="flex flex-col gap-4">
                  <div className="bg-gray-100 rounded-lg overflow-hidden max-h-[300px] flex items-center justify-center">
                    <img 
                      src={previewUrl} 
                      alt="Report preview" 
                      className="max-h-[300px] max-w-full object-contain"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      onClick={extractText} 
                      disabled={isProcessing} 
                      className="w-full"
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" /> 
                          Processing...
                        </>
                      ) : (
                        "Extract Text"
                      )}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-[300px] bg-gray-100 rounded-lg">
                  <p className="text-gray-500 text-center px-4">
                    Preview will appear here
                  </p>
                </div>
              )}
            </div>
          </div>
          
          {extractedText && (
            <div className="mt-6 space-y-4">
              <div className="p-4 max-h-[200px] overflow-auto border rounded-md bg-gray-50">
                <h4 className="font-medium mb-2">Extracted Text:</h4>
                <p className="text-sm whitespace-pre-line">{extractedText}</p>
              </div>
              
              <Button 
                onClick={analyzeReport} 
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
          )}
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
