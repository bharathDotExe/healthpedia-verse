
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

    // Check for valid file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      toast({
        title: "Unsupported file type",
        description: "Please upload a JPG, PNG, or PDF file.",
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
      
      // Process the image with improved configuration
      const { data: { text } } = await worker.recognize(file, {
        tessedit_ocr_engine_mode: 3, // More accurate mode
        tessedit_create_pdf: '0',
        tessedit_pageseg_mode: '6', // Assume a single uniform block of text
      });
      
      // Check if extracted text is too short or empty
      if (!text || text.trim().length < 5) {
        toast({
          title: "Text extraction failed",
          description: "We couldn't detect enough text in your image. Please try with a clearer image or better lighting.",
          variant: "destructive",
        });
        await worker.terminate();
        return null;
      }
      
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
        description: "There was an error extracting text from the image. Please try again with a clearer image.",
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
