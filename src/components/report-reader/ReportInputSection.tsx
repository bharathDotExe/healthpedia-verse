
import React from "react";
import { Button } from "@/components/ui/button";
import { Camera, FileType } from "lucide-react";
import ReportUploader from "./ReportUploader";

interface ReportInputSectionProps {
  onFileSelected: (file: File) => void;
  onShowCamera: () => void;
  previewUrl: string | null;
  isProcessing: boolean;
  onExtractText: () => void;
}

const ReportInputSection = ({
  onFileSelected,
  onShowCamera,
  previewUrl,
  isProcessing,
  onExtractText
}: ReportInputSectionProps) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <h3 className="text-xl font-semibold">Upload Medical Report</h3>
        
        <div className="flex flex-wrap gap-2">
          <Button 
            variant="outline"
            onClick={onShowCamera}
            className="flex items-center gap-2"
          >
            <Camera size={18} /> Use Camera
          </Button>
          
          <ReportUploader onFileSelected={onFileSelected} />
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
                onClick={onExtractText} 
                disabled={isProcessing} 
                className="w-full"
              >
                {isProcessing ? (
                  <>
                    <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"></span>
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
  );
};

export default ReportInputSection;
