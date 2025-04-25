
import React, { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload } from "lucide-react";

interface ReportUploaderProps {
  onFileSelected: (file: File) => void;
}

const ReportUploader = ({ onFileSelected }: ReportUploaderProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const handleClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onFileSelected(files[0]);
    }
  };
  
  return (
    <>
      <input
        type="file"
        ref={fileInputRef}
        className="hidden"
        accept="image/jpeg,image/png,application/pdf"
        onChange={handleFileChange}
      />
      <Button 
        variant="outline"
        onClick={handleClick}
        className="flex items-center gap-2"
      >
        <Upload size={18} /> Upload File
      </Button>
    </>
  );
};

export default ReportUploader;
