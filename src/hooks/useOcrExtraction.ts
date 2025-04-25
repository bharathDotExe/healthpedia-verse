
import { useState } from "react";
import { createWorker } from "tesseract.js";
import { useToast } from "@/hooks/use-toast";

export const useOcrExtraction = () => {
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [extractedText, setExtractedText] = useState<string>("");
  const { toast } = useToast();

  const extractText = async (file: File | null) => {
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please upload an image or capture one with your camera first.",
        variant: "destructive",
      });
      return null;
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
      
      return text;
    } catch (error) {
      console.error("OCR Error:", error);
      toast({
        title: "Error processing image",
        description: "There was an error extracting text from the image. Please try again.",
        variant: "destructive",
      });
      return null;
    } finally {
      setIsProcessing(false);
    }
  };

  return {
    extractText,
    isProcessing,
    extractedText,
    setExtractedText
  };
};
